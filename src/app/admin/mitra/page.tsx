"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabaseAdmin as supabase } from "@/lib/supabase";
import {
  ArrowLeft,
  Users,
  UserPlus,
  LoaderCircle,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";

type Mitra = {
  id: string;
  nama: string;
  nomor_whatsapp: string;
  area_layanan: string[];
  status_aktif: boolean;
  status_pendaftaran: string;
  auth_user_id: string | null;
  created_at: string;
};

export default function AdminMitraPage() {
  const router = useRouter();

  const [mitra, setMitra] = useState<Mitra[]>([]);
  const [nama, setNama] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [area, setArea] = useState("");
  const [aktif, setAktif] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    async function checkAdmin() {
      const { data } = await supabase.auth.getUser();

      if (!data.user || data.user.app_metadata?.role !== "admin") {
        router.replace("/admin/login");
        return;
      }

      await loadMitra();
    }

    checkAdmin();
  }, [router]);

  async function loadMitra() {
    setLoading(true);

    const { data, error } = await supabase
      .from("mitra")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setErrorMessage(error.message);
    } else {
      setMitra((data ?? []) as Mitra[]);
    }

    setLoading(false);
  }

  const calonMitra = mitra.filter(
    (item) => item.status_pendaftaran === "menunggu",
  );

  const mitraTerdaftar = mitra.filter(
    (item) => item.status_pendaftaran !== "menunggu",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const areas = area
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    if (areas.length === 0) {
      setErrorMessage("Masukkan minimal satu area layanan.");
      return;
    }

    setSaving(true);

    const { error } = await supabase.from("mitra").insert({
      nama: nama.trim(),
      nomor_whatsapp: whatsapp.trim(),
      area_layanan: areas,
      status_aktif: aktif,
      status_pendaftaran: aktif ? "disetujui" : "menunggu",
    });

    if (error) {
      setErrorMessage(`Gagal menambahkan mitra: ${error.message}`);
    } else {
      setSuccessMessage("Mitra berhasil ditambahkan.");
      setNama("");
      setWhatsapp("");
      setArea("");
      setAktif(true);
      await loadMitra();
    }

    setSaving(false);
  }

  async function prosesPendaftaran(
    item: Mitra,
    keputusan: "disetujui" | "ditolak",
  ) {
    setErrorMessage("");
    setSuccessMessage("");
    setProcessingId(item.id);

    const { error } = await supabase
      .from("mitra")
      .update({
        status_pendaftaran: keputusan,
        status_aktif: keputusan === "disetujui",
      })
      .eq("id", item.id);

    if (error) {
      setErrorMessage(`Gagal memproses pendaftaran: ${error.message}`);
    } else {
      setSuccessMessage(
        keputusan === "disetujui"
          ? `${item.nama} berhasil disetujui dan diaktifkan.`
          : `Pendaftaran ${item.nama} telah ditolak.`,
      );
      await loadMitra();
    }

    setProcessingId(null);
  }

  async function toggleStatus(item: Mitra) {
    if (item.status_pendaftaran !== "disetujui") {
      setErrorMessage("Pendaftaran mitra harus disetujui terlebih dahulu.");
      return;
    }

    setErrorMessage("");
    setSuccessMessage("");

    const { error } = await supabase
      .from("mitra")
      .update({ status_aktif: !item.status_aktif })
      .eq("id", item.id);

    if (error) {
      setErrorMessage(`Gagal mengubah status: ${error.message}`);
      return;
    }

    setSuccessMessage("Status mitra berhasil diperbarui.");
    await loadMitra();
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/admin/dashboard"
              className="mb-3 inline-flex items-center gap-2 text-sm text-green-700 hover:underline"
            >
              <ArrowLeft size={16} />
              Kembali ke Dashboard
            </Link>

            <h1 className="text-3xl font-bold text-gray-900">Kelola Mitra</h1>
            <p className="mt-2 text-gray-600">
              Kelola pendaftaran dan mitra kebersihan BersihRumah.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-full border border-gray-300 px-5 py-2 text-sm font-semibold hover:bg-white"
          >
            Keluar
          </button>
        </header>

        {errorMessage && (
          <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className="mb-5 rounded-xl bg-green-50 p-4 text-sm text-green-700">
            {successMessage}
          </div>
        )}

        {/* PENDAFTARAN MENUNGGU */}
        <section className="mb-8 rounded-2xl border border-amber-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Clock className="text-amber-600" size={25} />
              <h2 className="text-xl font-bold">Menunggu Persetujuan</h2>
            </div>

            <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-700">
              {calonMitra.length} Pendaftar
            </span>
          </div>

          {loading ? (
            <p className="text-gray-500">Memuat pendaftaran...</p>
          ) : calonMitra.length === 0 ? (
            <p className="rounded-xl bg-gray-50 p-6 text-center text-gray-500">
              Tidak ada pendaftaran yang menunggu persetujuan.
            </p>
          ) : (
            <div className="space-y-4">
              {calonMitra.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-amber-200 p-5"
                >
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                      <h3 className="font-bold text-gray-900">{item.nama}</h3>
                      <p className="mt-1 text-sm text-gray-600">
                        WhatsApp: {item.nomor_whatsapp}
                      </p>
                      <p className="mt-1 text-sm text-gray-600">
                        Area: {item.area_layanan?.join(", ") || "-"}
                      </p>
                      <span className="mt-3 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                        Menunggu Persetujuan
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        disabled={processingId === item.id}
                        onClick={() => prosesPendaftaran(item, "disetujui")}
                        className="flex items-center gap-2 rounded-full bg-green-700 px-5 py-2 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-50"
                      >
                        {processingId === item.id ? (
                          <LoaderCircle size={16} className="animate-spin" />
                        ) : (
                          <CheckCircle size={16} />
                        )}
                        Setujui
                      </button>

                      <button
                        disabled={processingId === item.id}
                        onClick={() => prosesPendaftaran(item, "ditolak")}
                        className="flex items-center gap-2 rounded-full border border-red-300 px-5 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                      >
                        <XCircle size={16} />
                        Tolak
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* TAMBAH MITRA */}
        <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <UserPlus className="text-green-700" size={24} />
            <h2 className="text-xl font-bold">Tambah Mitra Baru</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Nama mitra *
                </label>
                <input
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Nama lengkap mitra"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Nomor WhatsApp *
                </label>
                <input
                  required
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="62812xxxxxxxx"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Area layanan *
              </label>
              <input
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="Bekasi Timur, Bekasi Barat, Rawalumbu"
                className="w-full rounded-xl border border-gray-300 px-4 py-3"
              />
              <p className="mt-2 text-xs text-gray-500">
                Pisahkan beberapa area dengan tanda koma.
              </p>
            </div>

            <label className="flex items-center gap-3 text-sm font-medium">
              <input
                type="checkbox"
                checked={aktif}
                onChange={(e) => setAktif(e.target.checked)}
                className="h-4 w-4 accent-green-600"
              />
              Mitra aktif dan dapat menerima penugasan
            </label>

            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-full bg-green-700 px-7 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-60"
            >
              {saving ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Menyimpan...
                </>
              ) : (
                "Simpan Mitra"
              )}
            </button>
          </form>
        </section>

        {/* DAFTAR MITRA */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <Users className="text-green-700" size={24} />
            <h2 className="text-xl font-bold">
              Daftar Mitra ({mitraTerdaftar.length})
            </h2>
          </div>

          {loading ? (
            <p className="text-gray-500">Memuat data mitra...</p>
          ) : mitraTerdaftar.length === 0 ? (
            <p className="rounded-xl bg-gray-50 p-6 text-center text-gray-500">
              Belum ada mitra yang diproses.
            </p>
          ) : (
            <div className="space-y-4">
              {mitraTerdaftar.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 p-5 md:flex-row md:items-center"
                >
                  <div>
                    <h3 className="font-bold text-gray-900">{item.nama}</h3>
                    <p className="mt-1 text-sm text-gray-600">
                      WhatsApp: {item.nomor_whatsapp}
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      Area: {item.area_layanan?.join(", ") || "-"}
                    </p>
                    <span className="mt-3 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                      {item.status_pendaftaran === "disetujui"
                        ? "Disetujui"
                        : "Ditolak"}
                    </span>
                    <span
                      className={`ml-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                        item.status_aktif
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {item.status_aktif ? "Aktif" : "Nonaktif"}
                    </span>
                  </div>

                  {item.status_pendaftaran === "disetujui" && (
                    <button
                      onClick={() => toggleStatus(item)}
                      className="rounded-full border border-gray-300 px-5 py-2 text-sm font-semibold hover:bg-gray-50"
                    >
                      {item.status_aktif ? "Nonaktifkan" : "Aktifkan"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
