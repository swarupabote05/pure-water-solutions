import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, CheckCircle2, ChevronRight, Mail, MapPin, Phone, Shield } from 'lucide-react'

import { FloatingCall } from '@/components/floating-call'
import { FloatingWhatsApp } from '@/components/floating-whatsapp'
import { SiteFooter } from '@/components/site-footer'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { images } from '@/lib/image-data'
import { fullAddress, mapsDirectionsUrl, site, whatsappLink, whatsappMessages } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for Pure Water Solutions - Learn how we collect, use, and protect your information for RO repair and water purifier services in Pune.',
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy | Pure Water Solutions',
    description:
      'Privacy Policy for Pure Water Solutions - Learn how we collect, use, and protect your information for RO repair and water purifier services in Pune.',
    url: '/privacy-policy',
    type: 'website',
  },
}

export default function PrivacyPolicyPage() {
  const bookHref = whatsappLink(whatsappMessages.book)

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 glass border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-lg outline-offset-4 transition-transform duration-300 hover:scale-[1.02]"
            aria-label="Pure Water Solutions Home"
          >
            <Image
              src={images.logo.src}
              width={images.logo.width}
              height={images.logo.height}
              alt={`${site.name} logo`}
              priority
              className="h-10 w-auto sm:h-12"
            />
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <a
              href={bookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta hidden h-10 items-center gap-2 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground shadow-md shadow-primary/25 hover:shadow-lg sm:inline-flex sm:text-sm"
            >
              <WhatsAppIcon className="size-4" />
              <span>Book Service</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="min-h-screen bg-background">
        {/* Hero Section */}
        <div className="border-b border-border/50 bg-gradient-to-b from-secondary/60 to-background py-10 sm:py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs font-medium text-muted-foreground sm:text-sm">
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <ChevronRight className="size-3.5" aria-hidden="true" />
              <span className="text-foreground" aria-current="page">
                Privacy Policy
              </span>
            </nav>

            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Shield className="size-4" aria-hidden="true" />
              <span>Legal & Privacy</span>
            </div>

            <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Privacy Policy
            </h1>

            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              <strong>Last Updated:</strong> 23 September 2026 &bull; Effective for all visitors and customers of Pure Water Solution.
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
          <div className="prose prose-slate max-w-none space-y-10 text-foreground/85">
            {/* 01. Introduction */}
            <section className="rounded-2xl border border-border/80 bg-card p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                01. Introduction
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  <strong>Pure Water Solution</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is dedicated to safeguarding your privacy and ensuring your personal information is protected with the highest level of care and integrity. We specialize in providing comprehensive water purifier and RO (Reverse Osmosis) sales, repair, maintenance, installation, uninstallation, filter replacement, and annual maintenance contract (AMC) services to residential, commercial, and industrial clients across Wakad, Pimpri-Chinchwad, Pune, and surrounding regions.
                </p>
                <p>
                  This Privacy Policy outlines how we collect, use, store, process, and protect your personal information when you visit or interact with our website (
                  <a href="https://purewater-sol.com" target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
                    https://purewater-sol.com
                  </a>
                  ), submit enquiries, contact us via phone, WhatsApp, or email, or schedule a service appointment with our technicians. By using our website and services, you agree to the collection and use of information in accordance with this Privacy Policy.
                </p>
              </div>
            </section>

            {/* 02. Information We Collect */}
            <section className="rounded-2xl border border-border/80 bg-card p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                02. Information We Collect
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  We only collect information that is strictly necessary to provide you with prompt, efficient, and professional water purifier services.
                </p>
                <div className="space-y-3">
                  <h3 className="font-heading text-base font-semibold text-foreground sm:text-lg">
                    Personal Information:
                  </h3>
                  <p>When you fill out an enquiry form, request a quote, book a service visit, or contact us directly, we may collect:</p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {[
                      'Full Name',
                      'Mobile / Phone Number',
                      'Email Address',
                      'Service Address / Physical Location',
                      'Water Purifier Brand & Model',
                      'Problem Description & Service Details',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2">
                  <h3 className="font-heading text-base font-semibold text-foreground sm:text-lg">
                    Information Provided Through Communication:
                  </h3>
                  <p className="mt-1">
                    When you contact us via telephone call, WhatsApp message, SMS, or email, we may retain records of that communication, including message contents, call logs, and technician visit notes, to ensure quality customer care and service continuity.
                  </p>
                </div>
                <div className="pt-2">
                  <h3 className="font-heading text-base font-semibold text-foreground sm:text-lg">
                    Technical &amp; Usage Information:
                  </h3>
                  <p className="mt-1">
                    When you browse our website, standard web server logs and analytics may automatically record non-personally identifiable technical information such as your IP address, browser type and version, device type, operating system, pages visited, time spent on pages, referring URLs, and access times.
                  </p>
                </div>
              </div>
            </section>

            {/* 03. How We Use Your Information */}
            <section className="rounded-2xl border border-border/80 bg-card p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                03. How We Use Your Information
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>We use the personal information collected from you solely for legitimate business and customer service purposes, including:</p>
                <ul className="space-y-2.5">
                  {[
                    'Responding promptly to customer enquiries, questions, and service requests.',
                    'Providing accurate price quotations, service estimates, and product details.',
                    'Scheduling, dispatching, and managing on-site service appointments with certified technicians.',
                    'Processing service orders, filter replacements, repairs, and RO installations.',
                    'Sending appointment confirmations, technician arrival notifications, service reminders, and follow-ups.',
                    'Delivering ongoing customer support and resolving service or warranty queries.',
                    'Maintaining internal customer interaction records, service histories, and invoicing.',
                    'Improving website functionality, user experience, and service quality.',
                    'Complying with applicable legal, accounting, tax, and regulatory obligations.',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 04. How We Share Your Information */}
            <section className="rounded-2xl border border-border/80 bg-card p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                04. How We Share Your Information
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  We deeply respect your privacy. <strong>Pure Water Solution does not sell, rent, trade, or lease your personal information to third-party marketing companies, advertisers, or lead brokers under any circumstances.</strong>
                </p>
                <p>We only share relevant information in the following limited and necessary situations:</p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      <strong>Authorized Technicians &amp; Service Personnel:</strong> We share relevant service details (your name, phone number, address, and service requirement) with our assigned field technicians so they can reach your location and execute the requested work.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      <strong>Trusted Service Providers:</strong> We may work with third-party technical infrastructure providers that support our operations (such as website hosting providers, communication platforms like WhatsApp Business, and map utilities) strictly under terms of confidentiality.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      <strong>Legal Compliance &amp; Safety:</strong> We may disclose personal information if required by law, subpoena, or government authority, or when we believe disclosure is necessary to protect the rights, property, or safety of Pure Water Solution, our customers, or the public.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* 05. Cookies and Website Analytics */}
            <section className="rounded-2xl border border-border/80 bg-card p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                05. Cookies and Website Analytics
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  Our website may use standard cookies and similar tracking technologies to enhance your browsing experience:
                </p>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      Cookies are small data files placed on your device that help our website recognize your browser and remember certain preferences.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      We may use analytics tools (such as privacy-friendly web analytics) to understand how visitors navigate our website, identify popular pages, and troubleshoot performance bottlenecks.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      You have the option to set your web browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of our website may not function properly.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* 06. Data Security */}
            <section className="rounded-2xl border border-border/80 bg-card p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                06. Data Security
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  We implement strict physical, electronic, administrative, and procedural security measures to safeguard your personal information against unauthorized access, alteration, disclosure, misuse, or destruction. Access to your personal data is restricted strictly to authorized staff and technicians who need to know that information to perform their assigned duties.
                </p>
                <p>
                  However, please note that no method of transmission over the Internet or electronic storage is 100% secure, and while we strive to protect your personal information, we cannot guarantee absolute security.
                </p>
              </div>
            </section>

            {/* 07. Data Retention */}
            <section className="rounded-2xl border border-border/80 bg-card p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                07. Data Retention
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  We retain your personal information only for as long as is necessary to fulfill the purposes for which it was collected, including:
                </p>
                <ul className="space-y-2">
                  {[
                    'Providing ongoing maintenance, filter replacement schedules, and warranty support for your water purifier.',
                    'Maintaining customer service histories for future repair and maintenance requests.',
                    'Satisfying legal, statutory, accounting, tax, or regulatory compliance requirements.',
                    'Resolving disputes and enforcing our agreements.',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="pt-2">
                  When your personal information is no longer required, we securely delete or anonymize it in accordance with applicable data protection standards.
                </p>
              </div>
            </section>

            {/* 08. Your Privacy and Data Rights */}
            <section className="rounded-2xl border border-border/80 bg-card p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                08. Your Privacy and Data Rights
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  Under applicable Indian data protection laws and privacy best practices, you have certain rights concerning your personal information:
                </p>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      <strong>Right to Access:</strong> You may request details of the personal information we hold about you.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      <strong>Right to Rectification:</strong> You may request that we update or correct any inaccurate, incomplete, or outdated information.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      <strong>Right to Erasure:</strong> You may request the deletion of your personal information from our active records, subject to legal or regulatory retention obligations.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      <strong>Right to Inquire:</strong> You have the right to ask questions about how your information is being collected, used, or processed.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      <strong>Right to Withdraw Consent:</strong> Where our processing is based on your explicit consent, you have the right to withdraw that consent at any time.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      <strong>Right to Object / Raise Concerns:</strong> You may raise concerns or register complaints regarding how your personal information is handled.
                    </span>
                  </li>
                </ul>
                <p className="pt-2 text-xs text-muted-foreground sm:text-sm">
                  <em>Note: To protect your privacy, we may verify your identity before fulfilling certain requests.</em>
                </p>
              </div>
            </section>

            {/* 09. Third-Party Services */}
            <section className="rounded-2xl border border-border/80 bg-card p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                09. Third-Party Services
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  Our website and customer operations may integrate or link to third-party tools and services for enhanced convenience and functionality:
                </p>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      <strong>WhatsApp:</strong> We offer direct communication via WhatsApp for easy enquiry submission and booking. Any data shared within WhatsApp is subject to WhatsApp&rsquo;s own terms of service and privacy policy.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      <strong>Google Maps:</strong> We provide Google Maps directions to help customers find our office location. Interaction with Google Maps is governed by Google&rsquo;s Privacy Policy.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>
                      <strong>Hosting &amp; Infrastructure Providers:</strong> Our website is hosted on secure cloud infrastructure platforms (such as Vercel) that manage server logging and technical delivery.
                    </span>
                  </li>
                </ul>
                <p className="pt-2">
                  These third-party platforms manage information under their own respective privacy policies, and Pure Water Solution is not responsible for the privacy practices of external websites or services.
                </p>
              </div>
            </section>

            {/* 10. Contact Information */}
            <section className="rounded-2xl border border-primary/20 bg-primary/5 p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                10. Contact Information
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                If you have questions, concerns, or requests regarding this Privacy Policy or the handling of your personal information, please feel free to reach out to us:
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border/80 bg-background p-4 shadow-2xs">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Company Name</p>
                  <p className="mt-1 font-heading text-base font-bold text-foreground">{site.name}</p>
                  <p className="text-xs text-muted-foreground">RO Repair &amp; Water Purifier Solutions</p>
                </div>

                <div className="rounded-xl border border-border/80 bg-background p-4 shadow-2xs">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone &amp; WhatsApp</p>
                  <div className="mt-1 flex flex-col gap-1">
                    <a href={`tel:${site.phoneTel}`} className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                      <Phone className="size-3.5" aria-hidden="true" />
                      <span>{site.phoneDisplay}</span>
                    </a>
                    <a href="tel:+918806812274" className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary">
                      <Phone className="size-3" aria-hidden="true" />
                      <span>+91 8806812274</span>
                    </a>
                  </div>
                </div>

                <div className="rounded-xl border border-border/80 bg-background p-4 shadow-2xs">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email Addresses</p>
                  <div className="mt-1 flex flex-col gap-1">
                    <a href={`mailto:${site.email}`} className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline break-all">
                      <Mail className="size-3.5" aria-hidden="true" />
                      <span>{site.email}</span>
                    </a>
                    <a href="mailto:gangapurebaswaraj5@gmail.com" className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary break-all">
                      <Mail className="size-3" aria-hidden="true" />
                      <span>gangapurebaswaraj5@gmail.com</span>
                    </a>
                  </div>
                </div>

                <div className="rounded-xl border border-border/80 bg-background p-4 shadow-2xs">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Website</p>
                  <div className="mt-1">
                    <a href={site.url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary hover:underline">
                      {site.url.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-border/80 bg-background p-4 shadow-2xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Registered Address</p>
                <div className="mt-1 flex items-start gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <address className="not-italic text-sm text-foreground">
                      Pure Water Solutions, Sr. No. 176, First Floor, Flat No. 101, Siddhivinayak Apartment, Venu Nagar, Wakad, Pimpri-Chinchwad, Maharashtra &ndash; 411057, India
                    </address>
                    <a
                      href={mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      <span>Get Directions on Google Maps</span>
                      <ChevronRight className="size-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* 11. Changes to This Privacy Policy */}
            <section className="rounded-2xl border border-border/80 bg-card p-6 shadow-xs sm:p-8">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                11. Changes to This Privacy Policy
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  We may update this Privacy Policy from time to time to reflect changes in our services, website functionality, legal requirements, or privacy practices. When we make changes, we will publish the updated Privacy Policy on this page and update the Effective Date shown at the top of the policy.
                </p>
                <p>
                  We encourage you to review this Privacy Policy periodically to stay informed about how we handle personal information. Your continued use of our website or services after any modifications signifies your acceptance of the updated policy.
                </p>
              </div>
            </section>

            {/* Bottom Actions */}
            <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-secondary/50 p-6 text-center sm:flex-row sm:text-left">
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground">Need RO Water Purifier Service?</h3>
                <p className="text-sm text-muted-foreground">Our experienced technicians are ready to assist you in Wakad and across Pune.</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground shadow-2xs transition-colors hover:bg-secondary hover:text-primary"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  <span>Return to Home</span>
                </Link>
                <a
                  href={bookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 hover:shadow-lg"
                >
                  <WhatsAppIcon className="size-4" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
      <FloatingCall />
      <FloatingWhatsApp />
    </>
  )
}
