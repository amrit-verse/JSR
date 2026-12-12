"use client";

import * as React from "react";
import { Calculator, Info, MessageCircle, Landmark } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocale } from "@/hooks/use-locale";
import {
  cn,
  formatPrice,
  calculateLoanBreakdown,
  getWhatsAppUrl,
} from "@/lib/utils";
import { EMI_DEFAULTS, DEFAULT_SETTINGS } from "@/lib/constants";

interface EmiCalculatorProps {
  bikePrice: number;
  bikeModel?: string;
  whatsappNumber?: string;
}

const DOWN_PAYMENT_PRESETS = [10, 20, 30, 50] as const;
const RATE_PRESETS = [9, 12, 15, 18, 22, 26] as const;
const TENURE_PRESETS = [12, 24, 36, 48, 60] as const;

export function EmiCalculator({
  bikePrice,
  bikeModel = "this bike",
  whatsappNumber = DEFAULT_SETTINGS.whatsapp,
}: EmiCalculatorProps): React.JSX.Element {
  const { t } = useLocale();
  const defaultDownPayment = Math.round(
    (bikePrice * EMI_DEFAULTS.DEFAULT_DOWN_PAYMENT_PERCENT) / 100
  );

  const [downPayment, setDownPayment] =
    React.useState<number>(defaultDownPayment);
  const [tenureMonths, setTenureMonths] = React.useState<number>(
    EMI_DEFAULTS.DEFAULT_TENURE_MONTHS
  );
  const [annualInterestRate, setAnnualInterestRate] = React.useState<number>(
    EMI_DEFAULTS.DEFAULT_INTEREST_RATE
  );

  const principal = Math.max(0, bikePrice - downPayment);
  const maxLtvLoan = Math.round(
    (bikePrice * EMI_DEFAULTS.MAX_LTV_PERCENT) / 100
  );

  const breakdown = React.useMemo(
    () =>
      calculateLoanBreakdown(principal, annualInterestRate, tenureMonths),
    [principal, annualInterestRate, tenureMonths]
  );

  const principalShare =
    breakdown.totalAmount > 0
      ? Math.round((principal / breakdown.totalAmount) * 100)
      : 100;
  const interestShare = Math.max(0, 100 - principalShare);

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

  const handleLoanAmountChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const val = parseInt(e.target.value, 10);
    if (isNaN(val)) {
      setDownPayment(bikePrice);
    } else {
      const clampedLoan = Math.min(bikePrice, Math.max(0, val));
      setDownPayment(bikePrice - clampedLoan);
    }
  };

  const handleRateInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const parsed = parseFloat(e.target.value);
    if (isNaN(parsed)) {
      return;
    }
    const clamped = Math.min(
      EMI_DEFAULTS.MAX_INTEREST_RATE,
      Math.max(EMI_DEFAULTS.MIN_INTEREST_RATE, parsed)
    );
    setAnnualInterestRate(clamped);
  };

  const handleTenureInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const parsed = parseInt(e.target.value, 10);
    if (isNaN(parsed)) {
      return;
    }
    const clamped = Math.min(
      EMI_DEFAULTS.MAX_TENURE_MONTHS,
      Math.max(EMI_DEFAULTS.MIN_TENURE_MONTHS, parsed)
    );
    setTenureMonths(clamped);
  };

  const isAboveStandardLtv = principal > maxLtvLoan;
  const isBelowMinLoan =
    principal > 0 && principal < EMI_DEFAULTS.MIN_LOAN_AMOUNT;

  const emiWhatsappUrl = getWhatsAppUrl(
    whatsappNumber,
    `Hello Jai Shree Ram Bike Point,\n\nI checked EMI for ${bikeModel} (${formatPrice(bikePrice)}):\n• Down Payment: ${formatPrice(downPayment)}\n• Loan Amount: ${formatPrice(principal)}\n• Interest Rate: ${annualInterestRate}% p.a.\n• Loan Tenure: ${tenureMonths} Months\n• Approx Monthly EMI: ${formatPrice(breakdown.emi)}\n• Total Payable: ${formatPrice(breakdown.totalAmount)}\n\nPlease help check IDFC / finance partner approval.`
  );

  return (
    <Card className="rounded-2xl border-border bg-card shadow-card overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-border bg-muted/30 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="h-9 w-9 rounded-xl bg-saffron-500/10 text-saffron-600 dark:text-saffron-400 flex items-center justify-center shrink-0">
            <Calculator className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h3 className="font-heading font-bold text-base text-foreground truncate">
              Instant EMI Calculator
            </h3>
            <p className="text-xs text-muted-foreground truncate">
              {t("emi.subtitle")}
            </p>
          </div>
        </div>
        <span className="hidden xs:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-saffron-500/10 border border-saffron-500/20 text-[10px] font-bold text-saffron-700 dark:text-saffron-400 shrink-0">
          <Landmark className="h-3 w-3" />
          Up to {EMI_DEFAULTS.MAX_LTV_PERCENT}% Loan
        </span>
      </div>

      <CardContent className="p-4 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column: Down Payment / Loan Amount, Interest Rate (9%-26%), Tenure (9-60m) */}
          <div className="space-y-4">
            {/* Down Payment & Synced Loan Amount */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <label htmlFor="down-payment-input" className="text-foreground">
                  {t("emi.downPayment")}
                </label>
                <span className="text-saffron-600 dark:text-saffron-400 font-bold shrink-0">
                  {formatPrice(downPayment)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="block text-[10px] font-semibold text-muted-foreground mb-1">
                    Down Payment (₹)
                  </span>
                  <Input
                    id="down-payment-input"
                    type="number"
                    min={0}
                    max={bikePrice}
                    step={1000}
                    value={downPayment}
                    onChange={handleDownPaymentChange}
                    className="h-9 text-xs sm:text-sm font-bold"
                  />
                </div>
                <div>
                  <label
                    htmlFor="loan-amount-input"
                    className="block text-[10px] font-semibold text-muted-foreground mb-1"
                  >
                    Loan Amount (₹)
                  </label>
                  <Input
                    id="loan-amount-input"
                    type="number"
                    min={0}
                    max={bikePrice}
                    step={1000}
                    value={principal}
                    onChange={handleLoanAmountChange}
                    className="h-9 text-xs sm:text-sm font-bold"
                  />
                </div>
              </div>

              <input
                type="range"
                aria-label="Down payment slider"
                min={0}
                max={bikePrice}
                step={500}
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-saffron-500"
              />

              <div className="grid grid-cols-4 gap-1.5">
                {DOWN_PAYMENT_PRESETS.map((pct) => {
                  const presetVal = Math.round((bikePrice * pct) / 100);
                  const isActive = Math.abs(downPayment - presetVal) < 400;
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
                      {pct}% DP
                    </button>
                  );
                })}
              </div>

              {(isAboveStandardLtv || isBelowMinLoan) && (
                <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium">
                  {isAboveStandardLtv
                    ? `Note: Standard IDFC LTV covers up to 90% (${formatPrice(maxLtvLoan)} loan).`
                    : `Note: Minimum loan slab is ${formatPrice(EMI_DEFAULTS.MIN_LOAN_AMOUNT)}.`}
                </p>
              )}
            </div>

            {/* Interest Rate (9% to 26% p.a. per IDFC FIRST Bank) */}
            <div className="space-y-2 border-t border-border/60 pt-3.5">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <label htmlFor="interest-rate-input" className="text-foreground">
                  Interest Rate (% p.a.)
                </label>
                <div className="flex items-center gap-1.5">
                  <Input
                    id="interest-rate-input"
                    type="number"
                    min={EMI_DEFAULTS.MIN_INTEREST_RATE}
                    max={EMI_DEFAULTS.MAX_INTEREST_RATE}
                    step={0.25}
                    value={annualInterestRate}
                    onChange={handleRateInputChange}
                    className="h-7 w-20 text-xs font-bold text-right px-2"
                  />
                  <span className="text-xs font-bold text-saffron-600 dark:text-saffron-400">
                    %
                  </span>
                </div>
              </div>

              <input
                id="interest-rate-slider"
                type="range"
                aria-label="Annual interest rate slider"
                min={EMI_DEFAULTS.MIN_INTEREST_RATE}
                max={EMI_DEFAULTS.MAX_INTEREST_RATE}
                step={0.25}
                value={annualInterestRate}
                onChange={(e) => setAnnualInterestRate(Number(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-saffron-500"
              />

              <div className="grid grid-cols-6 gap-1">
                {RATE_PRESETS.map((rate) => {
                  const isActive = Math.abs(annualInterestRate - rate) < 0.01;
                  return (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setAnnualInterestRate(rate)}
                      className={`py-1 rounded-md text-[10px] font-bold border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-saffron-500/15 border-saffron-500 text-saffron-600 dark:text-saffron-400"
                          : "bg-muted/40 border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {rate}%
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tenure (9 to 60 Months per IDFC FIRST Bank) */}
            <div className="space-y-2 border-t border-border/60 pt-3.5">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <label htmlFor="tenure-months-input" className="text-foreground">
                  {t("emi.tenure")}
                </label>
                <div className="flex items-center gap-1.5">
                  <Input
                    id="tenure-months-input"
                    type="number"
                    min={EMI_DEFAULTS.MIN_TENURE_MONTHS}
                    max={EMI_DEFAULTS.MAX_TENURE_MONTHS}
                    step={1}
                    value={tenureMonths}
                    onChange={handleTenureInputChange}
                    className="h-7 w-18 text-xs font-bold text-right px-2"
                  />
                  <span className="text-xs font-bold text-muted-foreground">
                    Mo
                  </span>
                </div>
              </div>

              <input
                type="range"
                aria-label="Loan tenure slider in months"
                min={EMI_DEFAULTS.MIN_TENURE_MONTHS}
                max={EMI_DEFAULTS.MAX_TENURE_MONTHS}
                step={1}
                value={tenureMonths}
                onChange={(e) => setTenureMonths(Number(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-saffron-500"
              />

              <div className="grid grid-cols-5 gap-1.5">
                {TENURE_PRESETS.map((m) => (
                  <Button
                    key={m}
                    type="button"
                    size="sm"
                    variant={tenureMonths === m ? "default" : "outline"}
                    onClick={() => setTenureMonths(m)}
                    className={`h-8 text-xs font-bold rounded-lg cursor-pointer px-1 ${
                      tenureMonths === m
                        ? "bg-saffron-500 hover:bg-saffron-600 text-white"
                        : "border-border text-foreground hover:bg-muted"
                    }`}
                  >
                    {m}m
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
              <p className="text-3xl sm:text-4xl font-heading font-extrabold text-foreground dark:text-white mt-1 tabular-nums">
                {formatPrice(breakdown.emi)}
                <span className="text-xs font-normal text-muted-foreground dark:text-charcoal-400">
                  {" "}
                  / month
                </span>
              </p>
            </div>

            {/* Principal vs Interest Visual Ratio Bar */}
            <div className="space-y-1.5">
              <div className="h-2.5 w-full rounded-full overflow-hidden bg-saffron-200/70 dark:bg-charcoal-800 flex">
                <div
                  className="bg-emerald-500 transition-all duration-300"
                  style={{ width: `${principalShare}%` }}
                />
                <div
                  className="bg-saffron-500 transition-all duration-300"
                  style={{ width: `${interestShare}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-semibold text-muted-foreground dark:text-charcoal-300">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block" />
                  Principal ({principalShare}%)
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-saffron-500 inline-block" />
                  Interest ({interestShare}%)
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs border-t border-saffron-200/70 dark:border-charcoal-800 pt-3 text-muted-foreground dark:text-charcoal-300">
              <div className="flex justify-between">
                <span>Loan Amount:</span>
                <span className="font-bold text-foreground dark:text-white tabular-nums">
                  {formatPrice(principal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Total Interest Payable:</span>
                <span className="font-bold text-saffron-700 dark:text-saffron-400 tabular-nums">
                  {formatPrice(breakdown.totalInterest)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Total Amount Payable:</span>
                <span className="font-bold text-foreground dark:text-white tabular-nums">
                  {formatPrice(breakdown.totalAmount)}
                </span>
              </div>
              <div className="flex justify-between text-[11px] pt-1 border-t border-saffron-200/50 dark:border-charcoal-800/80">
                <span>Rate &amp; Tenure:</span>
                <span className="font-semibold text-foreground dark:text-white">
                  {annualInterestRate}% p.a. • {tenureMonths} Mo
                </span>
              </div>
            </div>

            <a
              href={emiWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "sm" }),
                "w-full h-9.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1.5 rounded-xl text-xs shadow-xs"
              )}
            >
              <MessageCircle className="h-3.5 w-3.5 fill-current shrink-0" />
              <span className="truncate">{t("emi.askWhatsapp")}</span>
            </a>
          </div>
        </div>

        <div className="flex items-start gap-2 text-[11px] text-muted-foreground bg-muted/30 p-3 rounded-lg border border-border/50">
          <Info className="h-3.5 w-3.5 text-saffron-500 shrink-0 mt-0.5" />
          <span>
            Reducing-balance EMI estimate aligned with IDFC FIRST Bank Pre-Owned
            Two-Wheeler Loan terms (9%–26% p.a., 9–60 months, up to 90% LTV).
            Final approval, ROI, and processing fees depend on agent/lender
            verification.
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
