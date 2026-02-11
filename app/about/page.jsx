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

    // signIn returns a promise when redirect: false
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

    // successful
    router.push("/dashboard");
  }

  function oauthSignIn(provider) {
    // provider: 'google' or 'github'
    signIn(provider);
  }

  return (
    <div>
    <div>Hey this is a about page</div>
    </div>
  );
}
