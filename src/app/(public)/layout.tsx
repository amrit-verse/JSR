import * as React from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingWhatsAppButton } from "@/components/shared/whatsapp-button";
import { StorefrontProvider } from "@/components/shared/storefront-provider";
import { CompareTray } from "@/components/bikes/compare-tray";
import { getPublicSettings } from "@/actions/settings-actions";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}): Promise<React.JSX.Element> {
  const settings = await getPublicSettings();

  return (
    <StorefrontProvider>
      <div className="flex min-h-dvh flex-col bg-background text-foreground antialiased selection:bg-saffron-500/20 selection:text-saffron-600 dark:selection:text-saffron-400">
        {/* Skip to main content — accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-saffron-500 focus:text-white focus:font-bold focus:text-sm focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Header settings={settings} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer settings={settings} />
        <CompareTray />
        <FloatingWhatsAppButton
          phone={settings.whatsapp}
          businessName={settings.businessName}
        />
      </div>
    </StorefrontProvider>
  );
}
