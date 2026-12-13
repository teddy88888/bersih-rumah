"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { UserRound, Mail, LockKeyhole, Phone, MapPin } from "lucide-react";

export default function MitraDaftarPage() {
  const [nama, setNama] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [area, setArea] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleDaftar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const areaLayanan = area
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    if (areaLayanan.length === 0) {
      setError("Masukkan minimal satu area layanan.");
      setLoading(false);
      return;
    }

    const { error: daftarError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          nama: nama.trim(),
          nomor_whatsapp: whatsapp.trim(),
          area_layanan: areaLayanan,
        },
      },
    });

    if (daftarError) {
      setError(daftarError.message);
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
  }

  const inputClass =
    "w-full rounded-lg border px-3 py-3 outline-none focus:border-emerald-500";

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg bg-white border rounded-2xl shadow-sm p-7">
        <div className="text-center mb-7">
          <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl font-bold">
            B
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Pendaftaran Mitra
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Bergabung bersama BersihRumah
          </p>
        </div>

        {success ? (
          <div className="rounded-xl bg-emerald-50 p-5 text-center">
            <h2 className="text-lg font-bold text-emerald-800">
              Pendaftaran Berhasil!
            </h2>
            <p className="mt-3 text-sm text-emerald-700">
              Data pendaftaran Anda sudah dikirim. Silakan periksa email untuk
              verifikasi jika diminta. Akun Anda akan menunggu persetujuan admin
              sebelum dapat digunakan.
            </p>
            <Link
              href="/mitra/login"
              className="inline-block mt-5 rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
            >
              Kembali ke Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleDaftar} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Nama Lengkap
              </label>
              <div className="flex items-center gap-2">
                <UserRound size={18} className="text-slate-400" />
                <input
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Nama lengkap"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Nomor WhatsApp
              </label>
              <div className="flex items-center gap-2">
                <Phone size={18} className="text-slate-400" />
                <input
                  required
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-slate-400" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="flex items-center gap-2">
                <LockKeyhole size={18} className="text-slate-400" />
                <input
                  required
                  type="password"
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Area Layanan
              </label>
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-slate-400" />
                <input
                  required
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="Contoh: Bekasi, Jatiasih, Pondok Gede"
                  className={inputClass}
                />
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Pisahkan beberapa area dengan tanda koma.
              </p>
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
              {loading ? "Mengirim Pendaftaran..." : "Daftar Sekarang"}
            </button>
          </form>
        )}

        <p className="text-center text-sm text-slate-500 mt-6">
          Sudah punya akun?{" "}
          <Link
            href="/mitra/login"
            className="font-semibold text-emerald-700 hover:underline"
          >
            Login Mitra
          </Link>
        </p>
      </div>
    </main>
  );
}
