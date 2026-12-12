"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

function ThemedToaster(): React.JSX.Element {
  const { resolvedTheme } = useTheme();
  const toasterTheme = resolvedTheme === "dark" ? "dark" : "light";

  return (
    <Toaster
      position="top-right"
      richColors
      closeButton
      theme={toasterTheme}
    />
  );
}

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps): React.JSX.Element {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <TooltipProvider delay={300}>
            {children}
            <ThemedToaster />
          </TooltipProvider>
        </MotionConfig>
      </LazyMotion>
    </NextThemesProvider>
  );
}
