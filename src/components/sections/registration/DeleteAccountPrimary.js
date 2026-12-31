import { company } from "@/content/gstrans";
import Link from "next/link";
import LegalPage from "./LegalPage";

const privacy = <Link href="/privacy-policy">Privacy Policy</Link>;
const phone = <a href={`tel:${company.phoneE164}`}>{company.phoneDisplay}</a>;
const email = (
	<a
		href={`mailto:${company.emails.support}?subject=${encodeURIComponent("Delete my account")}`}
	>
		{company.emails.support}
	</a>
);

const sections = [
	{
		id: "in-the-app",
		title: "Ask in the App",
		body: [
			"The steps are the same in both apps, GS Trans (for customers) and GS Trans Driver:",
			[
				"Open the app and sign in.",
				"Tap Profile, then Settings.",
				"Scroll down and tap “Delete account”.",
				"Confirm. Your request goes to our team.",
			],
		],
	},
	{
		id: "without-the-app",
		title: "Ask Without the App",
		body: [
			<>
				You do not need the app to ask. Write to {email} or call {phone}. Tell us
				the phone number you signed up with, and whether you use the customer app
				or the driver app.
			</>,
		],
	},
	{
		id: "what-happens",
		title: "What Happens Next",
		body: [
			[
				"We contact you on your registered phone number to make sure the request is from you.",
				"Open trips must be finished or cancelled first.",
				"Open payments must be settled first. This includes refunds, money in your GS Trans wallet, and a driver's earnings or dues.",
				"Then we delete the account, within 30 days of your request. We cannot bring it back.",
			],
			"You can sign up again later with the same phone number. You start with a new, empty account.",
		],
	},
	{
		id: "deleted",
		title: "What We Delete",
		body: [
			"For everyone:",
			[
				"Your name, phone number, email address and profile photo.",
				"Chat messages you sent, notifications, and your conversations with the assistant in the app.",
				"Saved addresses and routes, bank and UPI details, and the link to your phone for notifications.",
			],
			"For customers, also:",
			[
				"Sender and receiver names and phone numbers, and the instructions on your bookings.",
				"Papers you added to a booking, such as an e-way bill.",
			],
			"For drivers, also:",
			[
				"Your licence, Aadhaar, PAN and vehicle papers, with their photos and numbers.",
				"Your vehicle details and your last location.",
			],
		],
	},
	{
		id: "kept",
		title: "What We Keep, and Why",
		body: [
			[
				"Trip records: booking number, places, goods, times, fare, and photos taken at pickup and delivery.",
				"Payment records: payments, refunds, wallet entries, commission and payouts.",
				"Star ratings, without the comment you wrote.",
				"Requests you sent to our team, and our own record of the deletion.",
			],
			"We need these for tax and accounts, and to settle complaints or prevent fraud. We keep them only as long as the law or an open case requires, for tax and accounts up to 8 years. Your name and phone number are no longer on your account.",
			<>Our {privacy} explains how we handle personal information.</>,
		],
	},
];

const DeleteAccountPrimary = () => (
	<LegalPage
		title="Delete Your Account"
		updated="December 31, 2026"
		intro="This page explains how to delete your account in the apps GS Trans (for customers) and GS Trans Driver, and what happens to your information. Both apps are run by Gamma Smart Trans Pvt Ltd."
		summary="In the app, open Profile, then Settings, and tap “Delete account”. Without the app, write to us or call us. It costs nothing."
		sections={sections}
	/>
);

export default DeleteAccountPrimary;
