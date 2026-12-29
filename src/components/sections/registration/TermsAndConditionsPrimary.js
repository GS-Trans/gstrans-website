import Link from "next/link";
import LegalPage from "./LegalPage";

const sections = [
	{
		id: "service",
		title: "About Our Service",
		body: [
			"GS Trans connects customers who need goods moved with independent vehicle owners and drivers (“driver partners”). We provide the apps, website, booking, tracking and support. The driver partner who accepts your booking carries out the transport, unless we agree otherwise in writing.",
			"We offer services only within India, on the routes shown in the app. We cannot promise that a driver will always be available or will arrive at an exact time.",
		],
	},
	{
		id: "account",
		title: "Your Account",
		body: [
			[
				"You must be at least 18 years old and able to enter into a contract.",
				"Give correct details and keep them up to date.",
				"Keep your phone, password and sign-in OTP private. Tell us at once if someone else may be using your account.",
				"Do not use another person's identity, documents, vehicle or bank details.",
			],
		],
	},
	{
		id: "booking",
		title: "Booking",
		body: [
			"Please give the correct pickup and drop places, contact people, type and weight of goods, and vehicle. Wrong details can cause delay, a changed fare or cancellation.",
			"You are responsible for having the documents your goods need, such as an invoice or e-way bill.",
			"Share the OTP of a stop with your driver only after the goods are loaded or unloaded there. The driver takes a photo of the goods at pickup and delivery and may ask who took them.",
			"The sender and the receiver you name can follow the trip in our customer app. They do not see the price or your OTP.",
		],
	},
	{
		id: "price",
		title: "Fares and Payment",
		body: [
			"The fare is calculated by our server from things like distance, vehicle, weight and route, and is shown before you confirm.",
			"Extra charges such as tolls, parking, waiting, loading or unloading apply only if they are included in the fare or you were told about them and agreed before they were charged.",
			"Pay using the methods shown in the app. Online payments are handled by payment companies under their own terms. If money leaves your account but the app does not show the payment, send us the payment reference.",
			"Driver partners pay GS Trans a commission on trips. The rate is shown or told to them separately.",
		],
	},
	{
		id: "cancel",
		title: "Cancellation and Refunds",
		body: [
			"You can cancel in the app before pickup. We do not currently charge a cancellation fee. If we introduce one, we will show it before you confirm the cancellation.",
			"After pickup, please contact us. A fair charge may apply for the distance travelled, waiting or returning the goods.",
			"We may cancel a booking for safety, prohibited goods, wrong details, suspected fraud, legal reasons or if no suitable vehicle is available.",
			"If you paid for a service that was not provided, or were charged twice, contact us with your booking number. We will check it and return the amount due to you, normally to the way you paid.",
			<>
				Our{" "}
				<Link href="/refund-and-cancellation-policy">
					Refund and Cancellation Policy
				</Link>{" "}
				explains the details.
			</>,
		],
	},
	{
		id: "goods",
		title: "Goods You Cannot Send",
		body: [
			[
				"Illegal, stolen or fake goods.",
				"Explosives, fireworks, weapons or ammunition.",
				"Narcotics and other controlled substances.",
				"Gas cylinders, fuel, acids, poisons, radioactive or other dangerous material.",
				"People or live animals.",
				"Cash, jewellery, important original documents or other very valuable items, unless we agreed in writing.",
				"Goods that are heavier or larger than the vehicle may legally carry.",
			],
			"A driver may refuse goods that look unsafe, badly packed, overweight or prohibited. We may report illegal goods to the authorities.",
		],
	},
	{
		id: "handling",
		title: "Packing, Loading and Delivery",
		body: [
			"Pack goods securely and label anything fragile. Agree with the driver before the trip about who will load and unload. The place of pickup and delivery must be safe to reach.",
			"The receiver should check the goods on delivery and report any shortage or damage to us as soon as possible, with photos.",
		],
	},
	{
		id: "conduct",
		title: "Fair and Safe Use",
		body: [
			[
				"Treat drivers, customers and our team with respect. No threats, harassment or discrimination.",
				"Do not ask a driver to overload, speed or break any law.",
				"Do not make false bookings, reviews or complaints, or misuse offers.",
				"Do not try to break into, copy data from, or disturb our apps and website.",
			],
			"The emergency button in the customer app helps you to call 112 and to alert our team. It does not replace the police, the ambulance or the fire service.",
			"We may limit or close an account for unsafe behaviour, fraud, false details, unpaid charges or breaking these terms. Where possible we will tell you why, and you may ask us to review the decision.",
		],
	},
	{
		id: "drivers",
		title: "Driver Partners",
		body: [
			"Driver partners must hold a valid licence, registration, insurance, pollution certificate and any permit required, and must keep their documents up to date in the app. They are independent and are not employees of GS Trans.",
			"They must follow traffic and transport laws, look after the goods in their care, and share their location during a trip.",
		],
	},
	{
		id: "loss",
		title: "Loss, Damage and Delay",
		body: [
			"Keep a record of the condition and value of your goods, and consider insurance for valuable loads. GS Trans does not include goods insurance unless we clearly say so in writing.",
			"If goods are lost, damaged or late, tell us quickly and we will help look into it. Who is responsible depends on what happened and on the law. We are not responsible for losses caused by wrong details, poor packing or events outside our reasonable control, as far as the law allows.",
			"Nothing in these terms takes away rights that the law gives you as a consumer, or limits responsibility that cannot legally be limited.",
		],
	},
	{
		id: "content",
		title: "Our Website and Content",
		body: [
			"The text, logos, pictures and software in our apps and website belong to GS Trans or its licensors. Please do not copy them without written permission.",
			"We try to keep everything correct and available, but there may sometimes be mistakes or interruptions.",
		],
	},
	{
		id: "privacy",
		title: "Privacy",
		body: [
			"Our Privacy Policy explains what information we collect, including location, and how we use it. You can read it at www.gstrans.in/privacy-policy.",
		],
	},
	{
		id: "law",
		title: "Law and Disputes",
		body: [
			"Indian law applies to these terms. Please contact us first so we can try to solve the problem. You can still go to a consumer forum or a court that has authority to hear the matter.",
		],
	},
	{
		id: "changes",
		title: "Changes to These Terms",
		body: [
			"We may update these terms when our service or the law changes. The date at the top shows the latest version. We will tell you in the app or by message about important changes. If you do not agree, you can stop using GS Trans and ask us to close your account.",
		],
	},
];

const TermsAndConditionsPrimary = () => (
	<LegalPage
		title="Terms & Conditions"
		updated="December 29, 2026"
		intro="These terms apply when you use the GS Trans customer app, driver app and website, run by Gamma Smart Trans Pvt Ltd. By creating an account, making a booking or accepting a trip, you agree to them."
		summary="Give correct details, send only legal and well-packed goods, pay the agreed fare, treat people with respect, and contact us if something goes wrong."
		sections={sections}
	/>
);

export default TermsAndConditionsPrimary;
