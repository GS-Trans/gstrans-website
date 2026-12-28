import { CONTACT_TOPICS } from "@/lib/contact-topics";
import { emailOf, escapeHtml, failed, FormError, lineOf, mailToOffice, mailToVisitor, readForm, textOf } from "@/lib/form-mail";

const TOPICS = CONTACT_TOPICS.slice(1).map(({ optionName }) => optionName);

export async function POST(request) {
	try {
		const form = await readForm(request, "contact", 5);
		const name = lineOf(form.name, "Name", 100);
		const email = emailOf(form.email);
		const phone = lineOf(form.phone, "Phone number", 30);
		const message = textOf(form.message, "Message", 5000);
		const topic = lineOf(form.topic, "Topic", 100);
		if (!TOPICS.includes(topic)) throw new FormError("Please choose a topic from the list");

		await mailToOffice({
			sender: "GS Trans",
			subject: `New Contact Form Submission: ${topic}`,
			title: "New Contact Form Submission",
			content: `
				<div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px;">
					<p><strong>Name:</strong> ${escapeHtml(name)}</p>
					<p><strong>Email:</strong> ${escapeHtml(email)}</p>
					<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
					<p><strong>Topic:</strong> ${escapeHtml(topic)}</p>
					<hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
					<p><strong>Message:</strong></p>
					<p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
				</div>
			`,
			footer: "This email was sent from your GS Trans website contact form.",
		});

		await mailToVisitor(email, {
			sender: "GS Trans",
			subject: "We received your message - GS Trans",
			title: "Thank You for Contacting GS Trans",
			content: `
				<p>Hello,</p>
				<p>We have received your message about <strong>${escapeHtml(topic)}</strong> and appreciate you reaching out to us. Our team will get back to you shortly.</p>
				<p>If you have any urgent matters, please call us at:</p>
				<p style="font-size: 18px; color: #D4AF37; font-weight: bold;">+91 91335 33549</p>
				<p>If you did not write to us, someone typed in your address by mistake. You can ignore this email.</p>
				<hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
			`,
			footer: "Best regards,<br /><strong>GS Trans Team</strong><br />Smart Transport, Smarter Solutions",
		});

		return Response.json({
			success: true,
			message: "Email sent successfully! We'll be in touch soon.",
		});
	} catch (error) {
		return failed(error, "Failed to send email. Please try again later.");
	}
}
