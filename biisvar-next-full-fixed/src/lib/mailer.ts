import nodemailer from 'nodemailer'

export async function sendMail(to: string, subject: string, html: string) {
  // Dev: log to console if no SMTP configured
  if (!process.env.SMTP_HOST) {
    console.info('[mail:dev]', { to, subject })
    return
  }
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
  })
  await transporter.sendMail({
    from: process.env.MAIL_FROM || 'noreply@biisvar.local',
    to,
    subject,
    html
  })
}
