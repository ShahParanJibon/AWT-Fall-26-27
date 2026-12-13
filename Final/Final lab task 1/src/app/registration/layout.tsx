
import Link from "next/link";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <nav className="flex items-center justify-between bg-blue-900 px-8 py-4 text-white">
        <h1 className="text-xl font-bold">
          AIUB Registration
        </h1>

        <div className="flex items-center gap-6">
          <Link href="/registration" className="hover:text-yellow-300">
            Home
          </Link>
            <br />
          <Link href="/registration/courses" className="hover:text-yellow-300">
            Courses
          </Link>
          <br/>  
          <Link
            href="/registration/courses/CSC-2211"
            className="hover:text-yellow-300"
          >
            Course Details
          </Link>
          <br />
          <Link href="/registration/register" className="hover:text-yellow-300">
            Register
          </Link>
        </div>
      </nav>

      {children}
    </>
  );
}
