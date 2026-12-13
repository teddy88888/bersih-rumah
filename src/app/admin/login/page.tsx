"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseAdmin as supabase } from "@/lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setErrorMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    console.log("LOGIN ERROR:", error);
    console.log("ADMIN METADATA:", data.user?.app_metadata);

    if (error) {
      setErrorMessage("Email atau password salah.");
      setLoading(false);
      return;
    }

    const role = data.user?.app_metadata?.role;

    if (role !== "admin") {
      await supabase.auth.signOut();

      setErrorMessage(
        "Akun berhasil login, tetapi belum memiliki akses Admin.",
      );

      setLoading(false);
      return;
    }

    router.push("/admin/dashboard");
  }

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-white border rounded-2xl p-8 shadow-sm space-y-5"
      >
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Admin BersihRumah
          </h1>

          <p className="text-slate-500 mt-2">Login untuk mengelola pesanan</p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Email Admin</label>

          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-xl px-4 py-3"
            placeholder="Email Admin"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Password</label>

          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-xl px-4 py-3"
            placeholder="Password Admin"
          />
        </div>

        {errorMessage && (
          <p className="text-sm text-red-600 bg-red-50 rounded-lg p-3">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl py-3 disabled:opacity-60"
        >
          {loading ? "Memeriksa login..." : "Masuk sebagai Admin"}
        </button>
      </form>
    </main>
  );
}
