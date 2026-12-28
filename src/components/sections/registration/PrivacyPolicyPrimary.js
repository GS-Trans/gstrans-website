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
				"Booking details: pickup and drop places, sender and receiver names and phone numbers, type and weight of goods, vehicle type, time, fare and instructions.",
				"Saved addresses and routes, ratings, reviews, chat messages and support requests.",
			],
			"Driver partners:",
			[
				"Name, mobile number, email address if given, and profile photo.",
				"Driving licence, PAN, Aadhaar, vehicle registration, insurance and pollution certificate details, and the document photos you upload for verification.",
				"Vehicle details, trips, earnings, ratings, and bank or UPI details for paying you.",
				"Location when you open the app, are online or are on a trip, and proof of delivery such as a photo and the receiver's name.",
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
			"Customer app: with your permission, we use your phone's location to fill in your pickup place and show places near you. You can refuse and type the address instead.",
			"Driver app: we collect the driver's location when they open the app or are online, to offer nearby loads, and during a trip, to guide them and show progress to the customer. While the driver is online or on a trip, this continues even when the driver app is in the background, for example while Google Maps is open. The phone shows a notification or location indicator while this is happening.",
			"You can change location permission at any time in your phone's settings. A driver who turns it off may not be able to receive or complete trips.",
		],
	},
	{
		id: "permissions",
		title: "Other Phone Permissions",
		body: [
			[
				"Notifications: to tell you about bookings, trips and payments. You can turn them off.",
				"Camera and photos: only when you choose to add a profile photo, a document or proof of delivery.",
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
				"The other people in a booking: the driver sees the customer, pickup and delivery details needed for the trip; the customer sees the driver's name, phone number, vehicle, rating and trip location.",
				"Google: maps and address search, notifications, and the cloud servers that run our service.",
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
			"To delete your account, email or call us from your registered details using the contact information below. We will confirm it is you, finish any open booking or payment, and then delete the information we are not required to keep.",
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
		updated="December 28, 2026"
		intro="This policy explains what personal information GS Trans, run by Gamma Smart Trans Pvt Ltd, collects when you use our customer app, driver app and website, why we need it, and the choices you have."
		summary="We collect what we need to move your goods, pay drivers and keep everyone safe. We do not sell your personal information. You can ask us to show, correct or delete it."
		sections={sections}
	/>
);

export default PrivacyPolicyPrimary;
