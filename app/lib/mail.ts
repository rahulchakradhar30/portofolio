import nodemailer from 'nodemailer';

let transporter: nodemailer.Transporter | null = null;
let lastCredKey = '';

export function getMailTransporter() {
  const emailUser = (process.env.EMAIL_USER || '').trim();
  // Gmail 16-char App Passwords are often copied with spaces — strip them safely
  const emailPass = (process.env.EMAIL_PASS || '').trim().replace(/\s+/g, '');

  if (!emailUser || !emailPass) {
    console.warn('Nodemailer configuration missing EMAIL_USER or EMAIL_PASS in environment.');
    return null;
  }

  const credKey = `${emailUser}:${emailPass.length}`;
  if (transporter && lastCredKey === credKey) return transporter;

  lastCredKey = credKey;
  transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: emailUser,
      pass: emailPass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  return transporter;
}

interface SendMailOptions {
  to: string;
  subject: string;
  text: string;
  html?: string;
}

export async function sendMail({ to, subject, text, html }: SendMailOptions) {
  const mailTransporter = getMailTransporter();
  if (!mailTransporter) {
    throw new Error('SMTP Mail Transporter is not configured. Define EMAIL_USER and EMAIL_PASS in environment variables.');
  }

  const fromEmail = (process.env.EMAIL_USER || '').trim();
  const mailOptions = {
    from: `"Rahul Chakradhar" <${fromEmail}>`,
    replyTo: fromEmail,
    to,
    subject,
    text,
    html,
  };

  const info = await mailTransporter.sendMail(mailOptions);

  // Return messageId without surrounding brackets
  const cleanId = String(info.messageId || '').replace(/[<>]/g, '');
  return { id: cleanId || `msg_${Date.now()}` };
}
