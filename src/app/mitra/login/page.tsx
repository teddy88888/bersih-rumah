"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { LockKeyhole, Mail } from "lucide-react";

export default function MitraLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (loginError || !data.user) {
      setError(loginError?.message || "Login gagal.");
      setLoading(false);
      return;
    }

    const { data: mitra, error: mitraError } = await supabase
      .from("mitra")
      .select("id")
      .eq("auth_user_id", data.user.id)
      .eq("status_aktif", true)
      .maybeSingle();

    if (mitraError || !mitra) {
      await supabase.auth.signOut();
      setError("Profil mitra tidak ditemukan. Silakan hubungi admin.");
      setLoading(false);
      return;
    }

    const { data: statusMitra } = await supabase
      .from("mitra")
      .select("status_pendaftaran, status_aktif")
      .eq("auth_user_id", data.user.id)
      .maybeSingle();

    if (!statusMitra || statusMitra.status_pendaftaran === "menunggu") {
      await supabase.auth.signOut();
      setError(
        "Pendaftaran Anda sedang menunggu persetujuan admin BersihRumah.",
      );
      setLoading(false);
      return;
    }

    if (
      statusMitra.status_pendaftaran === "ditolak" ||
      !statusMitra.status_aktif
    ) {
      await supabase.auth.signOut();
      setError(
        "Pendaftaran Anda belum disetujui atau akun belum aktif. Silakan hubungi admin.",
      );
      setLoading(false);
      return;
    }

    router.replace("/mitra/dashboard");

    router.replace("/mitra/dashboard");
  }

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white border rounded-2xl shadow-sm p-7">
        <div className="text-center mb-7">
          <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl font-bold">
            B
          </div>

          <h1 className="text-2xl font-bold text-slate-900">Login Mitra</h1>

          <p className="text-sm text-slate-500 mt-2">
            BersihRumah — Portal Mitra
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>

            <div className="flex items-center border rounded-lg px-3">
              <Mail size={18} className="text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukkan email"
                className="w-full px-3 py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>

            <div className="flex items-center border rounded-lg px-3">
              <LockKeyhole size={18} className="text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full px-3 py-3 outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold rounded-lg py-3"
          >
            {loading ? "Memeriksa akun..." : "Masuk"}
          </button>
        </form>

        <div className="text-center mt-6 border-t pt-5">
          <p className="text-sm text-slate-600">Belum punya akun mitra?</p>

          <Link
            href="/mitra/daftar"
            className="inline-block mt-2 font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
          >
            Daftar Jadi Mitra
          </Link>
        </div>

        <p className="text-center text-sm text-slate-500 mt-5">
          <Link href="/" className="text-emerald-700 hover:underline">
            Kembali ke website BersihRumah
          </Link>
        </p>
      </div>
    </main>
  );
}
