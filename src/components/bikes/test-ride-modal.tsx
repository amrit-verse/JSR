"use client";

import * as React from "react";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useLocale } from "@/hooks/use-locale";
import { formatPrice, getWhatsAppUrl } from "@/lib/utils";
import { DEFAULT_SETTINGS } from "@/lib/constants";

interface TestRideModalProps {
  bikeTitle: string;
  price: number;
  whatsappNumber?: string;
  businessName?: string;
}

const VISIT_DAYS = ["Today", "Tomorrow", "This Week"] as const;
const VISIT_SLOTS = [
  "Morning (9 AM – 12 PM)",
  "Afternoon (12 PM – 4 PM)",
  "Evening (4 PM – 7 PM)",
] as const;

export function TestRideModal({
  bikeTitle,
  price,
  whatsappNumber = DEFAULT_SETTINGS.whatsapp,
  businessName = DEFAULT_SETTINGS.businessName,
}: TestRideModalProps): React.JSX.Element {
  const { t } = useLocale();
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  const [day, setDay] = React.useState<string>("Today");
  const [slot, setSlot] = React.useState<string>("Evening (4 PM – 7 PM)");

  const handleConfirm = (e: React.FormEvent): void => {
    e.preventDefault();
    const message = [
      `Hello ${businessName},`,
      ``,
      `I would like to book a free test ride / check best price for:`,
      `Bike: ${bikeTitle}`,
      `Price: ${formatPrice(price)}`,
      `Visit Plan: ${day} (${slot})`,
      name.trim() ? `My Name: ${name.trim()}` : null,
      ``,
      `Please confirm if the bike is ready at the showroom.`,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    const url = getWhatsAppUrl(whatsappNumber, message);
    window.open(url, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="secondary"
            className="w-full h-11 font-bold rounded-xl gap-2 cursor-pointer"
          />
        }
      >
        <CalendarCheck className="h-4 w-4 text-saffron-500 shrink-0" />
        <span className="truncate">{t("detail.bookTestRide")}</span>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-lg font-bold">
            {t("testRide.title")}
          </DialogTitle>
          <DialogDescription>
            Sipahpur showroom:{" "}
            <span className="font-semibold text-foreground">{bikeTitle}</span>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleConfirm} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="test-ride-name">{t("testRide.nameLabel")}</Label>
            <Input
              id="test-ride-name"
              placeholder="e.g. Vikash Kumar"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-foreground">
              {t("testRide.dayLabel")}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {VISIT_DAYS.map((d) => (
                <Button
                  key={d}
                  type="button"
                  size="sm"
                  variant={day === d ? "default" : "outline"}
                  onClick={() => setDay(d)}
                  className={`cursor-pointer text-xs font-semibold ${
                    day === d
                      ? "bg-saffron-500 hover:bg-saffron-600 text-white"
                      : ""
                  }`}
                >
                  {d}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-foreground">
              {t("testRide.slotLabel")}
            </span>
            <div className="grid grid-cols-1 gap-2">
              {VISIT_SLOTS.map((s) => (
                <Button
                  key={s}
                  type="button"
                  size="sm"
                  variant={slot === s ? "default" : "outline"}
                  onClick={() => setSlot(s)}
                  className={`justify-start cursor-pointer text-xs font-semibold ${
                    slot === s
                      ? "bg-saffron-500 hover:bg-saffron-600 text-white"
                      : ""
                  }`}
                >
                  {s}
                </Button>
              ))}
            </div>
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="cursor-pointer"
            >
              {t("testRide.cancel")}
            </Button>
            <Button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1.5 cursor-pointer"
            >
              <MessageCircle className="h-4 w-4 fill-current" />
              <span>{t("testRide.confirm")}</span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
