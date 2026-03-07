export function TermsPage() {
  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-[800px] mx-auto px-6 lg:px-8 py-16">
        <div className="mb-10">
          <div className="text-[12px] uppercase tracking-[0.04em] font-semibold text-primary mb-2">Legal</div>
          <h1 className="text-[2rem] font-bold text-foreground mb-2">Terms of Service</h1>
          <p className="text-muted-foreground text-sm">Last updated: March 1, 2025</p>
        </div>

        <div className="space-y-8 text-[15px] text-foreground leading-relaxed">
          {[
            {
              title: "1. Acceptance of terms",
              body: "By accessing or using the RentConnect platform, website, or applications (collectively, the \"Services\"), you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use our Services. We may update these terms from time to time; continued use of the Services constitutes acceptance of the revised terms."
            },
            {
              title: "2. Eligibility",
              body: "You must be at least 18 years old and legally capable of entering into binding contracts to use RentConnect. By using the Services, you represent and warrant that you meet these requirements. Accounts found to be created by individuals under 18 will be terminated immediately."
            },
            {
              title: "3. Your account",
              body: "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use. RentConnect reserves the right to suspend or terminate accounts that violate these terms."
            },
            {
              title: "4. Listings and rentals",
              body: "Owners are solely responsible for ensuring their listings are accurate, lawful, and safe. Renters are responsible for using items in accordance with the owner's rules and returning them in the same condition. Any dispute arising from a rental must be reported through the platform within 48 hours of the rental end date."
            },
            {
              title: "5. Payments and fees",
              body: "RentConnect charges a 10% service fee on each rental transaction. Payments are processed through our secure third-party payment processors. Security deposits are held in escrow and released after the rental period ends without damage claims. Refunds are subject to our Refund Policy."
            },
            {
              title: "6. Prohibited conduct",
              body: "You agree not to: use the Services for any unlawful purpose; post false or misleading listings; harass, threaten, or defraud other users; attempt to circumvent our payment system; or interfere with the proper functioning of the platform. Violations may result in immediate account suspension."
            },
            {
              title: "7. Limitation of liability",
              body: "RentConnect is a marketplace platform and is not a party to any rental agreement between owners and renters. To the maximum extent permitted by law, RentConnect shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the Services."
            },
            {
              title: "8. Governing law",
              body: "These Terms shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions. Any disputes shall be resolved exclusively in the federal and state courts located in San Francisco County, California."
            },
          ].map((section) => (
            <section key={section.title}>
              <h2 className="text-[1.05rem] font-semibold text-foreground mb-2">{section.title}</h2>
              <p className="text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
