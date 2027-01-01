import Link from "next/link";
import LegalPage from "./LegalPage";

const sections = [
	{
		id: "info",
		title: "Information We Collect",
		body: [
			"What we collect depends on how you use GS Trans.",
			"Customers:",
			[
				"Account details: your name, mobile number, email address if you give one, address and profile photo if you add one.",
				"Booking details: pickup and drop places, sender and receiver names and phone numbers, type and weight of goods, vehicle type, time, fare, instructions, and papers you add, such as an e-way bill or an insurance policy.",
				"Saved addresses and routes, ratings, reviews, chat messages, support requests and emergency alerts.",
			],
			"Driver partners:",
			[
				"Name, mobile number, email address if given, and profile photo.",
				"Driving licence, PAN, Aadhaar, vehicle registration, insurance and pollution certificate details, and the document photos you upload for verification. A program on our own server reads these papers, except Aadhaar cards, so that our team can check them faster. Please don't upload an Aadhaar card in place of another paper.",
				"Vehicle details, trips, earnings, ratings, and bank or UPI details for paying you.",
				"Location while you are online or on a trip, photos of the goods at pickup and delivery with time and place, and the name of the person who took the goods.",
			],
			"Vehicle owners, who have vehicles that other people drive:",
			[
				"Name, mobile number, the details and papers of each vehicle, and bank or UPI details for paying them.",
				"The mobile numbers of the drivers they ask to drive for them. A driver we ask in this way can say no, and then the owner learns only that.",
			],
			"Website visitors:",
			[
				"What you type in our contact and job application forms.",
				"Basic usage information through cookies (see Cookies and Analytics).",
			],
			"We also keep technical information needed to run the service safely, such as IP address, device and app type, notification token, sign-in records and error logs.",
			"If you give us another person's details, such as a receiver's name and phone number, please make sure they are happy for you to share them.",
		],
	},
	{
		id: "location",
		title: "Location",
		body: [
			"Customer app: with your permission, we use your phone's location to fill in your pickup place and show places near you. You can refuse and type the address instead. If you alert our office with the emergency button, your location is sent along, so that we can help.",
			"Driver app: we collect the driver's location while they are online, to offer nearby loads, and during a trip, to guide them, to show the customer, the sender and the receiver where the vehicle is, and to notice when a load stands still. While the driver is online or on a trip, this continues even when the driver app is in the background, for example while Google Maps is open. The phone shows a notification or location indicator while this is happening.",
			"You can change location permission at any time in your phone's settings. A driver who turns it off may not be able to receive or complete trips.",
		],
	},
	{
		id: "permissions",
		title: "Other Phone Permissions",
		body: [
			[
				"Notifications: to tell you about bookings, trips and payments. You can turn them off.",
				"Camera and photos: only when you add a profile photo or a document, or when a driver takes a photo of the goods at pickup or delivery.",
				"Microphone: only if you choose to speak instead of typing in a feature that offers it. Speech is turned into text by your phone's own speech service.",
			],
		],
	},
	{
		id: "use",
		title: "How We Use Information",
		body: [
			[
				"To create your account and sign you in with a one-time password (OTP).",
				"To calculate fares, find a driver, run the trip and show its progress.",
				"To pass chat messages between customer and driver, each in the language they chose in the app.",
				"To verify drivers, vehicles and documents.",
				"To handle payments, driver earnings, refunds and invoices.",
				"To answer questions, solve complaints and handle accidents, loss or damage.",
				"To prevent fraud and misuse, and keep people and goods safe.",
				"To fix problems and improve our apps and website.",
				"To meet our duties under Indian law, such as tax and transport rules.",
			],
			"We use your information with your consent, to provide a service you asked for, or where the law allows or requires it. You can withdraw your consent, but some features will then stop working.",
		],
	},
	{
		id: "sharing",
		title: "Who We Share It With",
		body: [
			"We do not sell your personal information. We share only what is needed, with:",
			[
				"The other people in a booking: the driver sees the customer, pickup and delivery details needed for the trip, and only the areas once the trip is over and paid, or a day later at the latest. The customer, the sender and the receiver see the driver's name, phone number, vehicle and trip location. The customer also sees the driver's rating.",
				"A vehicle owner, when a driver has agreed in the app to drive for them: the owner sees the driver's name, phone number and whether we have checked the driving licence, whether the vehicle is online or on a trip and where it is, and the areas, time and earnings of its trips. The money of these trips is paid to the owner. The driver sees the owner's name and phone number. The owner does not see the customer's details, or the driver's own papers. This ends when the driver stops driving for the owner, which the driver can do in the app at any time except during a trip. The owner keeps the list of past trips.",
				"Google: maps and address search, notifications, translating chat messages between customer and driver, and the cloud servers that run our service.",
				"MSG91: sending the OTP by SMS.",
				"OpenStreetMap: finding the address of a place when needed.",
				"Payment companies, such as PhonePe or Razorpay, when you use an online payment offered in the app. They handle your card or UPI details; we never receive your full card number or PIN.",
				"An artificial intelligence provider, such as Google, if an AI assistant is offered in the app and you choose to use it.",
				"Vercel, which hosts our website, and our email provider, which delivers website form messages.",
				"Insurers, auditors and professional advisers, when needed.",
				"Police, courts, transport, tax or other authorities, when the law requires it or to protect someone's safety.",
			],
			"If our business is merged or sold, your information may pass to the new owner, who must protect it in the same way.",
		],
	},
	{
		id: "storage",
		title: "Where It Is Kept and How We Protect It",
		body: [
			"Our main servers and database are in India. Some of the companies listed above may handle information in other countries, as Indian law allows.",
			"We protect information with encrypted connections, sign-in checks, and limits on who can see it. No system is completely safe, so please keep your phone and OTP private and tell us quickly if you notice anything wrong. If a data breach affects you, we will inform you and the authorities as the law requires.",
		],
	},
	{
		id: "retention",
		title: "How Long We Keep It",
		body: [
			"We keep account information while your account is open. After it is closed, we keep only what we still need for tax and accounting, legal duties, open payments, complaints or fraud prevention, and then delete it or remove your identity from it.",
		],
	},
	{
		id: "rights",
		title: "Your Choices and Rights",
		body: [
			"You can ask us to:",
			[
				"Tell you what information we hold about you and who has received it.",
				"Correct or update it.",
				"Delete your account and information.",
				"Stop using information you agreed to share earlier.",
				"Record a person who can use these rights for you if you die or cannot act.",
			],
			<>
				To delete your account, tap “Delete account” in the app under Profile,
				Settings, or email or call us using the contact information below. We
				will confirm it is you, finish any open booking or payment, and then
				delete the information we are not required to keep. Read more on{" "}
				<Link href="/delete-account">Delete Your Account</Link>.
			</>,
			"If you are not satisfied with our answer, you may complain to the Data Protection Board of India where the law provides for it.",
		],
	},
	{
		id: "cookies",
		title: "Cookies and Analytics",
		body: [
			"Our website uses Google Analytics to understand which pages are visited. It uses cookies and receives information such as your browser type, approximate location and pages viewed. You can block or delete cookies in your browser settings, and the website will still work. Our contact page also shows a Google map.",
			"Our apps store your sign-in, language, theme and recent places on your phone so that they work properly.",
		],
	},
	{
		id: "children",
		title: "Children",
		body: [
			"GS Trans is for people aged 18 or older. We do not knowingly collect information from children. If you think a child has given us information, contact us and we will delete it.",
		],
	},
	{
		id: "changes",
		title: "Changes to This Policy",
		body: [
			"We may update this policy when our service or the law changes. The date at the top shows the latest version. We will tell you in the app or by message about important changes.",
		],
	},
];

const PrivacyPolicyPrimary = () => (
	<LegalPage
		title="Privacy Policy"
		updated="January 1, 2027"
		intro="This policy explains what personal information GS Trans, run by Gamma Smart Trans Pvt Ltd, collects when you use our customer app, driver app and website, why we need it, and the choices you have."
		summary="We collect what we need to move your goods, pay drivers and keep everyone safe. We do not sell your personal information. You can ask us to show, correct or delete it."
		sections={sections}
	/>
);

export default PrivacyPolicyPrimary;
