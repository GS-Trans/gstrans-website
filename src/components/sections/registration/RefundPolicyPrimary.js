import { company } from "@/content/gstrans";
import Link from "next/link";
import LegalPage from "./LegalPage";

const terms = <Link href="/terms-and-conditions">Terms and Conditions</Link>;
const phone = <a href={`tel:${company.phoneE164}`}>{company.phoneDisplay}</a>;
const email = (
	<a href={`mailto:${company.emails.support}`}>{company.emails.support}</a>
);

const sections = [
	{
		id: "before-pickup",
		title: "Cancelling Before Pickup",
		body: [
			"You can cancel free of charge at any time until the goods are picked up. Open the trip in the GS Trans app and tap “Cancel booking”.",
			"Pickup is the moment you give the driver your OTP after loading. On a Multi-Stop Trip, it is the first pickup.",
			"There is one exception. If the driver has already waited at the pickup for longer than the free waiting time, you pay for the extra time. If you have already paid online, we keep that amount from your payment and return the rest. Otherwise you pay the driver in cash. The app shows the amount before you confirm.",
			"If you have already paid the fare online, it goes back the way you paid. You do not need to ask. If you used a promo code, you can use it again while the offer lasts.",
		],
	},
	{
		id: "after-pickup",
		title: "Cancelling After Pickup",
		body: [
			<>
				After pickup, you cannot cancel in the app. Please call us on {phone} as
				soon as you can.
			</>,
			"A fair charge may apply for the distance travelled, waiting or returning the goods. We tell you the amount before you decide. If you have already paid more than that, we return the difference.",
		],
	},
	{
		id: "we-cancel",
		title: "If the Driver or GS Trans Cancels",
		body: [
			"If your driver cannot come, we look for another driver at no extra cost. You can still cancel until pickup. If we cannot find a driver, you pay nothing.",
			"We may cancel a booking for safety, prohibited goods, wrong details, suspected fraud, legal reasons or if no suitable vehicle is available. If you have already paid, we return your money. You do not need to ask.",
			"If a trip had to stop because of prohibited goods or false details from your side, we may keep a fair charge for the distance travelled and return the rest.",
		],
	},
	{
		id: "payment-problems",
		title: "Payment Problems",
		body: [
			[
				"You were charged twice, charged too much, or charged for a service you did not get: write to us, and we return the amount due to you.",
				"The payment failed, but the money left your account: the bank or the payment company normally sends it back by itself within 5 days. If the payment did reach us, the app shows it. If you see neither, send us the payment reference and we will check it.",
				"Your payment arrived after the booking was cancelled, or after you paid the driver in cash: we return it. You do not need to ask.",
			],
		],
	},
	{
		id: "no-refund",
		title: "When There Is Usually No Refund",
		body: [
			[
				"The goods were delivered as booked.",
				"The goods could not be delivered because the address or phone number was wrong, or because nobody was there to receive them.",
			],
			"If you think your case is different, write to us. We look at every case.",
			<>
				If goods were lost, damaged or late, tell us quickly and send photos.
				Please also read “Loss, Damage and Delay” in our {terms}.
			</>,
			"Nothing on this page takes away rights that the law gives you as a consumer.",
		],
	},
	{
		id: "ask",
		title: "How to Ask for a Refund",
		body: [
			<>
				Write to {email} or call {phone}. You can also write to us in the app,
				under Profile, Support & FAQ. Please tell us:
			</>,
			[
				"Your booking number and your registered phone number.",
				"The date and the amount you paid.",
				"The payment reference, if you paid online. For UPI, this is the UTR number.",
				"What went wrong, with a screenshot or photo if you have one.",
			],
		],
	},
	{
		id: "how-returned",
		title: "How You Get Your Money Back",
		body: [
			"Money goes back the way it came:",
			[
				"UPI, card or net banking: to the same account or card.",
				"GS Trans wallet: back to your wallet.",
				"Partly from the wallet and partly online: each part goes back the way it came.",
				"Cash: to a bank account or UPI ID in your name.",
			],
			"We do not charge a fee for a refund.",
		],
	},
	{
		id: "how-long",
		title: "How Long It Takes",
		body: [
			[
				"Within 48 hours, we confirm that we received your request.",
				"Within 7 working days, we decide and tell you the result. If we need longer, we tell you why. We settle every complaint within one month.",
				"Within 3 working days after that, we send the money.",
				"A refund to your GS Trans wallet shows at once. A bank usually needs another 5 to 7 working days.",
			],
		],
	},
];

const RefundPolicyPrimary = () => (
	<LegalPage
		title="Refund & Cancellation Policy"
		updated="December 29, 2026"
		intro={
			<>
				This page explains how to cancel a GS Trans booking, what it costs, and
				how you get your money back. It is part of our {terms}. GS Trans is run
				by Gamma Smart Trans Pvt Ltd.
			</>
		}
		summary="Cancelling before pickup is free. You pay only for waiting time that was already charged. If we owe you money, it goes back the way you paid."
		sections={sections}
	/>
);

export default RefundPolicyPrimary;
