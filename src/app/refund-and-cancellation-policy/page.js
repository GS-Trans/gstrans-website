export const metadata = {
	title: 'Refund & Cancellation Policy',
	description: 'How to cancel a GS Trans booking, what it costs, and how and when you get your money back.',
	keywords: ['GS Trans refund', 'GS Trans cancellation', 'cancel transport booking', 'refund policy', 'cancellation policy'],
	alternates: {
		canonical: '/refund-and-cancellation-policy',
	},
	openGraph: {
		title: 'GS Trans Refund & Cancellation Policy',
		description: 'How to cancel a GS Trans booking, what it costs, and how and when you get your money back.',
	},
};

import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import Cta from "@/components/sections/cta/Cta";
import HeroInner from "@/components/sections/hero/HeroInner";
import RefundPolicyPrimary from "@/components/sections/registration/RefundPolicyPrimary";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

export default function RefundAndCancellationPolicy() {
	return (
		<div>
			<BackToTop />
			<Header headerType={2} />
			<Header headerType={2} isStickyHeader={true} />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeroInner title={"Refund Policy"} text={"Refund Policy"} />
						<RefundPolicyPrimary />
						<Cta />
					</main>
					<Footer2 />
				</div>
			</div>
			<ClientWrapper />
		</div>
	);
}
