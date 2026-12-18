"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

import { apiFetch, ApiClientError } from "@/lib/api";
import type { Booking, CateringPackage } from "@/lib/catering-types";

const eventTypes = [
  "Wedding",
  "Corporate Event",
  "Birthday Party",
  "Family Gathering",
  "Outdoor Event",
  "Other",
];

type FieldErrors = {
  eventType?: string;
  eventDate?: string;
  eventLocation?: string;
  guestCount?: string;
};

export function BookingForm({ pkg }: { pkg: CateringPackage }) {
  const [eventType, setEventType] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [guestCount, setGuestCount] = useState(String(pkg.minGuests));
  const [specialRequirements, setSpecialRequirements] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const today = new Date().toISOString().split("T")[0];
  const guests = Number(guestCount);
  const estimatedTotal = Number.isFinite(guests) && guests > 0 ? pkg.pricePerPerson * guests : 0;

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!eventType) next.eventType = "Please select an event type.";
    if (!eventDate) next.eventDate = "Event date is required.";
    else if (eventDate < today) next.eventDate = "Event date cannot be in the past.";
    if (!eventLocation.trim()) next.eventLocation = "Event location is required.";
    if (!Number.isInteger(guests) || guests < pkg.minGuests) {
      next.guestCount = `Minimum ${pkg.minGuests} guests required for this package.`;
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      // Price/total pathai na - backend nijei package theke calculate kore.
      const response = await apiFetch<Booking>("/bookings", {
        method: "POST",
        body: {
          packageId: pkg._id,
          eventType,
          eventDate,
          eventLocation: eventLocation.trim(),
          guestCount: guests,
          specialRequirements: specialRequirements.trim() || undefined,
        },
      });
      setCreatedBooking(response.data);
      toast.success("Booking request submitted successfully");
    } catch (caught) {
      const message =
        caught instanceof ApiClientError ? caught.message : "Could not submit your booking.";
      setFormError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (createdBooking) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <CheckCircle2 className="size-8 text-emerald-700" aria-hidden="true" />
        <div>
          <p className="text-sm font-semibold text-emerald-900">Booking request submitted!</p>
          <p className="mt-1 text-xs text-emerald-800">
            Reference #{createdBooking._id.slice(-8).toUpperCase()} · Total ৳
            {createdBooking.totalAmount.toLocaleString()} · Status: Pending
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/dashboard/customer/bookings/${createdBooking._id}`}
            className="rounded-full bg-emerald-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            View Booking
          </Link>
          <Link
            href="/dashboard/customer/bookings"
            className="rounded-full border border-emerald-300 px-4 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
          >
            My Bookings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Selected package summary */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-stone-900">{pkg.name}</p>
          <p className="text-xs text-stone-500">{pkg.category} · Min {pkg.minGuests} guests</p>
        </div>
        <p className="shrink-0 text-sm font-semibold text-emerald-900">
          ৳{pkg.pricePerPerson.toLocaleString()}
          <span className="text-xs font-normal text-stone-400"> /person</span>
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          Event type *
          <select
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            aria-invalid={Boolean(errors.eventType)}
            className="h-10 rounded-lg border border-stone-300 bg-white px-3 text-sm font-normal outline-none focus:border-emerald-700"
          >
            <option value="">Select event type</option>
            {eventTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.eventType && <span className="text-xs font-normal text-red-600">{errors.eventType}</span>}
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          Event date *
          <input
            type="date"
            value={eventDate}
            min={today}
            onChange={(e) => setEventDate(e.target.value)}
            aria-invalid={Boolean(errors.eventDate)}
            className="h-10 rounded-lg border border-stone-300 bg-white px-3 text-sm font-normal outline-none focus:border-emerald-700"
          />
          {errors.eventDate && <span className="text-xs font-normal text-red-600">{errors.eventDate}</span>}
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          Event location *
          <input
            type="text"
            value={eventLocation}
            onChange={(e) => setEventLocation(e.target.value)}
            placeholder="Venue, area, city"
            aria-invalid={Boolean(errors.eventLocation)}
            className="h-10 rounded-lg border border-stone-300 bg-white px-3 text-sm font-normal outline-none focus:border-emerald-700"
          />
          {errors.eventLocation && (
            <span className="text-xs font-normal text-red-600">{errors.eventLocation}</span>
          )}
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          Number of guests *
          <input
            type="number"
            min={pkg.minGuests}
            value={guestCount}
            onChange={(e) => setGuestCount(e.target.value)}
            aria-invalid={Boolean(errors.guestCount)}
            className="h-10 rounded-lg border border-stone-300 bg-white px-3 text-sm font-normal outline-none focus:border-emerald-700"
          />
          {errors.guestCount && (
            <span className="text-xs font-normal text-red-600">{errors.guestCount}</span>
          )}
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
        Special requirements
        <textarea
          value={specialRequirements}
          onChange={(e) => setSpecialRequirements(e.target.value)}
          rows={3}
          maxLength={1000}
          placeholder="Allergies, dietary needs, decoration requests..."
          className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-emerald-700"
        />
      </label>

      {/* Estimation only - final price backend theke ashe. */}
      <div className="rounded-xl bg-stone-50 p-4 text-sm text-stone-600">
        Estimated total:{" "}
        <span className="font-semibold text-emerald-900">৳{estimatedTotal.toLocaleString()}</span>{" "}
        <span className="text-xs text-stone-400">
          ({pkg.pricePerPerson} × {Number.isFinite(guests) ? guests : 0} guests)
        </span>
        <p className="mt-1 text-[11px] text-stone-400">
          The final amount is calculated securely by the server when you submit.
        </p>
      </div>

      {formError && (
        <p className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700" role="alert">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="h-11 w-full cursor-pointer rounded-full bg-emerald-900 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Submitting request..." : "Submit Booking Request"}
      </button>
    </form>
  );
}
