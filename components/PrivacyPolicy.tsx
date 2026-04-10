import React from "react";
import { Link } from "react-router-dom";

const PrivacyPolicy: React.FC = () => {
  return (
    <section id="privacy" className="bg-white py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 text-brand-dark">
        <div className="mb-6">
          <Link
            to="/"
            className="text-sm font-medium text-brand-dark hover:text-gray-600 transition"
          >
            Back to Home
          </Link>
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">Privacy Policy</h2>
        <p className="text-sm text-gray-500 mb-8">
          Effective date: April 7, 2026
        </p>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            This Privacy Policy explains how Deals on the go (\"we\", \"us\",
            \"our\") collects, uses, and shares information when you use our
            website, mobile apps, and related services (collectively, the
            \"Services\").
          </p>

          <h3 className="text-xl font-semibold text-brand-dark">
            Information We Collect
          </h3>
          <p>
            We collect information you provide directly, such as your name,
            email, phone number, business details (for merchants), and any
            content you submit.
          </p>
          <p>
            We also collect information automatically, such as device details,
            app usage, IP address, approximate location, and cookies or similar
            technologies.
          </p>

          <h3 className="text-xl font-semibold text-brand-dark">
            How We Use Information
          </h3>
          <p>We use information to:</p>
          <ul className="list-disc pl-5">
            <li>Provide, maintain, and improve the Services.</li>
            <li>Process transactions and send related updates.</li>
            <li>Personalize deals, recommendations, and content.</li>
            <li>Respond to requests and provide support.</li>
            <li>Protect against fraud, abuse, and security risks.</li>
          </ul>

          <h3 className="text-xl font-semibold text-brand-dark">
            How We Share Information
          </h3>
          <p>
            We may share information with service providers that help us run the
            Services, such as hosting, analytics, payments, and messaging. We
            may also share information with merchants, agents, or partners when
            you engage with their offers, and when required by law.
          </p>

          <h3 className="text-xl font-semibold text-brand-dark">Your Choices</h3>
          <p>
            You can access, update, or delete your account information through
            the Services. You can also opt out of promotional messages by
            following unsubscribe instructions or contacting us.
          </p>

          <h3 className="text-xl font-semibold text-brand-dark">Data Retention</h3>
          <p>
            We retain information for as long as needed to provide the Services,
            comply with legal obligations, resolve disputes, and enforce our
            agreements.
          </p>

          <h3 className="text-xl font-semibold text-brand-dark">
            Changes to This Policy
          </h3>
          <p>
            We may update this Privacy Policy from time to time. If we make
            material changes, we will update the effective date and provide
            notice through the Services.
          </p>

          <h3 className="text-xl font-semibold text-brand-dark">Contact Us</h3>
          <p>
            If you have questions about this Privacy Policy, please contact
            TechnoBoost Services through the support channels listed in the
            app or website.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
