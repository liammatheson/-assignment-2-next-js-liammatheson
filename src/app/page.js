import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
        <div>
          
          <h1>
            Job Application Tracker
          </h1>
          <p>
            Welcome! This app will help you manage your job application
          </p>
          <Link href="/jobs">Jobs</Link>
          <Link href="/jobs">Jobs</Link>
        </div>
  );
}
