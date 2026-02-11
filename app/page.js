// app/page.js
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Welcome — NextAuth Auth System</h1>
      <p>
        <Link href="/login">Login</Link> or <Link href="/register">Register</Link>
      </p>
      <p>
        After login, go to <Link href="/dashboard">Dashboard</Link>
      </p>
    </div>
  );
}
