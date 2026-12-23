"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Crop, Move, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";

interface AspectPreset {
  id: string;
  label: string;
  hint: string;
  ratio: number; // width / height
  outputW: number;
}

const ASPECT_PRESETS: AspectPreset[] = [
  { id: "16:10", label: "16:10", hint: "Card Default", ratio: 16 / 10, outputW: 1600 },
  { id: "16:9", label: "16:9", hint: "Hero Spotlight", ratio: 16 / 9, outputW: 1600 },
  { id: "4:3", label: "4:3", hint: "Mobile Compact", ratio: 4 / 3, outputW: 1440 },
];

interface ImageCropModalProps {
  file: File | null;
  onCancel: () => void;
  onConfirm: (croppedFile: File) => void;
}

export default function ImageCropModal({
  file,
  onCancel,
  onConfirm,
}: ImageCropModalProps) {
  const [imageSrc, setImageSrc] = useState<string>("");
  const [naturalSize, setNaturalSize] = useState({ w: 0, h: 0 });
  const [presetId, setPresetId] = useState<string>("16:10");
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [exporting, setExporting] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; ox: number; oy: number }>({
    active: false,
    startX: 0,
    startY: 0,
    ox: 0,
    oy: 0,
  });

  const preset = ASPECT_PRESETS.find((p) => p.id === presetId) || ASPECT_PRESETS[0];

  // Load selected file into an object URL
  useEffect(() => {
    if (!file) {
      setImageSrc("");
      return;
    }
    const url = URL.createObjectURL(file);
    setImageSrc(url);
    setZoom(1);
    setOffset({ x: 0, y: 0 });

    const img = new window.Image();
    img.onload = () => setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
    img.src = url;

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  // Compute rendered image cover dimensions inside the crop box
  const getCropMetrics = () => {
    const box = stageRef.current?.getBoundingClientRect();
    const boxW = box?.width || 560;
    const boxH = box?.height || boxW / preset.ratio;

    if (!naturalSize.w || !naturalSize.h) {
      return { boxW, boxH, drawW: boxW, drawH: boxH, maxX: 0, maxY: 0 };
    }

    const imgRatio = naturalSize.w / naturalSize.h;
    const baseW = imgRatio > preset.ratio ? boxH * imgRatio : boxW;
    const baseH = imgRatio > preset.ratio ? boxH : boxW / imgRatio;

    const drawW = baseW * zoom;
    const drawH = baseH * zoom;
    const maxX = Math.max(0, (drawW - boxW) / 2);
    const maxY = Math.max(0, (drawH - boxH) / 2);
    return { boxW, boxH, drawW, drawH, maxX, maxY };
  };

  const clampOffset = (x: number, y: number, maxX: number, maxY: number) => ({
    x: Math.max(-maxX, Math.min(maxX, x)),
    y: Math.max(-maxY, Math.min(maxY, y)),
  });

  // Re-clamp offset whenever zoom or aspect preset changes
  useEffect(() => {
    const { maxX, maxY } = getCropMetrics();
    setOffset((prev) => clampOffset(prev.x, prev.y, maxX, maxY));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom, presetId, naturalSize.w, naturalSize.h]);

  if (!file || !imageSrc) return null;

  const { drawW, drawH } = getCropMetrics();
  const outputH = Math.round(preset.outputW / preset.ratio);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      ox: offset.x,
      oy: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const { maxX, maxY } = getCropMetrics();
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setOffset(clampOffset(dragRef.current.ox + dx, dragRef.current.oy + dy, maxX, maxY));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const handleConfirm = async () => {
    setExporting(true);
    try {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Failed to load image for cropping"));
        img.src = imageSrc;
      });

      const { boxW, boxH, drawW: dW, drawH: dH } = getCropMetrics();
      const canvas = document.createElement("canvas");
      canvas.width = preset.outputW;
      canvas.height = outputH;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      // Map screen crop box coords back to original natural image pixels
      const scaleX = img.naturalWidth / dW;
      const scaleY = img.naturalHeight / dH;

      const visibleLeftInDraw = (dW - boxW) / 2 - offset.x;
      const visibleTopInDraw = (dH - boxH) / 2 - offset.y;

      const sx = Math.max(0, visibleLeftInDraw * scaleX);
      const sy = Math.max(0, visibleTopInDraw * scaleY);
      const sw = Math.min(img.naturalWidth - sx, boxW * scaleX);
      const sh = Math.min(img.naturalHeight - sy, boxH * scaleY);

      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", 0.92)
      );
      if (!blob) throw new Error("Failed to export cropped image");

      const baseName = file.name.replace(/\.[^.]+$/, "") || "project-cover";
      const croppedFile = new File([blob], `${baseName}-cropped.jpg`, {
        type: "image/jpeg",
      });
      onConfirm(croppedFile);
    } catch (err) {
      console.error("Crop export error:", err);
      alert("Could not crop image. Please try another file.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101010]/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Crop project image"
    >
      <div className="w-full max-w-2xl border-2 border-[#101010] bg-[#FFFFFF] shadow-[8px_8px_0px_#2457FF] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-[#101010] bg-[#101010] px-4 py-3 text-[#FFFFFF]">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em]">
            <Crop className="h-4 w-4 text-[#FFD83D]" />
            <span>Crop Project Cover</span>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="flex h-7 w-7 items-center justify-center border border-[#FFFFFF]/40 hover:bg-[#FF3535] transition-colors cursor-pointer"
            aria-label="Cancel crop"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {/* Aspect Ratio Presets */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {ASPECT_PRESETS.map((p) => {
                const active = p.id === presetId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPresetId(p.id)}
                    className={`border-2 border-[#101010] px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                      active
                        ? "bg-[#FFD83D] text-[#101010] shadow-[3px_3px_0px_#101010]"
                        : "bg-[#FFFFFF] text-[#101010]/70 hover:bg-[#F3F3F3]"
                    }`}
                  >
                    {p.label} <span className="font-bold opacity-70">· {p.hint}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#101010]/60">
              {preset.outputW} × {outputH}px
            </span>
          </div>

          {/* Interactive Crop Frame with Rule-of-Thirds Grid */}
          <div className="relative mx-auto w-full bg-[#101010] p-2 border-2 border-[#101010]">
            <div
              ref={stageRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onWheel={(e) => {
                e.preventDefault();
                setZoom((z) => Math.max(1, Math.min(3, Number((z - e.deltaY * 0.0015).toFixed(2)))));
              }}
              style={{ aspectRatio: String(preset.ratio) }}
              className="relative w-full overflow-hidden bg-[#1A1A1A] cursor-grab active:cursor-grabbing touch-none select-none"
            >
              {/* Positioned Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageSrc}
                alt="Crop preview"
                draggable={false}
                style={{
                  width: `${drawW}px`,
                  height: `${drawH}px`,
                  left: "50%",
                  top: "50%",
                  transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px)`,
                }}
                className="pointer-events-none absolute max-w-none max-h-none select-none"
              />

              {/* Crisp Rule-of-Thirds Crop Grid Overlay */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 border-2 border-[#FFD83D]">
                <div className="absolute top-0 bottom-0 left-1/3 w-[1px] bg-[#FFFFFF]/65" />
                <div className="absolute top-0 bottom-0 left-2/3 w-[1px] bg-[#FFFFFF]/65" />
                <div className="absolute left-0 right-0 top-1/3 h-[1px] bg-[#FFFFFF]/65" />
                <div className="absolute left-0 right-0 top-2/3 h-[1px] bg-[#FFFFFF]/65" />
                {/* Corner framing brackets */}
                <span className="absolute top-0 left-0 h-4 w-4 border-t-4 border-l-4 border-[#FFD83D]" />
                <span className="absolute top-0 right-0 h-4 w-4 border-t-4 border-r-4 border-[#FFD83D]" />
                <span className="absolute bottom-0 left-0 h-4 w-4 border-b-4 border-l-4 border-[#FFD83D]" />
                <span className="absolute bottom-0 right-0 h-4 w-4 border-b-4 border-r-4 border-[#FFD83D]" />
              </div>

              {/* Tiny drag helper badge */}
              <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 border border-[#101010] bg-[#FFFFFF]/90 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-[#101010]">
                <Move className="h-3 w-3" />
                Drag to frame
              </span>
            </div>
          </div>

          {/* Zoom Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <ZoomOut className="h-4 w-4 text-[#101010]/60 shrink-0" />
            <input
              type="range"
              min={1}
              max={3}
              step={0.05}
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              aria-label="Zoom image"
              className="flex-1 accent-[#2457FF] cursor-pointer"
            />
            <ZoomIn className="h-4 w-4 text-[#101010]/60 shrink-0" />
            <span className="w-10 text-right font-mono text-xs font-bold text-[#101010]">
              {zoom.toFixed(1)}×
            </span>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setOffset({ x: 0, y: 0 });
              }}
              className="inline-flex items-center gap-1 border-2 border-[#101010] bg-[#F3F3F3] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em] hover:bg-[#FFD83D] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 border-t-2 border-[#101010]/15 pt-3">
            <button
              type="button"
              onClick={onCancel}
              disabled={exporting}
              className="border-2 border-[#101010] bg-[#FFFFFF] px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-[#101010] hover:bg-[#F3F3F3] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={exporting}
              className="inline-flex items-center gap-1.5 border-2 border-[#101010] bg-[#2457FF] px-5 py-2 text-xs font-black uppercase tracking-[0.14em] text-[#FFFFFF] shadow-[3px_3px_0px_#101010] hover:bg-[#101010] transition-colors cursor-pointer disabled:opacity-60"
            >
              <Check className="h-4 w-4" />
              {exporting ? "Cropping..." : "Apply Crop & Upload"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
