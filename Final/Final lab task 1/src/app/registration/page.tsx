
import Link from "next/link";
import { student } from "./data";

export default function RegistrationHome() {
  return (
    <div>
      <h1>AIUB Course Registration System</h1>

      <h2>Welcome, {student.name}</h2>

      <p>Student ID: {student.id}</p>

      <h3>Completed Courses</h3>

      <ul>
        {student.completed.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ul>

      <h3>Registration Rules</h3>

      <ol>
        <li>No duplicate course registration.</li>
        <li>All prerequisites must be completed.</li>
        <li>Maximum 40 students per course.</li>
        <li>Maximum 17 registered credits.</li>
      </ol>

      <Link href="/registration/register">
        <button>Start Registration</button>
      </Link>
    </div>
  );
}
