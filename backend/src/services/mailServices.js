import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
	service: "gmail",
	auth: {
		user: process.env.SMTP_USER,
		pass: process.env.SMTP_PASSWORD,
	},
});

export async function sendOtpEmail({ to, otp, purpose }) {
	const action =
		purpose === "SIGNUP" ? "verify your SceneQ account" : "log in to SceneQ";

	await transporter.sendMail({
		from: process.env.USER || `"SceneQ" <${process.env.SMTP_USER}>`,
		to,
		subject: `${otp} is your SceneQ verification code`,
		text: `Use code ${otp} to ${action}. This code expires in 5 minutes.`,
		html: `
			<div style="font-family:sans-serif;max-width:480px;margin:auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
				<h2 style="color:#DF1827;margin:0 0 12px;">SceneQ</h2>
				<p style="color:#18181b;font-size:14px;">Use this one-time code to ${action}:</p>
				<div style="font-size:28px;font-weight:700;letter-spacing:6px;padding:16px;background:#fff5f6;color:#DF1827;text-align:center;border-radius:8px;margin:16px 0;">
					${otp}
				</div>
				<p style="color:#52525b;font-size:12px;">This code expires in 5 minutes. If you didn't request this, you can safely ignore this email.</p>
			</div>
		`,
	});
}
