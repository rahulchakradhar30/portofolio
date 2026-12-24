import { NextRequest, NextResponse } from 'next/server';
import serverFirebaseHelpers from '@/app/lib/firebaseServer';
import { assertAdminSession } from '@/app/lib/adminAuth';
import { logAdminAudit } from '@/app/lib/adminAudit';
import { enforceRateLimit } from '@/app/lib/rateLimit';

// GET - Get single project
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const project = await serverFirebaseHelpers.getProjectById(id);

    if (!project) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ project }, { status: 200 });
  } catch (error) {
    console.error('Fetch project error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch project' },
      { status: 500 }
    );
  }
}

// PUT - Update project
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const limit = enforceRateLimit({ request, scope: 'admin-project-update', max: 40, windowMs: 60_000 });
    if (!limit.ok) return limit.response;

    const auth = await assertAdminSession(request);
    if (!auth.ok) return auth.response;

    const { id } = await params;
    const {
      title,
      description,
      longDescription,
      imageUrl,
      techStack,
      githubUrl,
      demoUrl,
      category,
      featured,
      order,
      role,
      timeline,
      status,
      problem,
      solution,
      highlights,
      metrics,
      youtubeUrl,
      youtubeTitle,
      codeUrl,
      codeName,
      showCode,
      showDetails,
      galleryImages,
      youtubeLinks,
    } = await request.json();

    const updatedProject = await serverFirebaseHelpers.updateProject(id, {
      title,
      description,
      longDescription,
      image: imageUrl,
      tech: techStack,
      github: githubUrl,
      demo: demoUrl,
      category,
      featured,
      order: order ?? null,
      role: typeof role === 'string' ? role : '',
      timeline: typeof timeline === 'string' ? timeline : '',
      status: typeof status === 'string' ? status : '',
      problem: typeof problem === 'string' ? problem : '',
      solution: typeof solution === 'string' ? solution : '',
      highlights: Array.isArray(highlights) ? highlights.filter(Boolean) : [],
      metrics: Array.isArray(metrics)
        ? metrics.filter((m) => m && typeof m.label === 'string' && typeof m.value === 'string' && (m.label.trim() || m.value.trim()))
        : [],
      youtubeUrl,
      youtubeTitle,
      codeUrl,
      codeName,
      showCode,
      showDetails,
      galleryImages: Array.isArray(galleryImages) ? galleryImages : [],
      youtubeLinks: Array.isArray(youtubeLinks) ? youtubeLinks : [],
    });

    await logAdminAudit({
      request,
      email: auth.decoded.email || 'admin',
      action: 'project.update',
      details: { projectId: id, title },
    });

    return NextResponse.json(
      { success: true, project: updatedProject },
      { status: 200 }
    );
  } catch (error) {
    console.error('Update project error:', error);
    return NextResponse.json(
      { error: 'Failed to update project' },
      { status: 500 }
    );
  }
}

// DELETE - Delete project
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const limit = enforceRateLimit({ request, scope: 'admin-project-delete', max: 20, windowMs: 60_000 });
    if (!limit.ok) return limit.response;

    const auth = await assertAdminSession(request);
    if (!auth.ok) return auth.response;

    const { id } = await params;
    await serverFirebaseHelpers.deleteProject(id);

    await logAdminAudit({
      request,
      email: auth.decoded.email || 'admin',
      action: 'project.delete',
      details: { projectId: id },
    });

    return NextResponse.json(
      { success: true, message: 'Project deleted' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Delete project error:', error);
    return NextResponse.json(
      { error: 'Failed to delete project' },
      { status: 500 }
    );
  }
}
