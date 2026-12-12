"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PublicErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function PublicError({
  error,
  reset,
}: PublicErrorProps): React.JSX.Element {
  React.useEffect(() => {
    console.error("Storefront error logged:", error);
  }, [error]);

  return (
    <div className="min-h-[60dvh] flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md space-y-5">
        <div className="h-16 w-16 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto">
          <AlertTriangle className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-heading font-extrabold text-foreground">
            Unable to Load Page
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Something went wrong while loading this storefront page. Please try
            again or return home.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            onClick={() => reset()}
            className="bg-saffron-500 hover:bg-saffron-600 text-white font-bold gap-2 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </Button>
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "font-bold gap-2"
            )}
          >
            <Home className="h-4 w-4" />
            <span>Go Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
