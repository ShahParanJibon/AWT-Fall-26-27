
import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function HomePage() {

  const totalEvents = events.length;

  const totalSeats = events.reduce(
    (total, event) => total + event.seats,
    0
  );

  const availableSeats = events.reduce(
    (total, event) => total + (event.seats - event.booked),
    0
  );

  return (
    <main className="mx-auto max-w-7xl px-5 py-10">

      {/* Hero Banner */}
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-10 text-white">

        <h1 className="text-4xl font-bold md:text-5xl">
          AIUB Tech Fest 2026
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-blue-100">
          Explore exciting coding competitions, workshops,
          and innovative project showcases.
        </p>

        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 hover:bg-blue-100"
        >
          Register Now
        </Link>

      </section>

      {/* Statistics */}
      <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">

        <div className="rounded-xl border bg-white p-6 shadow">
          <p className="text-gray-500">Total Events</p>
          <h2 className="mt-2 text-3xl font-bold">
            {totalEvents}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow">
          <p className="text-gray-500">Total Seats</p>
          <h2 className="mt-2 text-3xl font-bold">
            {totalSeats}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow">
          <p className="text-gray-500">Available Seats</p>
          <h2 className="mt-2 text-3xl font-bold">
            {availableSeats}
          </h2>
        </div>

      </section>

      {/* Featured Events */}
      <section className="mt-12">

        <div className="mb-6 flex items-center justify-between">

          <h2 className="text-3xl font-bold text-gray-900">
            Featured Events
          </h2>

          <Link
            href="/techfest/events"
            className="font-semibold text-blue-600 hover:text-blue-800"
          >
            View All Events →
          </Link>

        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {events.slice(0, 3).map((event) => (
            <EventCard
              key={event.id}
              event={event}
            />
          ))}

        </div>

      </section>

    </main>
  );
}
