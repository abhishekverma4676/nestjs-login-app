// app/(auth)/login/page.js
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleCredentials(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);

    const res = await signIn("credentials", {
      redirect: false,
      email: form.email,
      password: form.password,
    });

    setLoading(false);

    if (res?.error) {
      setErr("Invalid credentials");
      return;
    }

    router.push("/dashboard");
  }

  async function oauthSignIn(provider) {
    // ✅ Add callbackUrl to fix GET redirect issues
    await signIn(provider, { callbackUrl: "/dashboard" });
  }

  return (
    <div style={{ padding: 24 }}>
      <h2>Login</h2>

      <form
        onSubmit={handleCredentials}
        style={{ display: "grid", gap: 8, maxWidth: 420 }}
      >
        <input
          required
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          required
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button disabled={loading} type="submit">
          {loading ? "Signing..." : "Sign in"}
        </button>
      </form>

      <div style={{ marginTop: 12 }}>
        <button
          onClick={() => oauthSignIn("google")}
          style={{ marginRight: 8 }}
        >
          Continue with Google
        </button>

        <button onClick={() => oauthSignIn("github")}>
          Continue with GitHub
        </button>
      </div>

      {err && <p style={{ color: "red" }}>{err}</p>}

      <p style={{ marginTop: 12 }}>
        New here?{" "}
        <a href="/register" style={{ color: "blue", textDecoration: "underline" }}>
          Create account
        </a>
      </p>
    </div>
  );
}
