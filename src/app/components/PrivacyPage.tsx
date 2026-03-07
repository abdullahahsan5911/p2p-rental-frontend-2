export function PrivacyPage() {
  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-[800px] mx-auto px-6 lg:px-8 py-16">
        <div className="mb-10">
          <div className="text-[12px] uppercase tracking-[0.04em] font-semibold text-primary mb-2">Legal</div>
          <h1 className="text-[2rem] font-bold text-foreground mb-2">Privacy Policy</h1>
          <p className="text-muted-foreground text-sm">Last updated: March 1, 2025</p>
        </div>

        <div className="prose-custom space-y-8 text-[15px] text-foreground leading-relaxed">
          {[
            {
              title: "1. Information we collect",
              body: "We collect information you provide directly to us, such as when you create an account, post a listing, book a rental, or contact us for support. This includes your name, email address, phone number, payment information, and any communications you send us. We also collect information automatically when you use our services, including log data, device information, and location information."
            },
            {
              title: "2. How we use your information",
              body: "We use the information we collect to provide, maintain, and improve our services; process transactions; send transactional and promotional communications; respond to your comments and questions; monitor and analyze trends and usage; and comply with legal obligations. We do not sell your personal information to third parties."
            },
            {
              title: "3. Information sharing",
              body: "We share your information with other users as necessary to facilitate rentals (e.g., sharing your first name and profile photo with a listing owner). We may also share information with service providers who perform services on our behalf, when required by law, or in connection with a business transfer. All third-party partners are contractually obligated to maintain confidentiality."
            },
            {
              title: "4. Data retention",
              body: "We retain your information for as long as your account is active or as needed to provide you with services. You may request deletion of your account at any time from the Settings page. Note that some information may be retained for legal compliance or fraud prevention purposes."
            },
            {
              title: "5. Security",
              body: "We take reasonable measures to protect your personal information from unauthorized access, use, or disclosure. All payment information is encrypted using SSL. However, no method of transmission over the internet is 100% secure. We encourage you to use a strong, unique password for your RentConnect account."
            },
            {
              title: "6. Cookies",
              body: "We use cookies and similar tracking technologies to track activity on our services and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our services."
            },
            {
              title: "7. Your rights",
              body: "Depending on your location, you may have the right to access, correct, or delete your personal data; object to or restrict processing; and request data portability. To exercise any of these rights, please contact us at privacy@rentconnect.com."
            },
            {
              title: "8. Contact us",
              body: "If you have any questions about this Privacy Policy, please contact us at privacy@rentconnect.com or by mail at RentConnect Inc., 123 Market Street, Suite 400, San Francisco, CA 94105."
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
