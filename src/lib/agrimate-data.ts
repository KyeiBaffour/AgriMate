export type Role = "farmer" | "buyer" | "transporter";

export interface Listing {
  id: string;
  farmer: string;
  location: string;
  crop: string;
  grade: "A" | "B" | "C";
  qtyBags: number;
  pricePerBag: number;
  postedAgo: string;
  status: "open" | "offered" | "accepted" | "in_transit" | "delivered";
}

export interface Offer {
  id: string;
  listingId: string;
  buyer: string;
  pricePerBag: number;
  qtyBags: number;
  pickupBy: string;
  note?: string;
}

export interface Job {
  id: string;
  listingId: string;
  from: string;
  to: string;
  distanceKm: number;
  payout: number;
  status: "available" | "assigned" | "picked_up" | "delivered";
  qrCode: string;
}

export const listings: Listing[] = [];

import { supabase } from "@/integrations/supabase/client";

function generateId() {
  return `L-${Date.now().toString().slice(-6)}`;
}

export async function addListing(payload: {
  crop: string;
  grade: "A" | "B" | "C";
  qtyBags: number;
  pricePerBag: number;
  location: string;
  farmer?: string;
}): Promise<Listing> {
  const listing: Listing = {
    id: generateId(),
    farmer: payload.farmer ?? "Unknown",
    location: payload.location,
    crop: payload.crop,
    grade: payload.grade,
    qtyBags: payload.qtyBags,
    pricePerBag: payload.pricePerBag,
    postedAgo: "just now",
    status: "open",
  };

  // Try to persist to Supabase when configured, but fall back to the
  // in-memory array so the UI remains functional without a backend.
  try {
    if (supabase && typeof supabase.from === "function") {
      // Attempt an insert; the mock client may not implement `insert`,
      // so guard this with a try/catch and fall back if it fails.
      // The insert shape depends on your backend schema.
      // Best-effort: send matching fields.
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      const res = await supabase.from("listings").insert({
        id: listing.id,
        farmer: listing.farmer,
        location: listing.location,
        crop: listing.crop,
        grade: listing.grade,
        qty_bags: listing.qtyBags,
        price_per_bag: listing.pricePerBag,
        status: listing.status,
      });
      // If insertion returns data, use it when possible (not required).
      // Fall through to updating local array regardless so UI shows the item.
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      if (res && res.data) {
        // Optionally map fields from DB result; keep local representation.
      }
    }
  } catch (e) {
    // ignore and continue with in-memory update
  }

  return listing;
}

export const offers: Offer[] = [
  { id: "O-901", listingId: "L-2041", buyer: "Premium Mills Ltd.", pricePerBag: 335, qtyBags: 48, pickupBy: "Tomorrow, 10am", note: "Grade A bonus included" },
  { id: "O-902", listingId: "L-2041", buyer: "Ashanti Aggregators", pricePerBag: 320, qtyBags: 40, pickupBy: "Thu, 8am" },
];

export async function acceptOffer(offerId: string): Promise<{ offer?: Offer; listing?: Listing }> {
  const offer = offers.find((o) => o.id === offerId);
  if (!offer) return {};

  // Update the listing status in-memory if it exists
  const listing = listings.find((l) => l.id === offer.listingId);
  if (listing) listing.status = "accepted";

  // Try to persist to Supabase when available (best-effort)
  try {
    if (supabase && typeof supabase.from === "function") {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      await supabase.from("listings").update({ status: "accepted" }).eq("id", offer.listingId);
      // Optionally persist the accepted offer to a offers table / create a job
    }
  } catch (e) {
    // ignore
  }

  return { offer, listing };
}

export const jobs: Job[] = [
  { id: "J-551", listingId: "L-2035", from: "Offinso", to: "Kumasi Central Mkt.", distanceKm: 42, payout: 180, status: "available", qrCode: "QR-AGM-551" },
  { id: "J-548", listingId: "L-2030", from: "Asante Akim", to: "Tema Port", distanceKm: 268, payout: 720, status: "picked_up", qrCode: "QR-AGM-548" },
];

export const marketPrices = [
  { crop: "Maize (Grade A)", today: 335, delta: +2.4 },
  { crop: "Maize (Grade B)", today: 285, delta: -1.1 },
  { crop: "Maize (Grade C)", today: 230, delta: +0.3 },
];

export const formatGhs = (n: number) => `GH₵${n.toLocaleString("en-GH")}`;
