"use client";

import * as React from "react";
import Image from "next/image";
import {
  CldUploadWidget,
  type CloudinaryUploadWidgetResults,
  type CloudinaryUploadWidgetError,
} from "next-cloudinary";
import {
  Upload,
  X,
  Star,
  AlertCircle,
  Loader2,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MAX_IMAGES_PER_BIKE, CLOUDINARY_FOLDER } from "@/lib/constants";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-utils";

export interface UploadedImage {
  publicId: string;
  url: string;
  order: number;
}

interface ImageUploaderProps {
  value: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
  error?: string;
  maxImages?: number;
  folder?: string;
}

export function ImageUploader({
  value = [],
  onChange,
  error: externalError,
  maxImages = MAX_IMAGES_PER_BIKE,
  folder = CLOUDINARY_FOLDER,
}: ImageUploaderProps): React.JSX.Element {
  const [widgetError, setWidgetError] = React.useState<string | null>(null);

  // Restore body scroll after the Cloudinary widget closes.
  const handleClose = (): void => {
    document.body.style.overflow = "";
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
  };

  const handleSuccess = (results: CloudinaryUploadWidgetResults): void => {
    if (
      typeof results.info === "object" &&
      results.info?.secure_url &&
      results.info?.public_id
    ) {
      const newImage: UploadedImage = {
        publicId: results.info.public_id,
        url: results.info.secure_url,
        order: value.length,
      };

      if (value.length < maxImages) {
        onChange([...value, newImage]);
      }
    }
  };

  const handleError = (error: CloudinaryUploadWidgetError): void => {
    const errorMsg =
      typeof error === "string"
        ? error
        : error?.statusText ||
          JSON.stringify(error) ||
          "Failed to initialize Cloudinary Upload Widget";
    console.error("❌ Cloudinary Upload Widget Error:", errorMsg, error);
    setWidgetError(errorMsg);
  };

  const handleRemove = (publicId: string): void => {
    const filtered = value
      .filter((img) => img.publicId !== publicId)
      .map((img, idx) => ({ ...img, order: idx }));
    onChange(filtered);
  };

  const handleMakeCover = (index: number): void => {
    if (index === 0) {
      return;
    }
    const items = [...value];
    const [selected] = items.splice(index, 1);
    items.unshift(selected);
    onChange(items.map((img, idx) => ({ ...img, order: idx })));
  };

  const handleMove = (index: number, direction: -1 | 1): void => {
    const target = index + direction;
    if (target < 0 || target >= value.length) {
      return;
    }
    const items = [...value];
    const [moved] = items.splice(index, 1);
    items.splice(target, 0, moved);
    onChange(items.map((img, idx) => ({ ...img, order: idx })));
  };

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY;
  const missingConfig = !cloudName || !apiKey;

  const widgetConfig = {
    cloud: {
      cloudName,
      apiKey,
    },
  };

  const widgetOptions = {
    cloudName,
    apiKey,
    folder,
    clientAllowedFormats: ["jpg", "jpeg", "png", "webp"],
    maxFileSize: 10 * 1024 * 1024, // 10MB
  };

  const displayedError = externalError || widgetError;

  if (missingConfig) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 p-4 rounded-lg bg-destructive/10 text-destructive text-sm font-semibold">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <div>
            <p>Image uploader is not configured.</p>
            <p className="text-xs font-normal mt-1 text-muted-foreground">
              Missing environment variable:{" "}
              {!cloudName && "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME"}
              {!cloudName && !apiKey && ", "}
              {!apiKey && "NEXT_PUBLIC_CLOUDINARY_API_KEY"}.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-sm font-semibold text-foreground">
            Photos ({value.length}/{maxImages})
          </span>
          <p className="text-xs text-muted-foreground">
            First photo is used as the main cover photo. Use arrows to reorder.
          </p>
        </div>

        {value.length < maxImages && (
          <CldUploadWidget
            signatureEndpoint="/api/sign-cloudinary-params"
            uploadPreset="ml_default"
            config={widgetConfig}
            options={{
              ...widgetOptions,
              maxFiles: maxImages - value.length,
            }}
            onSuccess={handleSuccess}
            onError={handleError}
            onClose={handleClose}
          >
            {({ open, error: renderError, isLoading }) => {
              const handleOpen = (): void => {
                if (renderError) {
                  console.error("Cloudinary widget render error:", renderError);
                  setWidgetError("Cloudinary widget failed to load");
                  return;
                }
                if (typeof open === "function") {
                  (open as () => void)();
                  return;
                }
                setWidgetError("Uploader script is not ready. Please try again.");
              };

              return (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={isLoading || !!renderError}
                  onClick={handleOpen}
                  className="gap-2 border-saffron-500/50 hover:bg-saffron-500/10 text-saffron-600 dark:text-saffron-400 font-semibold cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4" />
                  )}
                  <span>{isLoading ? "Loading Uploader..." : "Upload Photos"}</span>
                </Button>
              );
            }}
          </CldUploadWidget>
        )}
      </div>

      {displayedError && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-xs font-semibold">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{displayedError}</span>
        </div>
      )}

      {/* Image Grid Preview */}
      {value.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {value.map((image, index) => (
            <div
              key={image.publicId}
              className={`relative aspect-[4/3] rounded-xl overflow-hidden group border-2 transition-all bg-muted ${
                index === 0
                  ? "border-saffron-500 shadow-md shadow-saffron-500/20"
                  : "border-border hover:border-muted-foreground/50"
              }`}
            >
              <Image
                src={getOptimizedCloudinaryUrl(image.url, {
                  width: 400,
                  quality: "auto",
                })}
                alt={`Uploaded photo ${index + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, 20vw"
                className="object-cover"
              />

              {index === 0 && (
                <div className="absolute top-1.5 left-1.5 bg-saffron-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm z-10">
                  <Star className="h-3 w-3 fill-current" />
                  <span>Cover</span>
                </div>
              )}

              {/* Remove button — always visible on touch screens, hover on desktop */}
              <Button
                type="button"
                variant="destructive"
                size="icon-xs"
                onClick={() => handleRemove(image.publicId)}
                className="absolute top-1.5 right-1.5 h-7 w-7 rounded-full z-20 cursor-pointer shadow-md opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
                aria-label={`Remove photo ${index + 1}`}
              >
                <X className="h-3.5 w-3.5" />
              </Button>

              {/* Bottom Reorder & Cover Controls — accessible on touch and desktop */}
              <div className="absolute inset-x-1.5 bottom-1.5 flex items-center justify-between gap-1 bg-black/75 backdrop-blur-xs rounded-lg px-1.5 py-1 z-20 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => handleMove(index, -1)}
                    aria-label="Move photo left"
                    className="h-6 w-6 rounded flex items-center justify-center text-white hover:bg-white/20 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowLeft className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    disabled={index === value.length - 1}
                    onClick={() => handleMove(index, 1)}
                    aria-label="Move photo right"
                    className="h-6 w-6 rounded flex items-center justify-center text-white hover:bg-white/20 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {index !== 0 && (
                  <button
                    type="button"
                    onClick={() => handleMakeCover(index)}
                    className="text-[10px] font-bold px-2 py-0.5 rounded bg-saffron-500 text-white hover:bg-saffron-600 cursor-pointer"
                  >
                    Cover
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CldUploadWidget
          signatureEndpoint="/api/sign-cloudinary-params"
          uploadPreset="ml_default"
          config={widgetConfig}
          options={{
            ...widgetOptions,
            maxFiles: maxImages,
          }}
          onSuccess={handleSuccess}
          onError={handleError}
          onClose={handleClose}
        >
          {({ open, error: renderError, isLoading }) => {
            const handleOpen = (): void => {
              if (renderError) {
                console.error("Cloudinary widget render error:", renderError);
                setWidgetError("Cloudinary widget failed to load");
                return;
              }
              if (typeof open === "function") {
                open();
                return;
              }
              setWidgetError("Uploader script is not ready. Please try again.");
            };

            return (
              <div
                role="button"
                tabIndex={0}
                onClick={handleOpen}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpen();
                  }
                }}
                className={`border-2 border-dashed border-border hover:border-saffron-500/60 rounded-2xl p-8 text-center bg-muted/30 hover:bg-saffron-500/5 transition-all cursor-pointer space-y-3 ${
                  isLoading || renderError ? "opacity-60 cursor-not-allowed" : ""
                }`}
              >
                <div className="h-12 w-12 rounded-full bg-saffron-500/10 text-saffron-600 dark:text-saffron-400 flex items-center justify-center mx-auto">
                  {isLoading ? (
                    <Loader2 className="h-6 w-6 animate-spin" />
                  ) : (
                    <Upload className="h-6 w-6" />
                  )}
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-foreground">
                    {isLoading
                      ? "Loading photo uploader script..."
                      : "Click to upload photos"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Supports JPG, PNG, WEBP up to 10MB each (Max {maxImages})
                  </p>
                </div>
              </div>
            );
          }}
        </CldUploadWidget>
      )}
    </div>
  );
}
