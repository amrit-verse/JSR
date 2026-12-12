"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  settingsSchema,
  type SettingsInput,
} from "@/schemas/settings-schema";
import {
  changePasswordSchema,
  type ChangePasswordInput,
} from "@/schemas/auth-schema";
import {
  updateSettingsAction,
  type PublicSettings,
} from "@/actions/settings-actions";
import { changePasswordAction } from "@/actions/auth-actions";
import {
  ImageUploader,
  type UploadedImage,
} from "@/components/admin/image-uploader";
import { CLOUDINARY_ASSETS_FOLDER } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  Save,
  Building2,
  MapPin,
  Shield,
  Eye,
  EyeOff,
} from "lucide-react";

interface SettingsFormProps {
  initialSettings: PublicSettings;
  adminEmail?: string | null;
}

export function SettingsForm({
  initialSettings,
  adminEmail,
}: SettingsFormProps): React.JSX.Element {
  const router = useRouter();
  const [isSavingSettings, setIsSavingSettings] = React.useState(false);
  const [isSavingPassword, setIsSavingPassword] = React.useState(false);
  const [showCurrentPwd, setShowCurrentPwd] = React.useState(false);
  const [showNewPwd, setShowNewPwd] = React.useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SettingsInput>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      businessName: initialSettings.businessName,
      phone: initialSettings.phone,
      whatsapp: initialSettings.whatsapp,
      address: initialSettings.address,
      openingHours: initialSettings.openingHours || "",
      googleMapsEmbed: initialSettings.googleMapsEmbed || "",
      facebook: initialSettings.facebook || "",
      instagram: initialSettings.instagram || "",
      logoPublicId: initialSettings.logoPublicId || "",
      logoUrl: initialSettings.logoUrl || "",
    },
  });

  const {
    register: registerPwd,
    handleSubmit: handleSubmitPwd,
    reset: resetPwd,
    formState: { errors: pwdErrors },
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const logoUrl = watch("logoUrl");
  const logoPublicId = watch("logoPublicId");
  const mapsPreviewUrl = watch("googleMapsEmbed");

  const logoImages: UploadedImage[] =
    logoUrl && logoPublicId
      ? [{ url: logoUrl, publicId: logoPublicId, order: 0 }]
      : [];

  const handleLogoChange = (imgs: UploadedImage[]): void => {
    const first = imgs[0];
    setValue("logoUrl", first?.url || "");
    setValue("logoPublicId", first?.publicId || "");
  };

  const onSubmitSettings = async (data: SettingsInput): Promise<void> => {
    setIsSavingSettings(true);
    try {
      const res = await updateSettingsAction(data);
      if (res.success) {
        toast.success("Business settings saved and published!");
        router.refresh();
      } else {
        toast.error(res.error || "Failed to update settings");
      }
    } catch {
      toast.error("An unexpected error occurred while saving settings.");
    } finally {
      setIsSavingSettings(false);
    }
  };

  const onSubmitPassword = async (data: ChangePasswordInput): Promise<void> => {
    setIsSavingPassword(true);
    try {
      const res = await changePasswordAction(data);
      if (res.success) {
        toast.success("Admin password updated successfully!");
        resetPwd();
      } else {
        toast.error(res.error || "Failed to change password");
      }
    } catch {
      toast.error("An unexpected error occurred.");
    } finally {
      setIsSavingPassword(false);
    }
  };

  return (
    <Tabs defaultValue="business" className="space-y-6">
      <TabsList className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex h-10">
        <TabsTrigger value="business" className="gap-1.5 text-xs sm:text-sm cursor-pointer">
          <Building2 className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Dealership Info</span>
        </TabsTrigger>
        <TabsTrigger value="location" className="gap-1.5 text-xs sm:text-sm cursor-pointer">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Maps &amp; Social</span>
        </TabsTrigger>
        <TabsTrigger value="security" className="gap-1.5 text-xs sm:text-sm cursor-pointer">
          <Shield className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Security</span>
        </TabsTrigger>
      </TabsList>

      {/* Business & Contact Details + Maps/Social share one settings form */}
      <TabsContent value="business">
        <form onSubmit={handleSubmit(onSubmitSettings)} className="space-y-6">
          <Card className="border-border shadow-card">
            <CardHeader>
              <CardTitle className="font-heading text-lg font-bold">
                Dealership Contact Details
              </CardTitle>
              <CardDescription>
                Changes appear immediately across your public header, footer,
                contact page, WhatsApp buttons, and Google Schema.org metadata.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="businessName">Dealership Name</Label>
                <Input
                  id="businessName"
                  placeholder="Jai Shree Ram Bike Point"
                  {...register("businessName")}
                />
                {errors.businessName && (
                  <p className="text-xs text-destructive">
                    {errors.businessName.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Primary Phone Number</Label>
                  <Input
                    id="phone"
                    placeholder="+917979996299"
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p className="text-xs text-destructive">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whatsapp">WhatsApp Number</Label>
                  <Input
                    id="whatsapp"
                    placeholder="+916203777760"
                    {...register("whatsapp")}
                  />
                  {errors.whatsapp && (
                    <p className="text-xs text-destructive">
                      {errors.whatsapp.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Showroom Address</Label>
                <Textarea
                  id="address"
                  rows={2}
                  placeholder="No-04, Imamganj, Naka, Sipahpur, Bihar 842001, India"
                  {...register("address")}
                />
                {errors.address && (
                  <p className="text-xs text-destructive">
                    {errors.address.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="openingHours">Opening Hours</Label>
                <Input
                  id="openingHours"
                  placeholder="Mon – Sat: 9:00 AM – 7:00 PM"
                  {...register("openingHours")}
                />
                {errors.openingHours && (
                  <p className="text-xs text-destructive">
                    {errors.openingHours.message}
                  </p>
                )}
              </div>

              <div className="pt-2 border-t border-border space-y-3">
                <div>
                  <Label>Dealership Logo (Optional)</Label>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Upload a square logo to display in the storefront header and
                    structured data. Leave empty to use the default badge.
                  </p>
                </div>
                <ImageUploader
                  value={logoImages}
                  onChange={handleLogoChange}
                  maxImages={1}
                  folder={CLOUDINARY_ASSETS_FOLDER}
                />
              </div>
            </CardContent>

            <CardFooter className="justify-end border-t border-border pt-4">
              <Button
                type="submit"
                disabled={isSavingSettings}
                className="bg-saffron-500 hover:bg-saffron-600 text-white font-semibold gap-2 cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>
                  {isSavingSettings ? "Saving..." : "Save Business Settings"}
                </span>
              </Button>
            </CardFooter>
          </Card>
        </form>
      </TabsContent>

      <TabsContent value="location">
        <form onSubmit={handleSubmit(onSubmitSettings)} className="space-y-6">
          <Card className="border-border shadow-card">
            <CardHeader>
              <CardTitle className="font-heading text-lg font-bold">
                Google Maps &amp; Social Profiles
              </CardTitle>
              <CardDescription>
                Paste either a Google Maps embed URL or the full{" "}
                <code className="text-xs">&lt;iframe&gt;</code> code from Google
                Maps → Share → Embed a map.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="googleMapsEmbed">
                  Google Maps Embed URL or &lt;iframe&gt; Snippet
                </Label>
                <Textarea
                  id="googleMapsEmbed"
                  rows={3}
                  placeholder="https://www.google.com/maps/embed?pb=..."
                  {...register("googleMapsEmbed")}
                />
                {errors.googleMapsEmbed && (
                  <p className="text-xs text-destructive">
                    {errors.googleMapsEmbed.message}
                  </p>
                )}
              </div>

              {mapsPreviewUrl && mapsPreviewUrl.startsWith("https://") && (
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-muted-foreground">
                    Live Map Preview
                  </span>
                  <div className="relative aspect-[16/9] max-h-64 w-full rounded-xl overflow-hidden border border-border bg-muted">
                    <iframe
                      title="Showroom Google Maps preview"
                      src={mapsPreviewUrl}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border">
                <div className="space-y-2">
                  <Label htmlFor="facebook">Facebook Page URL (Optional)</Label>
                  <Input
                    id="facebook"
                    type="url"
                    placeholder="https://www.facebook.com/profile.php?id=61578118295391"
                    {...register("facebook")}
                  />
                  {errors.facebook && (
                    <p className="text-xs text-destructive">
                      {errors.facebook.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="instagram">Instagram Profile URL (Optional)</Label>
                  <Input
                    id="instagram"
                    type="url"
                    placeholder="https://www.instagram.com/jsrbike"
                    {...register("instagram")}
                  />
                  {errors.instagram && (
                    <p className="text-xs text-destructive">
                      {errors.instagram.message}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>

            <CardFooter className="justify-end border-t border-border pt-4">
              <Button
                type="submit"
                disabled={isSavingSettings}
                className="bg-saffron-500 hover:bg-saffron-600 text-white font-semibold gap-2 cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>
                  {isSavingSettings ? "Saving..." : "Save Map & Social Links"}
                </span>
              </Button>
            </CardFooter>
          </Card>
        </form>
      </TabsContent>

      {/* Admin Security Tab */}
      <TabsContent value="security">
        <form onSubmit={handleSubmitPwd(onSubmitPassword)} className="space-y-6">
          <Card className="border-border shadow-card max-w-xl">
            <CardHeader>
              <CardTitle className="font-heading text-lg font-bold">
                Admin Account Security
              </CardTitle>
              <CardDescription>
                Signed in as{" "}
                <span className="font-semibold text-foreground">
                  {adminEmail || "Admin"}
                </span>
                . Update your dashboard password below.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <div className="relative">
                  <Input
                    id="currentPassword"
                    type={showCurrentPwd ? "text" : "password"}
                    disabled={isSavingPassword}
                    className="pr-10"
                    {...registerPwd("currentPassword")}
                  />
                  <button
                    type="button"
                    aria-label={
                      showCurrentPwd ? "Hide current password" : "Show current password"
                    }
                    onClick={() => setShowCurrentPwd((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    {showCurrentPwd ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {pwdErrors.currentPassword && (
                  <p className="text-xs text-destructive">
                    {pwdErrors.currentPassword.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <div className="relative">
                  <Input
                    id="newPassword"
                    type={showNewPwd ? "text" : "password"}
                    disabled={isSavingPassword}
                    className="pr-10"
                    {...registerPwd("newPassword")}
                  />
                  <button
                    type="button"
                    aria-label={showNewPwd ? "Hide new password" : "Show new password"}
                    onClick={() => setShowNewPwd((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    {showNewPwd ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {pwdErrors.newPassword && (
                  <p className="text-xs text-destructive">
                    {pwdErrors.newPassword.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  disabled={isSavingPassword}
                  {...registerPwd("confirmPassword")}
                />
                {pwdErrors.confirmPassword && (
                  <p className="text-xs text-destructive">
                    {pwdErrors.confirmPassword.message}
                  </p>
                )}
              </div>
            </CardContent>

            <CardFooter className="justify-end border-t border-border pt-4">
              <Button
                type="submit"
                disabled={isSavingPassword}
                className="bg-saffron-500 hover:bg-saffron-600 text-white font-semibold gap-2 cursor-pointer"
              >
                <Shield className="h-4 w-4" />
                <span>
                  {isSavingPassword ? "Updating..." : "Update Password"}
                </span>
              </Button>
            </CardFooter>
          </Card>
        </form>
      </TabsContent>
    </Tabs>
  );
}
