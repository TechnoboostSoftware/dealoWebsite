import React from "react";
import { Link } from "react-router-dom";

const TermsOfService: React.FC = () => {
  return (
    <section id="terms" className="bg-gray-50 py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 text-brand-dark">
        <div className="mb-6">
          <Link
            to="/"
            className="text-sm font-medium text-brand-dark hover:text-gray-600 transition"
          >
            Back to Home
          </Link>
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">
          Terms of Service
        </h2>
        <p className="text-sm text-gray-500 mb-8">
          Effective date: April 7, 2026
        </p>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            These Terms of Service (\"Terms\") govern your access to and use of
            the Deals on the go website, apps, and related services
            (collectively, the \"Services\"). By using the Services, you agree
            to these Terms.
          </p>

          <h3 className="text-xl font-semibold text-brand-dark">
            Eligibility and Accounts
          </h3>
          <p>
            You must be able to form a binding contract to use the Services. You
            are responsible for maintaining the confidentiality of your account
            and for all activity that occurs under it.
          </p>

          <h3 className="text-xl font-semibold text-brand-dark">
            Using the Services
          </h3>
          <p>When using the Services, you agree not to:</p>
          <ul className="list-disc pl-5">
            <li>Use the Services for unlawful, harmful, or fraudulent purposes.</li>
            <li>Interfere with or disrupt the Services or related systems.</li>
            <li>Attempt to access non-public areas or data.</li>
            <li>Misrepresent your identity or business.</li>
          </ul>

          <h3 className="text-xl font-semibold text-brand-dark">
            Deals, Merchants, and Agents
          </h3>
          <p>
            Deals are offered by merchants and may be facilitated by agents. We
            do not guarantee the availability, accuracy, or quality of any deal
            or merchant offering. Your transactions with merchants are between
            you and the merchant.
          </p>

          <h3 className="text-xl font-semibold text-brand-dark">
            Payments and Refunds
          </h3>
          <p>
            If payments are supported, you agree to provide accurate payment
            information. Refunds, if any, are governed by the merchant’s
            policies unless otherwise stated.
          </p>

          <h3 className="text-xl font-semibold text-brand-dark">
            Intellectual Property
          </h3>
          <p>
            The Services, including content and branding, are owned by
            TechnoBoost Services or its licensors and are protected by
            intellectual property laws.
          </p>

          <h3 className="text-xl font-semibold text-brand-dark">
            Termination
          </h3>
          <p>
            We may suspend or terminate access to the Services if you violate
            these Terms or if we reasonably believe your use may harm the
            Services or other users.
          </p>

          <h3 className="text-xl font-semibold text-brand-dark">
            Disclaimers and Limitation of Liability
          </h3>
          <p>
            The Services are provided \"as is\" and \"as available\". To the
            fullest extent permitted by law, TechnoBoost Services disclaims all
            warranties and will not be liable for indirect, incidental, or
            consequential damages arising from your use of the Services.
          </p>

          <h3 className="text-xl font-semibold text-brand-dark">
            Changes to These Terms
          </h3>
          <p>
            We may update these Terms from time to time. If we make material
            changes, we will update the effective date and provide notice
            through the Services.
          </p>

          <h3 className="text-xl font-semibold text-brand-dark">Contact Us</h3>
          <p>
            Questions about these Terms can be directed to TechnoBoost Services
            through the support channels listed in the app or website.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TermsOfService;
