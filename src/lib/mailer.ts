import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "127.0.0.1",
  port: Number(process.env.SMTP_PORT || 1025),
  secure: false,
});

export async function sendVerificationCodeEmail(
  to: string,
  username: string,
  code: string
): Promise<void> {
  const from = process.env.SMTP_FROM || "no-reply@legacykits.local";

  await transporter.sendMail({
    from,
    to,
    subject: "Legacy Kits — Your 4-Digit Verification Code",
    text: `Hello ${username},\n\nYour Legacy Kits registration verification code is: ${code}\n\nThis code will expire in 10 minutes.\n`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e5e0d5; background-color: #faf8f5; color: #1c1b18;">
        <h2 style="margin-top: 0; letter-spacing: 0.08em; text-transform: uppercase;">Legacy Kits</h2>
        <p>Hello <strong>${username}</strong>,</p>
        <p>Use the 4-digit code below to complete your registration:</p>
        <div style="font-size: 32px; font-weight: bold; letter-spacing: 0.3em; text-align: center; padding: 16px; margin: 20px 0; background-color: #ffffff; border: 1px solid #d4af37; color: #1c1b18;">
          ${code}
        </div>
        <p style="font-size: 13px; color: #666;">This code will expire in 10 minutes.</p>
      </div>
    `,
  });
}
