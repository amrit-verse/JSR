import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buttonVariants } from "@/components/ui/button";
import { LocalizedText } from "@/components/shared/localized-text";
import { getPublicSettings } from "@/actions/settings-actions";
import {
  createPageMetadata,
  getBreadcrumbJsonLd,
  getFaqJsonLd,
  serializeJsonLd,
} from "@/lib/metadata";
import { DEFAULT_SETTINGS } from "@/lib/constants";
import {
  cn,
  formatPhoneDisplay,
  getDealershipPhones,
  getPhoneUrl,
} from "@/lib/utils";
import {
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  MapPin,
  ArrowRight,
  Award,
  FileCheck,
  HelpCircle,
} from "lucide-react";

const DEALERSHIP_FAQS = [
  {
    question: "How is every second-hand bike inspected before sale?",
    answer:
      "Our showroom mechanic inspects engine sound, compression, brakes, tyres, battery, chain sprocket, and electrical wiring before listing any motorcycle or scooter.",
  },
  {
    question: "Do you help with RC name transfer and documents?",
    answer:
      "Yes. We verify the original Registration Certificate (RC), insurance status, and road tax clearance, and guide buyers through complete RC paper transfer.",
  },
  {
    question: "Can I take a test ride before buying a bike?",
    answer:
      "Yes! Visit Jai Shree Ram Bike Point at No-04, Imamganj Naka, Sipahpur, Muzaffarpur (Mon–Sat, 9 AM–7 PM) to inspect and test ride any available bike.",
  },
  {
    question: "Is loan or EMI guidance available on used bikes?",
    answer:
      "Yes. You can check estimated monthly installments directly using our on-site EMI calculator or call/WhatsApp (+91 79799 96299 / +91 62037 77760) for available finance options.",
  },
];

export const revalidate = 300;

export const metadata: Metadata = createPageMetadata({
  title: "About Us — Sipahpur, Muzaffarpur",
  description:
    "Learn about Jai Shree Ram Bike Point at Imamganj Naka, Sipahpur, Muzaffarpur. Verified second-hand bikes, mechanic inspection, and hassle-free paper transfer.",
  path: "/about",
});

export default async function AboutPage(): Promise<React.JSX.Element> {
  const settings = await getPublicSettings();
  const phones = getDealershipPhones(settings.phone);
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);
  const faqJsonLd = getFaqJsonLd(DEALERSHIP_FAQS);

  return (
    <div className="app-container py-8 sm:py-12 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      <div className="max-w-5xl mx-auto space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400 font-mono">
            <LocalizedText k="about.tag" />
          </span>
          <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-foreground">
            <LocalizedText k="about.headingPrefix" /> {settings.businessName}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Located at {settings.address}, {settings.businessName} provides buyers
            and sellers with verified, mechanic-checked pre-owned motorcycles and
            scooters with complete registration transfer assistance.
          </p>
        </div>

        {/* Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-card border border-border shadow-card space-y-3">
            <ShieldCheck className="h-8 w-8 text-saffron-500" />
            <h2 className="text-lg font-heading font-bold text-foreground">
              <LocalizedText k="home.trust2Title" />
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <LocalizedText k="home.trust2Desc" />
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border shadow-card space-y-3">
            <FileCheck className="h-8 w-8 text-emerald-500" />
            <h2 className="text-lg font-heading font-bold text-foreground">
              <LocalizedText k="home.trust1Title" />
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <LocalizedText k="home.trust1Desc" />
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border shadow-card space-y-3">
            <Award className="h-8 w-8 text-gold-500" />
            <h2 className="text-lg font-heading font-bold text-foreground">
              <LocalizedText k="home.trust3Title" />
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <LocalizedText k="home.trust3Desc" />
            </p>
          </div>
        </div>

        {/* Dealership Details Section */}
        <div className="p-6 sm:p-10 rounded-3xl bg-muted/40 border border-border space-y-6">
          <h2 className="text-2xl font-heading font-bold text-foreground">
            <LocalizedText k="about.whyTitle" />
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm font-medium text-foreground">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              <LocalizedText k="about.point1" />
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              <LocalizedText k="about.point2" />
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              <LocalizedText k="about.point3" />
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              <LocalizedText k="about.point4" />
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-3 items-center border-t border-border/60">
            <Link
              href="/bikes"
              className={cn(
                buttonVariants(),
                "bg-saffron-500 hover:bg-saffron-600 text-white font-bold gap-2 h-10 px-4"
              )}
            >
              <LocalizedText k="about.viewBikes" />
              <ArrowRight className="h-4 w-4" />
            </Link>
            {phones.map((num) => (
              <a
                key={num}
                href={getPhoneUrl(num)}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "gap-2 h-10 px-4"
                )}
              >
                <PhoneCall className="h-4 w-4 text-saffron-500 shrink-0" />
                <span>
                  <LocalizedText k="nav.callNow" /> ({formatPhoneDisplay(num)})
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Common Customer Questions (SEO FAQ) */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-heading font-bold text-foreground flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-saffron-500 shrink-0" />
            <span>Common Questions (FAQ)</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DEALERSHIP_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="p-5 rounded-2xl bg-card border border-border shadow-card space-y-1.5"
              >
                <h3 className="font-heading font-bold text-sm text-foreground">
                  {faq.question}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Location Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-card border border-border shadow-card">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-saffron-500 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-heading font-bold text-sm text-foreground">
                <LocalizedText k="footer.visitShowroom" />
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {settings.address} ({settings.openingHours})
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                Located in: {DEFAULT_SETTINGS.locatedIn}
              </p>
            </div>
          </div>
          <a
            href={DEFAULT_SETTINGS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "whitespace-nowrap font-bold h-9 px-3.5"
            )}
          >
            <LocalizedText k="about.getDirections" />
          </a>
        </div>
      </div>
    </div>
  );
}
