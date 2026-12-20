
"use client";

import { useState } from "react";
import { events } from "../data";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    studentId: "",
    event: "",
  });

  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    studentId: "",
    event: "",
  });

  const [success, setSuccess] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSuccess(false);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors = {
      fullName: "",
      email: "",
      studentId: "",
      event: "",
    };

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!formData.studentId.trim()) {
      newErrors.studentId = "Student ID is required.";
    }

    if (!formData.event) {
      newErrors.event = "Please select an event.";
    }

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some(
      (error) => error !== ""
    );

    if (!hasErrors) {
      setSuccess(true);
      setFormData({
        fullName: "",
        email: "",
        studentId: "",
        event: "",
      });
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <div className="rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-center text-3xl font-bold text-gray-900">
          Event Registration
        </h1>

        <p className="mt-2 text-center text-gray-600">
          Register for your favorite AIUB Tech Fest event.
        </p>

        {success && (
          <div className="mt-6 rounded-lg bg-green-100 p-4 text-center font-medium text-green-700">
            Registration successful! Thank you for registering.
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />

            {errors.fullName && (
              <p className="mt-1 text-sm text-red-600">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />

            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Student ID
            </label>

            <input
              type="text"
              name="studentId"
              value={formData.studentId}
              onChange={handleChange}
              placeholder="Enter your student ID"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />

            {errors.studentId && (
              <p className="mt-1 text-sm text-red-600">
                {errors.studentId}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Select Event
            </label>

            <select
              name="event"
              value={formData.event}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            >
              <option value="">Choose an event</option>

              {events.map((event) => (
                <option key={event.id} value={event.title}>
                  {event.title}
                </option>
              ))}
            </select>

            {errors.event && (
              <p className="mt-1 text-sm text-red-600">
                {errors.event}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
          >
            Submit Registration
          </button>
        </form>
      </div>
    </main>
  );
}
