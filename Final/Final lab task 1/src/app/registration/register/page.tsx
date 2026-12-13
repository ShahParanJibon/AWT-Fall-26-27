
"use client";

import { useState } from "react";
import {
  Course,
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
} from "../data";

// Component 1: CourseRow
function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (code: string) => void;
}) {
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.enrolled}/{MAX_SEATS}</td>
      <td>
        {course.enrolled === MAX_SEATS
          ? "FULL"
          : `${MAX_SEATS - course.enrolled} seats left`}
      </td>
      <td>
        <button onClick={() => onTake(course.code)}>
          Take
        </button>
      </td>
    </tr>
  );
}

// Component 2: RegisteredList
function RegisteredList({
  registered,
  onDrop,
}: {
  registered: Course[];
  onDrop: (code: string) => void;
}) {
  const totalCredits = registered.reduce(
    (sum, course) => sum + course.credits,
    0
  );

  return (
    <div>
      <h2>Registered Courses</h2>

      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        <ul>
          {registered.map((course) => (
            <li key={course.code}>
              {course.code} - {course.name} ({course.credits} credits)

              <button onClick={() => onDrop(course.code)}>
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}

      <h3>
        Total credits: {totalCredits} / {MAX_CREDITS}
      </h3>
    </div>
  );
}

// Main Register Page
export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);

  const [registered, setRegistered] = useState<Course[]>([]);

  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);

  const totalCredits = registered.reduce(
    (sum, course) => sum + course.credits,
    0
  );

  // TAKE COURSE
  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);

    if (!course) return;

    // 1. Duplicate Check
    if (registered.some((c) => c.code === code)) {
      setMessage({
        text: `You have already taken ${course.code}.`,
        type: "error",
      });
      return;
    }

    // 2. Prerequisite Check
    const missingPrereq = course.prereq.find(
      (p) => !student.completed.includes(p)
    );

    if (missingPrereq) {
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missingPrereq}.`,
        type: "error",
      });
      return;
    }

    // 3. Seat Limit Check
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${course.code} is FULL (40/40).`,
        type: "error",
      });
      return;
    }

    // 4. Credit Limit Check
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is 17 (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // All checks passed
    setRegistered((prev) => [...prev, course]);

    setCourses((prev) =>
      prev.map((c) =>
        c.code === code
          ? { ...c, enrolled: c.enrolled + 1 }
          : c
      )
    );

    setMessage({
      text: `${course.code} registered successfully.`,
      type: "success",
    });
  }

  // DROP COURSE
  function handleDrop(code: string) {
    const course = registered.find((c) => c.code === code);

    if (!course) return;

    setRegistered((prev) =>
      prev.filter((c) => c.code !== code)
    );

    setCourses((prev) =>
      prev.map((c) =>
        c.code === code
          ? { ...c, enrolled: c.enrolled - 1 }
          : c
      )
    );

    setMessage({
      text: `${course.code} dropped successfully.`,
      type: "success",
    });
  }

  return (
    <div>
      <h1>Course Registration</h1>

      <h2>Student: {student.name}</h2>
      <p>Student ID: {student.id}</p>

      <h2>Available Courses</h2>

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Code</th>
            <th>Course Name</th>
            <th>Credits</th>
            <th>Seats</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((course) => (
            <CourseRow
              key={course.code}
              course={course}
              onTake={handleTake}
            />
          ))}
        </tbody>
      </table>

      {/* Latest Message */}
      {message && (
        <p
          style={{
            color: message.type === "success" ? "green" : "red",
            fontWeight: "bold",
            marginTop: "20px",
          }}
        >
          {message.text}
        </p>
      )}

      {/* Registered Courses */}
      <RegisteredList
        registered={registered}
        onDrop={handleDrop}
      />
    </div>
  );
}
