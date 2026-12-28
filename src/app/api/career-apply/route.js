import { emailOf, escapeHtml, failed, FormError, lineOf, mailToOffice, mailToVisitor, readForm, textOf } from "@/lib/form-mail";
import getCareers from "@/libs/getCareers";

// An optional link; only web addresses, never javascript: and the like
function linkOf(value) {
	if (!value) return "";
	const link = lineOf(value, "Resume link", 500);
	try {
		if (["http:", "https:"].includes(new URL(link).protocol)) return link;
	} catch {}
	throw new FormError("Invalid resume link URL");
}

export async function POST(request) {
	try {
		const form = await readForm(request, "career", 3);
		const name = lineOf(form.name, "Name", 100);
		const email = emailOf(form.email);
		const phone = lineOf(form.phone, "Phone number", 30);
		const coverLetter = textOf(form.coverLetter, "Cover letter", 8000);
		const link = escapeHtml(linkOf(form.resumeLink));
		const jobId = lineOf(form.jobId, "Job", 30);
		const job = getCareers().find(({ id }) => `JOB-${id}` === jobId);
		if (!job) throw new FormError("This job is no longer open");
		const jobTitle = escapeHtml(job.title);

		await mailToOffice({
			sender: "GS Trans HR",
			subject: `New Job Application: ${job.title} (${jobId})`,
			title: "New Job Application Received",
			content: `
				<div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px;">
					<h3 style="color: #333; margin-top: 0;">Position Details</h3>
					<p><strong>Role:</strong> ${jobTitle}</p>
					<p><strong>Job ID:</strong> ${jobId}</p>
					<hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
					<h3 style="color: #333;">Applicant Information</h3>
					<p><strong>Name:</strong> ${escapeHtml(name)}</p>
					<p><strong>Email:</strong> ${escapeHtml(email)}</p>
					<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
					<p><strong>Resume Link:</strong> ${link ? `<a href="${link}" style="color: #D4AF37;">${link}</a>` : "Not provided"}</p>
					<hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
					<h3 style="color: #333;">Cover Letter</h3>
					<p style="white-space: pre-wrap;">${escapeHtml(coverLetter)}</p>
				</div>
			`,
			footer: "This email was sent from the GS Trans careers portal.",
		});

		await mailToVisitor(email, {
			sender: "GS Trans HR",
			subject: `Application Received: ${job.title} - GS Trans`,
			title: "Thank You for Your Application",
			content: `
				<p>Hello,</p>
				<p>We have successfully received your application for the position of <strong>${jobTitle}</strong> (${jobId}).</p>
				<p>Our HR team will carefully review your application and get back to you within 5-7 business days. If your profile matches our requirements, we will contact you to schedule an interview.</p>
				<p style="margin-top: 20px;">In the meantime, feel free to explore more about GS Trans on our website or connect with us on social media.</p>
				<p>If you have any questions, please contact our HR department at:</p>
				<p style="font-size: 18px; color: #D4AF37; font-weight: bold;">+91 91335 33549</p>
				<p>If you did not apply, someone typed in your address by mistake. You can ignore this email.</p>
				<hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
			`,
			footer: "Best regards,<br /><strong>HR Team - GS Trans</strong><br />Smart Transport, Smarter Solutions",
		});

		return Response.json({
			success: true,
			message: "Application submitted successfully! We'll review and get back to you soon.",
		});
	} catch (error) {
		return failed(error, "Failed to send application. Please try again later.");
	}
}
