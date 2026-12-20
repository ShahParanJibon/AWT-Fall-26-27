
"use client";

import { useState } from "react";
import { events, categories } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter(
          (event) => event.category === selectedCategory
        );

  return (
    <main className="mx-auto max-w-7xl px-5 py-10">
      <section className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Explore Events
        </h1>

        <p className="mt-2 text-gray-600">
          Discover all the exciting events at AIUB Tech Fest 2026.
        </p>
      </section>

      {/* Category Filter Buttons */}
      <section className="mb-8 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-lg px-5 py-2 font-medium transition ${
              selectedCategory === category
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {category}
          </button>
        ))}
      </section>

      {/* Events Grid */}
      <section>
        <p className="mb-5 text-sm text-gray-600">
          Showing {filteredEvents.length} events
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <p className="py-10 text-center text-gray-500">
            No events found.
          </p>
        )}
      </section>
    </main>
  );
}
