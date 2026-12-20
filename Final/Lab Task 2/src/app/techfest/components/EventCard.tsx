
import Link from "next/link";
import type { Event } from "../data";

import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type EventCardProps = {
  event: Event;
};

export default function EventCard({ event }: EventCardProps) {
  const isFull = event.booked >= event.seats;

  return (
    <div className="rounded-xl border bg-white p-5 shadow hover:shadow-xl">

      {/* Category */}
      <CategoryBadge category={event.category} />

      {/* Event title */}
      <h2 className="mt-4 text-xl font-bold text-gray-900">
        {event.title}
      </h2>

      {/* Date and venue */}
      <p className="mt-2 text-sm text-gray-600">
        Date: {event.date}
      </p>

      <p className="mt-1 text-sm text-gray-600">
        Venue: {event.venue}
      </p>

      {/* Seats bar */}
      <SeatsBar
        booked={event.booked}
        seats={event.seats}
      />

      {/* Book button */}
      <div className="mt-5">

        {isFull ? (
          <button
            disabled
            className="w-full rounded-lg bg-gray-300 px-4 py-2 text-gray-600 disabled:cursor-not-allowed"
          >
            Sold out
          </button>
        ) : (
          <Link
            href={`/techfest/register?event=${encodeURIComponent(event.title)}`}
            className="block w-full rounded-lg bg-blue-600 px-4 py-2 text-center text-white hover:bg-blue-700"
          >
            Book now
          </Link>
        )}

      </div>
    </div>
  );
}
