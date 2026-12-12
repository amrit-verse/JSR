import * as React from "react";
import { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getPublicBikeBySlug } from "@/actions/bike-actions";
import { getPublicSettings } from "@/actions/settings-actions";
import { BikeGallery } from "@/components/bikes/bike-gallery";
import { BikeCard } from "@/components/bikes/bike-card";
import { BikeDetailActions } from "@/components/bikes/bike-detail-actions";
import { TestRideModal } from "@/components/bikes/test-ride-modal";
import { RecentlyViewed } from "@/components/bikes/recently-viewed";
import { LocalizedText } from "@/components/shared/localized-text";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  cn,
  formatPrice,
  formatOdometer,
  formatEngineCC,
  formatPhoneDisplay,
  getDealershipPhones,
  getWhatsAppUrl,
  getPhoneUrl,
} from "@/lib/utils";
import {
  CONDITION_LABELS,
  OWNER_NUMBER_LABELS,
  FUEL_TYPE_LABELS,
  TRANSMISSION_LABELS,
  getWhatsAppMessage,
} from "@/lib/constants";
import {
  getBikeMetadata,
  getBikeJsonLd,
  getBreadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/metadata";
import {
  ChevronRight,
  MessageCircle,
  PhoneCall,
  MapPin,
  CheckCircle,
  XCircle,
  FileCheck,
  ShieldCheck,
  Award,
  Calendar,
  Gauge,
  Sparkles,
} from "lucide-react";

export const revalidate = 180;

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  try {
    const bikes = await db.bike.findMany({
      where: { isSold: false },
      select: { slug: true },
      orderBy: { createdAt: "desc" },
      take: 24,
    });
    return bikes;
  } catch {
    return [];
  }
}

const EmiCalculator = dynamic(
  () =>
    import("@/components/bikes/emi-calculator").then((mod) => mod.EmiCalculator),
  {
    loading: () => <Skeleton className="h-96 w-full rounded-2xl" />,
  }
);

interface BikeDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BikeDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { bike } = await getPublicBikeBySlug(slug);

  if (!bike) {
    return {
      title: "Bike Not Found",
      robots: { index: false, follow: false },
    };
  }

  return getBikeMetadata(bike);
}

export default async function BikeDetailPage({
  params,
}: BikeDetailPageProps): Promise<React.JSX.Element> {
  const { slug } = await params;
  const [{ bike, similarBikes }, settings] = await Promise.all([
    getPublicBikeBySlug(slug),
    getPublicSettings(),
  ]);

  if (!bike) {
    notFound();
  }

  const title = `${bike.year} ${bike.brand} ${bike.model}`;
  const whatsappMsg = getWhatsAppMessage(title, formatPrice(bike.price));
  const whatsappUrl = getWhatsAppUrl(settings.whatsapp, whatsappMsg);

  const bikeJsonLd = getBikeJsonLd(bike);
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Inventory", path: "/bikes" },
    { name: title, path: `/bikes/${bike.slug}` },
  ]);

  return (
    <div className="app-container py-6 sm:py-10 pb-24 md:pb-10 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(bikeJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-muted-foreground overflow-x-auto scrollbar-none whitespace-nowrap"
      >
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        <Link href="/bikes" className="hover:text-foreground transition-colors">
          Inventory
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        <span className="font-semibold text-foreground truncate">{title}</span>
      </nav>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Gallery (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <BikeGallery images={bike.images} title={title} />
        </div>

        {/* Right Column: Key Summary & CTAs (5 Cols) */}
        <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-20">
          <div className="space-y-4 p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-card">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2">
              {bike.isSold ? (
                <Badge variant="destructive" className="font-bold text-xs">
                  SOLD OUT
                </Badge>
              ) : (
                <Badge className="bg-emerald-600 text-white font-bold text-xs gap-1 border-none">
                  <CheckCircle className="h-3 w-3" />
                  READY TO BUY
                </Badge>
              )}
              {bike.isFeatured && (
                <Badge className="bg-gold-500 text-charcoal-950 font-bold text-xs border-none">
                  TOP PICK
                </Badge>
              )}
            </div>

            {/* Title & Location */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-foreground tracking-tight">
                {title}
              </h1>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-saffron-500 shrink-0" />
                <span>{settings.businessName} • Sipahpur, Muzaffarpur</span>
              </p>
            </div>

            {/* Highlighted Price */}
            <div className="py-2.5 border-y border-border flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider">
                  <LocalizedText k="detail.priceLabel" />
                </span>
                <p className="text-3xl sm:text-4xl font-heading font-extrabold text-saffron-600 dark:text-saffron-400">
                  {formatPrice(bike.price)}
                </p>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-muted text-foreground">
                Colour: {bike.colour}
              </span>
            </div>

            {/* Quick Spec Highlights */}
            <div className="space-y-2.5 pt-1">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Key Specifications
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-muted/50 border border-border">
                  <Gauge className="h-5 w-5 text-saffron-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-muted-foreground font-semibold">
                      <LocalizedText k="detail.odometer" />
                    </p>
                    <p className="text-xs font-bold text-foreground truncate">
                      {formatOdometer(bike.odometer)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-muted/50 border border-border">
                  <Calendar className="h-5 w-5 text-saffron-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-muted-foreground font-semibold">
                      <LocalizedText k="detail.engine" />
                    </p>
                    <p className="text-xs font-bold text-foreground truncate">
                      {formatEngineCC(bike.engineCC)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-muted/50 border border-border">
                  <Award className="h-5 w-5 text-saffron-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-muted-foreground font-semibold">
                      <LocalizedText k="detail.condition" />
                    </p>
                    <p className="text-xs font-bold text-foreground truncate">
                      {CONDITION_LABELS[bike.condition] || bike.condition}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-muted/50 border border-border">
                  <Sparkles className="h-5 w-5 text-saffron-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-muted-foreground font-semibold">
                      <LocalizedText k="detail.owner" />
                    </p>
                    <p className="text-xs font-bold text-foreground truncate">
                      {OWNER_NUMBER_LABELS[bike.ownerNumber] || bike.ownerNumber}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Primary Enquiry CTAs */}
            {!bike.isSold && (
              <div className="space-y-2.5 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants(),
                    "w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base rounded-xl gap-2 shadow-lg shadow-emerald-600/20"
                  )}
                >
                  <MessageCircle className="h-5 w-5 fill-current shrink-0" />
                  <LocalizedText k="card.whatsapp" />
                </a>

                <TestRideModal
                  bikeTitle={title}
                  price={bike.price}
                  whatsappNumber={settings.whatsapp}
                  businessName={settings.businessName}
                />

                <div className="space-y-1.5 pt-1">
                  <p className="text-[11px] font-semibold text-muted-foreground text-center">
                    <LocalizedText k="detail.checkPhone" />
                  </p>
                  <div className="grid grid-cols-1 xs:grid-cols-2 gap-2">
                    {getDealershipPhones(settings.phone).map((num) => (
                      <a
                        key={num}
                        href={getPhoneUrl(num)}
                        className={cn(
                          buttonVariants({ variant: "outline" }),
                          "w-full h-11 border-border font-semibold rounded-xl gap-1.5 text-xs sm:text-sm"
                        )}
                      >
                        <PhoneCall className="h-4 w-4 text-saffron-500 shrink-0" />
                        <span className="truncate">{formatPhoneDisplay(num)}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Save / Compare / Share + Sticky Mobile Bottom Bar */}
            <BikeDetailActions
              bikeId={bike.id}
              bikeTitle={title}
              price={bike.price}
              isSold={bike.isSold}
              whatsappUrl={whatsappUrl}
              phone={getDealershipPhones(settings.phone)[0]}
            />
          </div>

          {/* Verified Document Availability Status */}
          <div className="p-5 rounded-2xl bg-card border border-border space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <FileCheck className="h-4 w-4 text-saffron-500" />
              <LocalizedText k="detail.docsTitle" />
            </h2>
            <div className="grid grid-cols-1 xs:grid-cols-3 gap-2 text-xs">
              <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-muted/40">
                {bike.rcAvailable ? (
                  <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                )}
                <span className="font-semibold">
                  <LocalizedText k="detail.rcBook" />
                </span>
              </div>
              <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-muted/40">
                {bike.insuranceAvailable ? (
                  <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                )}
                <span className="font-semibold">
                  <LocalizedText k="detail.insurance" />
                </span>
              </div>
              <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-muted/40">
                {bike.taxPaid ? (
                  <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                )}
                <span className="font-semibold">
                  <LocalizedText k="detail.taxPaid" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications & Features Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-card space-y-4">
            <h2 className="text-lg font-heading font-bold text-foreground border-b border-border pb-3">
              <LocalizedText k="detail.fullSpecsTitle" />
            </h2>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <div className="flex justify-between py-2 border-b border-border/50">
                <dt className="text-muted-foreground">Brand</dt>
                <dd className="font-bold text-foreground">{bike.brand}</dd>
              </div>
              <div className="flex justify-between py-2 border-b border-border/50">
                <dt className="text-muted-foreground">Model</dt>
                <dd className="font-bold text-foreground">{bike.model}</dd>
              </div>
              <div className="flex justify-between py-2 border-b border-border/50">
                <dt className="text-muted-foreground">Model Year</dt>
                <dd className="font-bold text-foreground">{bike.year}</dd>
              </div>
              <div className="flex justify-between py-2 border-b border-border/50">
                <dt className="text-muted-foreground">Engine Power</dt>
                <dd className="font-bold text-foreground">
                  {formatEngineCC(bike.engineCC)}
                </dd>
              </div>
              <div className="flex justify-between py-2 border-b border-border/50">
                <dt className="text-muted-foreground">Km Driven</dt>
                <dd className="font-bold text-foreground">
                  {formatOdometer(bike.odometer)}
                </dd>
              </div>
              <div className="flex justify-between py-2 border-b border-border/50">
                <dt className="text-muted-foreground">Fuel</dt>
                <dd className="font-bold text-foreground">
                  {FUEL_TYPE_LABELS[bike.fuelType] || bike.fuelType}
                </dd>
              </div>
              <div className="flex justify-between py-2 border-b border-border/50">
                <dt className="text-muted-foreground">Gear / Type</dt>
                <dd className="font-bold text-foreground">
                  {TRANSMISSION_LABELS[bike.transmission] || bike.transmission}
                </dd>
              </div>
              <div className="flex justify-between py-2 border-b border-border/50">
                <dt className="text-muted-foreground">Number Plate</dt>
                <dd className="font-mono font-bold text-foreground">
                  {bike.registrationNumber || "Shown at Showroom"}
                </dd>
              </div>
            </dl>

            {bike.description && (
              <div className="pt-4 border-t border-border space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Condition &amp; Showroom Notes
                </h3>
                <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">
                  {bike.description}
                </p>
              </div>
            )}

            {bike.features.length > 0 && (
              <div className="pt-4 border-t border-border space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Key Features
                </h3>
                <div className="flex flex-wrap gap-2">
                  {bike.features.map((f, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-saffron-500/10 text-saffron-600 dark:text-saffron-400 border border-saffron-500/20"
                    >
                      <ShieldCheck className="h-3 w-3" />
                      <span>{f}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Code-Split EMI Calculator */}
        <div className="lg:col-span-5">
          <EmiCalculator
            bikePrice={bike.price}
            bikeModel={title}
            whatsappNumber={settings.whatsapp}
          />
        </div>
      </div>

      {/* Similar Bikes Recommendation */}
      {similarBikes.length > 0 && (
        <section className="space-y-6 border-t border-border pt-10">
          <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400">
                Similar Options
              </span>
              <h2 className="text-2xl font-heading font-bold text-foreground mt-0.5">
                <LocalizedText k="detail.similarTitle" />
              </h2>
            </div>
            <Link
              href="/bikes"
              className="text-sm font-semibold text-saffron-600 hover:text-saffron-700 dark:text-saffron-400"
            >
              View All Bikes
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {similarBikes.map((sb) => (
              <BikeCard
                key={sb.id}
                bike={sb}
                whatsappNumber={settings.whatsapp}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Bikes */}
      <RecentlyViewed
        currentBikeId={bike.id}
        whatsappNumber={settings.whatsapp}
      />
    </div>
  );
}
