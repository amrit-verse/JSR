"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  MoreHorizontal,
  Edit,
  Trash2,
  Star,
  CheckCircle,
  XCircle,
  Plus,
  Search,
  Eye,
  Copy,
  Link2,
  X,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  deleteBikeAction,
  duplicateBikeAction,
  toggleBikeSoldAction,
  toggleBikeFeaturedAction,
  type BikeWithImages,
} from "@/actions/bike-actions";
import { cn, formatPrice, formatOdometer, formatDate } from "@/lib/utils";
import { BIKE_BRANDS, CONDITION_LABELS } from "@/lib/constants";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-utils";
import { toast } from "sonner";

interface BikeTableProps {
  bikes: BikeWithImages[];
  total: number;
  totalPages: number;
  currentPage: number;
}

export function BikeTable({
  bikes = [],
  total = 0,
  totalPages = 1,
  currentPage = 1,
}: BikeTableProps): React.JSX.Element {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [optimisticBikes, applyOptimisticBike] = React.useOptimistic(
    bikes,
    (
      state: BikeWithImages[],
      action: { id: string; patch: Partial<BikeWithImages> }
    ) =>
      state.map((bike) =>
        bike.id === action.id ? { ...bike, ...action.patch } : bike
      )
  );

  const [searchQuery, setSearchQuery] = React.useState(
    searchParams.get("query") || ""
  );
  const [selectedBrand, setSelectedBrand] = React.useState(
    searchParams.get("brand") || "all"
  );
  const [statusFilter, setStatusFilter] = React.useState(
    searchParams.get("status") || "all"
  );

  const [deleteId, setDeleteId] = React.useState<string | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const updateUrl = (params: Record<string, string | number>): void => {
    const newParams = new URLSearchParams(searchParams.toString());
    Object.entries(params).forEach(([key, val]) => {
      if (val === "" || val === "all") {
        newParams.delete(key);
      } else {
        newParams.set(key, String(val));
      }
    });
    router.push(`/admin/bikes?${newParams.toString()}`);
  };

  const handleSearchSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    updateUrl({ query: searchQuery, page: 1 });
  };

  const handleToggleSold = (id: string, currentSold: boolean): void => {
    const nextSold = !currentSold;
    React.startTransition(async () => {
      applyOptimisticBike({
        id,
        patch: { isSold: nextSold, ...(nextSold && { isFeatured: false }) },
      });
      try {
        const res = await toggleBikeSoldAction(id, nextSold);
        if (res.success) {
          toast.success(
            currentSold ? "Bike marked as Available" : "Bike marked as Sold!"
          );
          router.refresh();
        } else {
          toast.error(res.error || "Failed to update status");
        }
      } catch {
        toast.error("Error updating status");
      }
    });
  };

  const handleToggleFeatured = (
    id: string,
    currentFeatured: boolean
  ): void => {
    const nextFeatured = !currentFeatured;
    React.startTransition(async () => {
      applyOptimisticBike({
        id,
        patch: { isFeatured: nextFeatured },
      });
      try {
        const res = await toggleBikeFeaturedAction(id, nextFeatured);
        if (res.success) {
          toast.success(
            currentFeatured ? "Bike un-featured" : "Bike set as Featured!"
          );
          router.refresh();
        } else {
          toast.error(res.error || "Failed to update status");
        }
      } catch {
        toast.error("Error updating status");
      }
    });
  };

  const handleDuplicate = async (id: string): Promise<void> => {
    try {
      const res = await duplicateBikeAction(id);
      if (res.success && res.data?.id) {
        toast.success("Listing duplicated! Opening editor...");
        router.push(`/admin/bikes/${res.data.id}/edit`);
        router.refresh();
      } else {
        toast.error(res.error || "Failed to duplicate bike");
      }
    } catch {
      toast.error("Error duplicating bike");
    }
  };

  const handleCopyLink = async (slug: string): Promise<void> => {
    const url = `${window.location.origin}/bikes/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Public listing URL copied!");
    } catch {
      toast.error("Could not copy URL");
    }
  };

  const handleDeleteConfirm = async (): Promise<void> => {
    if (!deleteId) {
      return;
    }
    setIsDeleting(true);
    try {
      const res = await deleteBikeAction(deleteId);
      if (res.success) {
        toast.success("Bike deleted successfully!");
        setDeleteId(null);
        router.refresh();
      } else {
        toast.error(res.error || "Failed to delete bike");
      }
    } catch {
      toast.error("Error deleting bike");
    } finally {
      setIsDeleting(false);
    }
  };

  const renderActionsMenu = (bike: BikeWithImages): React.JSX.Element => (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Actions for ${bike.brand} ${bike.model}`}
            className="cursor-pointer"
          />
        }
      >
        <MoreHorizontal className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          render={
            <Link
              href={`/bikes/${bike.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer"
            />
          }
        >
          <Eye className="h-4 w-4" />
          <span>View Public Page</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          render={
            <Link
              href={`/admin/bikes/${bike.id}/edit`}
              className="cursor-pointer"
            />
          }
        >
          <Edit className="h-4 w-4" />
          <span>Edit Listing</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => handleCopyLink(bike.slug)}
          className="cursor-pointer"
        >
          <Link2 className="h-4 w-4" />
          <span>Copy Public Link</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => handleDuplicate(bike.id)}
          className="cursor-pointer"
        >
          <Copy className="h-4 w-4" />
          <span>Duplicate Listing</span>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={() => handleToggleSold(bike.id, bike.isSold)}
          className="cursor-pointer"
        >
          {bike.isSold ? (
            <>
              <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>Mark as Available</span>
            </>
          ) : (
            <>
              <XCircle className="h-4 w-4 text-rose-500" />
              <span>Mark as Sold</span>
            </>
          )}
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => handleToggleFeatured(bike.id, bike.isFeatured)}
          className="cursor-pointer"
        >
          <Star
            className={`h-4 w-4 ${
              bike.isFeatured ? "fill-gold-500 text-gold-500" : ""
            }`}
          />
          <span>
            {bike.isFeatured ? "Un-feature Bike" : "Set as Featured"}
          </span>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          variant="destructive"
          onClick={() => setDeleteId(bike.id)}
          className="cursor-pointer"
        >
          <Trash2 className="h-4 w-4" />
          <span>Delete Bike</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <div className="space-y-6">
      {/* Top Header & CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">
            Bike Listings
          </h1>
          <p className="text-xs text-muted-foreground">
            Manage your vehicle inventory ({total} total bikes)
          </p>
        </div>

        <Link
          href="/admin/bikes/new"
          className={cn(
            buttonVariants(),
            "bg-saffron-500 hover:bg-saffron-600 text-white font-semibold gap-2 shadow-sm h-9 px-3.5"
          )}
        >
          <Plus className="h-4 w-4" />
          <span>Add New Bike</span>
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl bg-card border border-border">
        <div className="flex flex-col md:flex-row gap-3">
          <form onSubmit={handleSearchSubmit} className="flex-1 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                placeholder="Search brand, model, registration #..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-9"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setSearchQuery("");
                    updateUrl({ query: "", page: 1 });
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <Button type="submit" variant="secondary" className="cursor-pointer">
              Search
            </Button>
          </form>

          <div className="grid grid-cols-2 md:flex gap-2">
            <Select
              value={statusFilter}
              onValueChange={(val) => {
                const newStatus = val || "all";
                setStatusFilter(newStatus);
                updateUrl({ status: newStatus, page: 1 });
              }}
            >
              <SelectTrigger className="w-full md:w-[140px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="sold">Sold</SelectItem>
                <SelectItem value="featured">Featured</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={selectedBrand}
              onValueChange={(val) => {
                const newBrand = val || "all";
                setSelectedBrand(newBrand);
                updateUrl({ brand: newBrand, page: 1 });
              }}
            >
              <SelectTrigger className="w-full md:w-[150px]">
                <SelectValue placeholder="Brand" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Brands</SelectItem>
                {BIKE_BRANDS.map((b) => (
                  <SelectItem key={b} value={b}>
                    {b}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {optimisticBikes.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card p-10 text-center space-y-3 shadow-card">
          <p className="text-base font-semibold text-foreground">
            No bikes match your filters
          </p>
          <p className="text-xs text-muted-foreground">
            Try clearing search terms or adding a new bike listing.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSearchQuery("");
              setSelectedBrand("all");
              setStatusFilter("all");
              router.push("/admin/bikes");
            }}
            className="cursor-pointer"
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <>
          {/* Desktop Table View (md+) */}
          <div className="hidden md:block rounded-2xl border border-border bg-card overflow-hidden shadow-card">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead className="w-[84px]">Photo</TableHead>
                  <TableHead>Bike Details</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Condition</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date Added</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {optimisticBikes.map((bike) => {
                  const coverImage = getOptimizedCloudinaryUrl(
                    bike.images[0]?.url ||
                      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=400",
                    { width: 200, quality: "auto" }
                  );

                  return (
                    <TableRow key={bike.id}>
                      <TableCell>
                        <div className="relative h-12 w-16 rounded-lg overflow-hidden bg-muted">
                          <Image
                            src={coverImage}
                            alt={`${bike.brand} ${bike.model}`}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="space-y-0.5">
                          <Link
                            href={`/admin/bikes/${bike.id}/edit`}
                            className="font-heading font-bold text-sm text-foreground hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors"
                          >
                            {bike.year} {bike.brand} {bike.model}
                          </Link>
                          <div className="text-xs text-muted-foreground flex gap-2">
                            <span>{formatOdometer(bike.odometer)}</span>
                            <span>•</span>
                            <span>{bike.colour}</span>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <span className="font-heading font-bold text-sm text-foreground">
                          {formatPrice(bike.price)}
                        </span>
                      </TableCell>

                      <TableCell>
                        <span className="text-xs font-semibold text-muted-foreground">
                          {CONDITION_LABELS[bike.condition] || bike.condition}
                        </span>
                      </TableCell>

                      <TableCell>
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleToggleSold(bike.id, bike.isSold)}
                            title="Click to toggle availability"
                            className="cursor-pointer"
                          >
                            {bike.isSold ? (
                              <Badge variant="destructive" className="text-[10px]">
                                SOLD
                              </Badge>
                            ) : (
                              <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px]">
                                AVAILABLE
                              </Badge>
                            )}
                          </button>

                          {!bike.isSold && (
                            <button
                              type="button"
                              onClick={() =>
                                handleToggleFeatured(bike.id, bike.isFeatured)
                              }
                              title="Click to toggle featured"
                              className="cursor-pointer"
                            >
                              {bike.isFeatured ? (
                                <Badge className="bg-gold-500 text-charcoal-950 text-[10px]">
                                  FEATURED
                                </Badge>
                              ) : (
                                <Badge
                                  variant="outline"
                                  className="text-[10px] text-muted-foreground hover:text-foreground"
                                >
                                  + Feature
                                </Badge>
                              )}
                            </button>
                          )}
                        </div>
                      </TableCell>

                      <TableCell className="text-xs text-muted-foreground">
                        {formatDate(new Date(bike.createdAt))}
                      </TableCell>

                      <TableCell className="text-right">
                        {renderActionsMenu(bike)}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Card View (< md) */}
          <div className="md:hidden space-y-3">
            {optimisticBikes.map((bike) => {
              const coverImage = getOptimizedCloudinaryUrl(
                bike.images[0]?.url ||
                  "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=400",
                { width: 320, quality: "auto" }
              );

              return (
                <div
                  key={bike.id}
                  className="p-4 rounded-2xl bg-card border border-border shadow-card space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="relative h-16 w-22 rounded-xl overflow-hidden bg-muted shrink-0">
                      <Image
                        src={coverImage}
                        alt={`${bike.brand} ${bike.model}`}
                        fill
                        sizes="88px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/admin/bikes/${bike.id}/edit`}
                          className="font-heading font-bold text-sm text-foreground line-clamp-1"
                        >
                          {bike.year} {bike.brand} {bike.model}
                        </Link>
                        {renderActionsMenu(bike)}
                      </div>

                      <p className="font-heading font-extrabold text-base text-saffron-600 dark:text-saffron-400">
                        {formatPrice(bike.price)}
                      </p>

                      <p className="text-[11px] text-muted-foreground">
                        {formatOdometer(bike.odometer)} • {bike.colour}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleToggleSold(bike.id, bike.isSold)}
                        className="cursor-pointer"
                      >
                        {bike.isSold ? (
                          <Badge variant="destructive" className="text-[10px]">
                            SOLD
                          </Badge>
                        ) : (
                          <Badge className="bg-emerald-600 text-white text-[10px]">
                            AVAILABLE
                          </Badge>
                        )}
                      </button>

                      {!bike.isSold && (
                        <button
                          type="button"
                          onClick={() =>
                            handleToggleFeatured(bike.id, bike.isFeatured)
                          }
                          className="cursor-pointer"
                        >
                          {bike.isFeatured ? (
                            <Badge className="bg-gold-500 text-charcoal-950 text-[10px]">
                              FEATURED
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-[10px]">
                              + Feature
                            </Badge>
                          )}
                        </button>
                      )}
                    </div>

                    <Link
                      href={`/admin/bikes/${bike.id}/edit`}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "xs" }),
                        "gap-1"
                      )}
                    >
                      <Edit className="h-3 w-3" />
                      <span>Edit</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <p className="text-xs text-muted-foreground">
            Page {currentPage} of {totalPages} ({total} items)
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage <= 1}
              onClick={() => updateUrl({ page: currentPage - 1 })}
              className="cursor-pointer"
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage >= totalPages}
              onClick={() => updateUrl({ page: currentPage + 1 })}
              className="cursor-pointer"
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Bike Listing?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. Associated photos not shared with
              other listings will be permanently deleted from Cloudinary.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteId(null)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteConfirm}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete Permanently"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
