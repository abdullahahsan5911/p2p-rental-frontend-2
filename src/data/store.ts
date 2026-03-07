import { useState, useEffect } from "react";
import type { Store, Listing } from "./types";
import initialData from "./initialData";

const STORE_KEY = "rentconnect-data";
const STORE_EVENT = "rentconnect-store-updated";

// ─── Read ─────────────────────────────────────────────────────────────────────

export function getStore(): Store {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Store;
      // Merge with initialData so new top-level fields are always present
      return {
        ...initialData,
        ...parsed,
      };
    }
  } catch {
    // Corrupted storage — fall back to seed data
  }
  return initialData;
}

// ─── Write ────────────────────────────────────────────────────────────────────

function saveStore(store: Store): void {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
  window.dispatchEvent(new Event(STORE_EVENT));
}

// ─── Mutations ────────────────────────────────────────────────────────────────

/** Add a new listing created by the current user. Returns the new listing id. */
export function addListing(
  data: Pick<Listing, "title" | "category" | "price" | "condition" | "deposit" | "description" | "autoPricing"> &
    Partial<Pick<Listing, "location" | "image" | "images" | "included" | "rules">>
): number {
  const store = getStore();
  const newId = store.listings.length ? Math.max(...store.listings.map((l) => l.id)) + 1 : 1;
  const { firstName, lastName, trustScore } = store.user;

  const newListing: Listing = {
    id: newId,
    badge: "New",
    rating: 0,
    reviews: 0,
    location: data.location ?? "Your City",
    trustScore,
    image: data.image ?? "",
    images: data.images ?? data.image ? [data.image!] : [],
    demand: "medium",
    deposit: data.deposit ?? 0,
    description: data.description ?? "",
    included: data.included ?? [],
    rules: data.rules ?? [],
    ownerInfo: {
      name: `${firstName} ${lastName}`,
      avatar: `${firstName[0]}${lastName[0]}`,
      trustScore,
      ownerRating: 0,
      ownerReviews: 0,
      verified: true,
      responseTime: "< 1 hr",
      member: "New",
    },
    reviewsList: [],
    ownedByUser: true,
    views: 0,
    bookings: 0,
    status: "active",
    // override with provided values
    title: data.title,
    category: data.category,
    price: data.price,
    condition: data.condition,
    autoPricing: data.autoPricing,
  };

  store.listings.push(newListing);
  saveStore(store);
  return newId;
}

/** Update any fields on an existing listing by id. */
export function updateListing(id: number, updates: Partial<Listing>): void {
  const store = getStore();
  const idx = store.listings.findIndex((l) => l.id === id);
  if (idx !== -1) {
    store.listings[idx] = { ...store.listings[idx], ...updates };
    saveStore(store);
  }
}

/** Mark a message as read. */
export function markMessageRead(id: number): void {
  const store = getStore();
  const msg = store.messages.find((m) => m.id === id);
  if (msg) {
    msg.unread = false;
    saveStore(store);
  }
}

/** Toggle a listing in/out of the user's favorites list. */
export function toggleFavorite(listingId: number): void {
  const store = getStore();
  const idx = store.favorites.indexOf(listingId);
  if (idx === -1) store.favorites.push(listingId);
  else store.favorites.splice(idx, 1);
  saveStore(store);
}

/** Mark a notification as read. */
export function markNotificationRead(id: number): void {
  const store = getStore();
  const n = store.notifications.find((n) => n.id === id);
  if (n) {
    n.read = true;
    saveStore(store);
  }
}

/** Reset store back to seed data (useful for dev/testing). */
export function resetStore(): void {
  localStorage.removeItem(STORE_KEY);
  window.dispatchEvent(new Event(STORE_EVENT));
}

// ─── React Hook ───────────────────────────────────────────────────────────────

/**
 * useStore() — returns the current store and re-renders whenever
 * any mutation (addListing, updateListing, etc.) fires the store event.
 */
export function useStore(): Store {
  const [store, setStore] = useState<Store>(getStore);

  useEffect(() => {
    const handler = () => setStore(getStore());
    window.addEventListener(STORE_EVENT, handler);
    return () => window.removeEventListener(STORE_EVENT, handler);
  }, []);

  return store;
}
