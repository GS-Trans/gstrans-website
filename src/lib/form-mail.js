import { allow, callerIp } from "@/lib/rate-limit";
import nodemailer from "nodemailer";

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const MAX_BODY = 20000;

const transporter = process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD
	? nodemailer.createTransport({
		service: "gmail",
		auth: {
			user: process.env.GMAIL_USER,
			pass: process.env.GMAIL_APP_PASSWORD,
		},
	})
	: null;

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "info@gstrans.in";
const FROM_EMAIL = process.env.GMAIL_USER || "info@gstrans.in";

/** Something is wrong with the request. The visitor sees the message. */
export class FormError extends Error {
	constructor(message, status = 400) {
		super(message);
		this.status = status;
	}
}

// Escape HTML special characters, so typed text stays text in our mails
export function escapeHtml(text) {
	return text
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#039;");
}

/** A required field on one line. */
export function lineOf(value, name, max) {
	const text = typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim() : "";
	if (!text) throw new FormError("Missing required fields");
	if (text.length > max) throw new FormError(`${name} is too long`);
	return text;
}

/** A required field with several lines. */
export function textOf(value, name, max) {
	const text = typeof value === "string" ? value.trim() : "";
	if (!text) throw new FormError("Missing required fields");
	if (text.length > max) throw new FormError(`${name} is too long`);
	return text;
}

/** One address, never a list of them. */
export function emailOf(value) {
	const email = lineOf(value, "Email address", 254);
	if (!/^[^\s@,;:<>()[\]"\\]+@[^\s@,;:<>()[\]"\\]+\.[^\s@,;:<>()[\]"\\]+$/.test(email)) {
		throw new FormError("Invalid email address");
	}
	return email;
}

/** Reads the form, but only from our own pages and at a normal pace. */
export async function readForm(request, scope, perMinute) {
	if (!allow(`${scope}:${callerIp(request)}`, perMinute, MINUTE) || !allow("all", 100, HOUR)) {
		throw new FormError("Too many requests. Please try again later.", 429);
	}
	if (!transporter) throw new FormError("Email service not configured", 503);

	const from = request.headers.get("sec-fetch-site");
	if ((from && from !== "same-origin") || !request.headers.get("content-type")?.startsWith("application/json")) {
		throw new FormError("Invalid request", 403);
	}
	const tooLong = new FormError("Your message is too long.", 413);
	if (Number(request.headers.get("content-length")) > MAX_BODY) throw tooLong;
	const body = await request.text();
	if (body.length > MAX_BODY) throw tooLong;
	try {
		const data = JSON.parse(body);
		if (data && typeof data === "object") return data;
	} catch {}
	throw new FormError("Invalid request");
}

const page = (title, content, footer) => `
	<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
		<h2 style="color: #D4AF37;">${title}</h2>
		${content}
		<p style="color: #666; font-size: 12px; margin-top: 20px;">${footer}</p>
	</div>
`;

/** Tells the office what the visitor wrote. */
export function mailToOffice({ sender, subject, title, content, footer }) {
	return transporter.sendMail({
		from: { name: sender, address: FROM_EMAIL },
		to: ADMIN_EMAIL,
		subject,
		html: page(title, content, footer),
	});
}

/**
 * Confirms to the visitor that we got the form.
 * Anyone can type in someone else's address, so this mail must never contain
 * text from the form, and one address gets at most two of them an hour.
 */
export async function mailToVisitor(email, { sender, subject, title, content, footer }) {
	if (!allow(`to:${email.toLowerCase()}`, 2, HOUR)) return;
	await transporter.sendMail({
		from: { name: sender, address: FROM_EMAIL },
		to: { name: "", address: email },
		subject,
		html: page(title, content, footer),
	});
}

/** The answer when something went wrong. */
export function failed(error, message) {
	if (error instanceof FormError) {
		return Response.json({ error: error.message }, { status: error.status });
	}
	console.error("Email sending error:", error);
	return Response.json({ error: message }, { status: 500 });
}
