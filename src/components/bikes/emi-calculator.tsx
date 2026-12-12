"use client";

import * as React from "react";
import {
  Calculator,
  ChevronDown,
  ChevronUp,
  Info,
  MessageCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocale } from "@/hooks/use-locale";
import { cn, formatPrice, calculateEMI, getWhatsAppUrl } from "@/lib/utils";
import { EMI_DEFAULTS, DEFAULT_SETTINGS } from "@/lib/constants";

interface EmiCalculatorProps {
  bikePrice: number;
  bikeModel?: string;
  whatsappNumber?: string;
}

const DOWN_PAYMENT_PRESETS = [10, 20, 30, 50] as const;

export function EmiCalculator({
  bikePrice,
  bikeModel = "this bike",
  whatsappNumber = DEFAULT_SETTINGS.whatsapp,
}: EmiCalculatorProps): React.JSX.Element {
  const { t } = useLocale();
  const defaultDownPayment = Math.round(
    bikePrice * (EMI_DEFAULTS.DEFAULT_DOWN_PAYMENT_PERCENT / 100)
  );
  const [downPayment, setDownPayment] =
    React.useState<number>(defaultDownPayment);
  const [tenureMonths, setTenureMonths] = React.useState<number>(
    EMI_DEFAULTS.DEFAULT_TENURE_MONTHS
  );
  const [annualInterestRate, setAnnualInterestRate] = React.useState<number>(
    EMI_DEFAULTS.DEFAULT_INTEREST_RATE
  );
  const [showAdvanced, setShowAdvanced] = React.useState<boolean>(false);

  const principal = Math.max(0, bikePrice - downPayment);
  const monthlyEmi = React.useMemo(
    () => calculateEMI(principal, annualInterestRate, tenureMonths),
    [principal, annualInterestRate, tenureMonths]
  );

  const totalAmountPayable = monthlyEmi * tenureMonths;
  const totalInterestPayable = Math.max(0, totalAmountPayable - principal);

  const handleDownPaymentChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const val = parseInt(e.target.value, 10);
    if (isNaN(val)) {
      setDownPayment(0);
    } else {
      setDownPayment(Math.min(bikePrice, Math.max(0, val)));
    }
  };

  const emiWhatsappUrl = getWhatsAppUrl(
    whatsappNumber,
    `Hello Jai Shree Ram Bike Point,\n\nI checked EMI for ${bikeModel} (${formatPrice(bikePrice)}):\n• Down Payment: ${formatPrice(downPayment)}\n• Loan Time: ${tenureMonths} Months\n• Approx Monthly EMI: ${formatPrice(monthlyEmi)}\n\nPlease share available finance/loan options.`
  );

  return (
    <Card className="rounded-2xl border-border bg-card shadow-card overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-border bg-muted/30 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-saffron-500/10 text-saffron-600 dark:text-saffron-400 flex items-center justify-center shrink-0">
            <Calculator className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-base text-foreground">
              Instant EMI Calculator
            </h3>
            <p className="text-xs text-muted-foreground">{t("emi.subtitle")}</p>
          </div>
        </div>
      </div>

      <CardContent className="p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column: Down Payment & Tenure */}
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <label htmlFor="down-payment-input" className="text-foreground">
                  {t("emi.downPayment")}
                </label>
                <span className="text-saffron-600 dark:text-saffron-400 font-bold shrink-0">
                  {formatPrice(downPayment)}
                </span>
              </div>
              <Input
                id="down-payment-input"
                type="number"
                min={0}
                max={bikePrice}
                step={1000}
                value={downPayment}
                onChange={handleDownPaymentChange}
                className="h-10 text-sm font-bold"
              />
              <input
                type="range"
                aria-label="Down payment slider"
                min={0}
                max={bikePrice}
                step={1000}
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-saffron-500"
              />
              {/* Quick 1-Tap Down Payment Presets */}
              <div className="grid grid-cols-4 gap-1.5 pt-1">
                {DOWN_PAYMENT_PRESETS.map((pct) => {
                  const presetVal = Math.round((bikePrice * pct) / 100);
                  const isActive = Math.abs(downPayment - presetVal) < 500;
                  return (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setDownPayment(presetVal)}
                      className={`py-1 rounded-md text-[11px] font-bold border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-saffron-500/15 border-saffron-500 text-saffron-600 dark:text-saffron-400"
                          : "bg-muted/40 border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {pct}%
                    </button>
                  );
                })}
              </div>
              <div className="flex justify-between text-[11px] text-muted-foreground">
                <span>Min: ₹0</span>
                <span>Max: {formatPrice(bikePrice)}</span>
              </div>
            </div>

            {/* Loan Tenure Quick Selector */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-foreground">
                {t("emi.tenure")}
              </span>
              <div className="grid grid-cols-2 xs:grid-cols-4 gap-2">
                {[12, 24, 36, 48].map((m) => (
                  <Button
                    key={m}
                    type="button"
                    variant={tenureMonths === m ? "default" : "outline"}
                    onClick={() => setTenureMonths(m)}
                    className={`h-9 text-xs font-bold rounded-lg cursor-pointer px-2 ${
                      tenureMonths === m
                        ? "bg-saffron-500 hover:bg-saffron-600 text-white"
                        : "border-border text-foreground hover:bg-muted"
                    }`}
                  >
                    {m} Mo
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Theme-Adaptive EMI Result Highlight Card */}
          <div className="rounded-2xl p-5 bg-gradient-to-br from-saffron-50 via-warm-50 to-amber-50/75 dark:from-charcoal-950 dark:via-charcoal-900 dark:to-saffron-950/30 text-foreground dark:text-white border border-saffron-200/90 dark:border-charcoal-700/80 dark:ring-1 dark:ring-white/10 flex flex-col justify-between space-y-4 shadow-sm dark:shadow-lg">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-saffron-700 dark:text-saffron-400">
                {t("emi.monthlyLabel")}
              </span>
              <p className="text-3xl sm:text-4xl font-heading font-extrabold text-foreground dark:text-white mt-1">
                {formatPrice(monthlyEmi)}
                <span className="text-xs font-normal text-muted-foreground dark:text-charcoal-400">
                  {" "}
                  / month
                </span>
              </p>
            </div>

            <div className="space-y-2 text-xs border-t border-saffron-200/70 dark:border-charcoal-800 pt-3 text-muted-foreground dark:text-charcoal-300">
              <div className="flex justify-between">
                <span>Loan Amount:</span>
                <span className="font-bold text-foreground dark:text-white">
                  {formatPrice(principal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Loan Time:</span>
                <span className="font-bold text-foreground dark:text-white">
                  {tenureMonths} Months
                </span>
              </div>
              <div className="flex justify-between">
                <span>Interest Rate (p.a.):</span>
                <span className="font-bold text-saffron-700 dark:text-saffron-400">
                  {annualInterestRate}%
                </span>
              </div>
            </div>

            <a
              href={emiWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "sm" }),
                "w-full h-9 bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1.5 rounded-xl text-xs shadow-xs"
              )}
            >
              <MessageCircle className="h-3.5 w-3.5 fill-current shrink-0" />
              <span className="truncate">{t("emi.askWhatsapp")}</span>
            </a>
          </div>
        </div>

        {/* Deferred Advanced Options Toggle */}
        <div className="border-t border-border pt-3">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-1.5 text-xs font-semibold text-saffron-600 hover:text-saffron-700 dark:text-saffron-400 transition-colors cursor-pointer"
          >
            <span>
              {showAdvanced
                ? "Hide Interest Rate Settings"
                : "Change Interest Rate & Total Cost"}
            </span>
            {showAdvanced ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>

          {showAdvanced && (
            <div className="mt-4 p-4 rounded-xl bg-muted/40 border border-border space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <label htmlFor="interest-rate-slider">
                    Annual Interest Rate (%)
                  </label>
                  <span className="text-saffron-600 dark:text-saffron-400 font-bold">
                    {annualInterestRate}%
                  </span>
                </div>
                <input
                  id="interest-rate-slider"
                  type="range"
                  min={EMI_DEFAULTS.MIN_INTEREST_RATE}
                  max={EMI_DEFAULTS.MAX_INTEREST_RATE}
                  step={0.5}
                  value={annualInterestRate}
                  onChange={(e) =>
                    setAnnualInterestRate(Number(e.target.value))
                  }
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-saffron-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs pt-2 border-t border-border">
                <div>
                  <span className="text-muted-foreground">Total Interest:</span>
                  <p className="font-bold text-foreground mt-0.5">
                    {formatPrice(totalInterestPayable)}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Total Payable:</span>
                  <p className="font-bold text-foreground mt-0.5">
                    {formatPrice(totalAmountPayable)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-start gap-2 text-[11px] text-muted-foreground bg-muted/30 p-3 rounded-lg border border-border/50">
          <Info className="h-3.5 w-3.5 text-saffron-500 shrink-0 mt-0.5" />
          <span>
            * EMI figures are rough estimates. Final loan approval depends on
            bank/finance partner terms at Jai Shree Ram Bike Point.
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
