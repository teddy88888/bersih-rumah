"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
  LogOut,
  RefreshCw,
  MapPin,
  CalendarDays,
  CheckCircle,
  XCircle,
  MessageCircle,
} from "lucide-react";

type Mitra = {
  id: string;
  nama: string;
  nomor_whatsapp: string;
};

type Order = {
  id: string;
  nama_pelanggan: string;
  nomor_whatsapp: string;
  paket: string;
  harga: number;
  tanggal_pemesanan: string;
  jam_pemesanan: string;
  alamat: string;
  link_lokasi: string | null;
  area_rumah: string[];
  catatan: string | null;
  status: string;
  status_penugasan: string;
};

export default function MitraDashboardPage() {
  const router = useRouter();

  const [mitra, setMitra] = useState<Mitra | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [responding, setResponding] = useState<string | null>(null);

  // Memuat data mitra dan pekerjaan
  async function loadTasks(): Promise<Mitra | null> {
    setLoading(true);
    setMessage("");

    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError || !userData.user) {
      router.replace("/mitra/login");
      setLoading(false);
      return null;
    }

    const { data: mitraData, error: mitraError } = await supabase
      .from("mitra")
      .select("id,nama,nomor_whatsapp")
      .eq("auth_user_id", userData.user.id)
      .eq("status_aktif", true)
      .maybeSingle();

    if (mitraError || !mitraData) {
      console.error(
        "PEMERIKSAAN MITRA GAGAL:",
        JSON.stringify(
          {
            userId: userData.user.id,
            mitraId: mitraData?.id ?? null,
            errorMessage: mitraError?.message ?? null,
            errorCode: mitraError?.code ?? null,
            errorDetails: mitraError?.details ?? null,
            errorHint: mitraError?.hint ?? null,
          },
          null,
          2,
        ),
      );

      setMessage("Akun mitra gagal ditemukan. Silakan hubungi admin.");

      setLoading(false);
      return null;
    }

    setMitra(mitraData as Mitra);

    await refreshAssignedOrders(mitraData.id);

    setLoading(false);
    return mitraData as Mitra;
  }

  // Memuat ulang daftar pekerjaan berdasarkan ID mitra
  async function refreshAssignedOrders(mitraId: string) {
    const { data, error } = await supabase
      .from("pemesanan")
      .select(
        "id,nama_pelanggan,nomor_whatsapp,paket,harga,tanggal_pemesanan,jam_pemesanan,alamat,link_lokasi,area_rumah,catatan,status,status_penugasan",
      )
      .eq("mitra_id", mitraId)
      .order("tanggal_pemesanan", { ascending: true });

    if (error) {
  console.error(
    "GAGAL MEMPERBARUI PEKERJAAN:",
    JSON.stringify(
      {
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint,
      },
      null,
      2,
    ),
  );

  return;
}

    setOrders((data ?? []) as Order[]);
  }

  // Memuat data awal dan mengaktifkan realtime
  useEffect(() => {
    let channel: ReturnType<typeof supabase.channel> | null = null;
    let cancelled = false;

    async function initializeDashboard() {
      const mitraData = await loadTasks();

      if (!mitraData || cancelled) return;

      channel = supabase
        .channel(`mitra-pemesanan-${mitraData.id}-${Date.now()}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "pemesanan",
          },
          () => {
            if (!cancelled) {
              void refreshAssignedOrders(mitraData.id);
            }
          },
        )
        .subscribe((status) => {
          console.log("Status realtime mitra:", status);
        });
    }

    void initializeDashboard();

    return () => {
      cancelled = true;

      if (channel) {
        void supabase.removeChannel(channel);
      }
    };
  }, []);

  // Menerima atau menolak pekerjaan
  async function respondToTask(
    orderId: string,
    response: "diterima" | "ditolak",
  ) {
    const confirmMessage =
      response === "diterima"
        ? "Apakah Anda bersedia menerima pekerjaan ini?"
        : "Apakah Anda yakin ingin menolak pekerjaan ini?";

    if (!window.confirm(confirmMessage)) return;

    setResponding(orderId);

    // Memeriksa sesi login sebelum memanggil RPC
    const { data: sessionData, error: sessionError } =
      await supabase.auth.getSession();

    console.log("Pemeriksaan sesi mitra:", {
      userId: sessionData.session?.user.id,
      email: sessionData.session?.user.email,
      sessionError,
    });

    if (sessionError || !sessionData.session) {
      alert("Sesi login tidak ditemukan. Silakan login kembali.");
      setResponding(null);
      return;
    }

    const { error } = await supabase.rpc("respons_penugasan", {
      p_order_id: orderId,
      p_status: response,
    });

    if (error) {
      console.error(
        "RPC RESPONS PENUGASAN GAGAL:",
        JSON.stringify(
          {
            message: error.message,
            code: error.code,
            details: error.details,
            hint: error.hint,
          },
          null,
          2,
        ),
      );

      alert(
        "Gagal mengirim respons: " +
          (error.message || "Periksa Console browser."),
      );

      setResponding(null);
      return;
    }

    alert(
      response === "diterima"
        ? "Pekerjaan berhasil diterima."
        : "Pekerjaan berhasil ditolak.",
    );

    setResponding(null);
    await loadTasks();
  }

  // Keluar dari akun mitra
  async function logout() {
    await supabase.auth.signOut();
    router.replace("/mitra/login");
  }

  // Format harga rupiah
  function formatPrice(price: number) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);
  }

  // Label status pekerjaan
  function statusLabel(status: string) {
    if (status === "diterima") return "Pekerjaan diterima";
    if (status === "ditolak") return "Pekerjaan ditolak";
    return "Menunggu respons";
  }

  // Membuat tautan WhatsApp pelanggan
  function customerWhatsApp(phone: string) {
    const number = phone.replace(/\D/g, "").replace(/^0/, "62");
    return `https://wa.me/${number}`;
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Portal Mitra BersihRumah
            </h1>
            <p className="text-sm text-slate-500">
              {mitra ? `Halo, ${mitra.nama}` : "Dashboard pekerjaan"}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={loadTasks}
              className="border rounded-lg px-3 py-2 flex items-center gap-2 hover:bg-slate-50"
            >
              <RefreshCw size={16} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              onClick={logout}
              className="border rounded-lg px-3 py-2 flex items-center gap-2 text-red-600 hover:bg-red-50"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Pekerjaan Saya</h2>
          <p className="text-slate-500 mt-1">
            Berikut pekerjaan yang ditugaskan kepada Anda.
          </p>
        </div>

        {loading ? (
          <div className="bg-white border rounded-xl p-6 text-slate-500">
            Memuat pekerjaan...
          </div>
        ) : message ? (
          <div className="bg-white border border-red-200 rounded-xl p-6 text-red-600">
            {message}
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white border rounded-xl p-8 text-center">
            <CalendarDays size={36} className="mx-auto text-slate-400 mb-3" />
            <h3 className="font-semibold text-slate-800">
              Belum ada pekerjaan
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Pekerjaan baru akan muncul di halaman ini setelah admin menugaskan
              Anda.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <article
                key={order.id}
                className="bg-white border rounded-xl p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {order.nama_pelanggan}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {order.paket} · {formatPrice(order.harga)}
                    </p>
                  </div>

                  <span
                    className={`text-sm font-medium rounded-full px-3 py-1 h-fit ${
                      order.status_penugasan === "diterima"
                        ? "bg-emerald-100 text-emerald-700"
                        : order.status_penugasan === "ditolak"
                          ? "bg-red-100 text-red-700"
                          : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {statusLabel(order.status_penugasan)}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-slate-700">
                  <p className="flex items-start gap-2">
                    <CalendarDays size={17} className="mt-0.5 text-slate-400" />
                    <span>
                      {order.tanggal_pemesanan} · {order.jam_pemesanan}
                    </span>
                  </p>

                  <p className="flex items-start gap-2">
                    <MapPin size={17} className="mt-0.5 text-slate-400" />
                    <span>{order.alamat}</span>
                  </p>

                  <p>
                    <strong>Area rumah:</strong>{" "}
                    {order.area_rumah?.join(", ") || "-"}
                  </p>

                  {order.catatan && (
                    <p>
                      <strong>Catatan pelanggan:</strong> {order.catatan}
                    </p>
                  )}
                </div>

                {order.link_lokasi && (
                  <a
                    href={order.link_lokasi}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-blue-700 underline"
                  >
                    <MapPin size={16} />
                    Buka lokasi Google Maps
                  </a>
                )}

                <a
                  href={customerWhatsApp(order.nomor_whatsapp)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-emerald-700 font-medium"
                >
                  <MessageCircle size={16} />
                  Hubungi pelanggan
                </a>

                {order.status_penugasan === "menunggu_respons" && (
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="button"
                      disabled={responding === order.id}
                      onClick={() => respondToTask(order.id, "diterima")}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                    >
                      <CheckCircle size={17} />
                      Terima Pekerjaan
                    </button>

                    <button
                      type="button"
                      disabled={responding === order.id}
                      onClick={() => respondToTask(order.id, "ditolak")}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                    >
                      <XCircle size={17} />
                      Tolak Pekerjaan
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
