
import { initialCourses } from "../../data";
import { notFound } from "next/navigation";
export const instant = false;

export default async function CourseDetails({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find(
    (c) => c.code.replace(" ", "-") === code
  );

  if (!course) {
    notFound();
  }

  const missingPrerequisites = course.prereq.filter(
    (prereq) => !["CSC 1102", "CSC 1203", "MAT 1102"].includes(prereq)
  );

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Course Details</h1>

      <div className="space-y-3 rounded-lg border p-6">
        <h2 className="text-2xl font-semibold">{course.name}</h2>

        <p><strong>Course Code:</strong> {course.code}</p>
        <p><strong>Credits:</strong> {course.credits}</p>
        <p><strong>Enrolled:</strong> {course.enrolled}/40</p>

        <p>
          <strong>Prerequisites:</strong>{" "}
          {course.prereq.length > 0
            ? course.prereq.join(", ")
            : "None"}
        </p>

        <p>
          <strong>Eligibility:</strong>{" "}
          {missingPrerequisites.length === 0
            ? "Eligible"
            : `Not eligible: missing ${missingPrerequisites.join(", ")}`}
        </p>

        <p>
          <strong>Available Seats:</strong>{" "}
          {40 - course.enrolled}
        </p>
      </div>
    </main>
  );
}
