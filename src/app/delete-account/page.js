export const metadata = {
	title: 'Delete Your Account',
	description: 'How to delete your GS Trans customer or driver account, what we delete and what we have to keep.',
	alternates: {
		canonical: '/delete-account',
	},
	openGraph: {
		title: 'Delete Your GS Trans Account',
		description: 'How to delete your GS Trans customer or driver account, what we delete and what we have to keep.',
	},
};

import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import Cta from "@/components/sections/cta/Cta";
import HeroInner from "@/components/sections/hero/HeroInner";
import DeleteAccountPrimary from "@/components/sections/registration/DeleteAccountPrimary";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

export default function DeleteAccount() {
	return (
		<div>
			<BackToTop />
			<Header headerType={2} />
			<Header headerType={2} isStickyHeader={true} />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeroInner title={"Delete Account"} text={"Delete Account"} />
						<DeleteAccountPrimary />
						<Cta />
					</main>
					<Footer2 />
				</div>
			</div>
			<ClientWrapper />
		</div>
	);
}
