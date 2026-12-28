import { company } from "@/content/gstrans";

const grievanceOfficer = {
	name: "T Ravi Kumar",
	email: "ravikumar@gstrans.in",
};

// Shared layout for the Privacy Policy, the Terms & Conditions and the
// Refund & Cancellation Policy. Each section is { id, title, body }, where a
// body item is a paragraph (string, or JSX when it has links) or a bulleted
// list (array of strings).
const LegalPage = ({ title, updated, intro, summary, sections }) => {
	return (
		<section className="terms-and-conditions section-gap">
			<div className="container">
				<div className="row justify-content-center">
					<div className="col-12 col-lg-10">
						<div className="terms-and-conditions-wrapper">
							<div>
								<h2>
									{title} <span className="pill">{company.name}</span>
								</h2>
								<p className="muted">Last updated: {updated}</p>
								<p>{intro}</p>
								<div className="note">
									<strong>Short version:</strong> {summary}
								</div>
							</div>

							<nav className="toc" aria-label="Table of contents">
								<h3>Table of Contents</h3>
								<ol>
									{[
										...sections,
										{ id: "contact", title: "Contact and Complaints" },
									].map(({ id, title }) => (
										<li key={id}>
											<button className="tj-scroll-btn" data-target={`#${id}`}>
												{title}
											</button>
										</li>
									))}
								</ol>
							</nav>

							{sections.map(({ id, title, body }, index) => (
								<div id={id} key={id}>
									<h3>
										{index + 1}. {title}
									</h3>
									{body.map((item, i) =>
										Array.isArray(item) ? (
											<ul key={i}>
												{item.map((line) => (
													<li key={line}>{line}</li>
												))}
											</ul>
										) : (
											<p key={i}>{item}</p>
										)
									)}
								</div>
							))}

							<div id="contact">
								<h3>{sections.length + 1}. Contact and Complaints</h3>
								<p>
									For questions, requests or complaints, contact us and include
									your registered phone number and, if it is about a trip, your
									booking number.
								</p>
								<ul>
									<li>Gamma Smart Trans Pvt Ltd ({company.name})</li>
									<li>
										{company.address.line1} {company.address.postalCode}
									</li>
									<li>
										Email:{" "}
										<a href={`mailto:${company.emails.support}`}>
											{company.emails.support}
										</a>
									</li>
									<li>
										Phone:{" "}
										<a href={`tel:${company.phoneE164}`}>
											{company.phoneDisplay}
										</a>
									</li>
								</ul>
								<p>
									If you have a complaint, or a request about your personal
									information, you can write to our Grievance Officer:
								</p>
								<ul>
									<li>{grievanceOfficer.name}, Grievance Officer</li>
									<li>
										Email:{" "}
										<a href={`mailto:${grievanceOfficer.email}`}>
											{grievanceOfficer.email}
										</a>
									</li>
								</ul>
								<p>
									Please never send us an OTP, UPI PIN, card PIN or password. We
									will not ask for them.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default LegalPage;
