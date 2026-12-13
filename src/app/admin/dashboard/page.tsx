"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseAdmin as supabase } from "@/lib/supabase";
import {
  LogOut,
  RefreshCw,
  MessageCircle,
  Home,
  UserCheck,
  Send,
} from "lucide-react";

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
  created_at: string;
  mitra_id: string | null;
  status_penugasan: string;
};

type Mitra = {
  id: string;
  nama: string;
  nomor_whatsapp: string;
  area_layanan: string[];
  status_aktif: boolean;
};

export default function AdminDashboardPage() {
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [mitras, setMitras] = useState<Mitra[]>([]);
  const [selectedMitra, setSelectedMitra] = useState<Record<string, string>>(
    {},
  );
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [assigning, setAssigning] = useState<string | null>(null);
  const [pendingMitraCount, setPendingMitraCount] = useState(0);
  const [pendingOrderCount, setPendingOrderCount] = useState(0);

  async function loadOrders() {
    setLoading(true);
    setMessage("");

    const { data: userData } = await supabase.auth.getUser();

    if (!userData.user) {
      router.replace("/admin/login");
      return;
    }

    if (userData.user.app_metadata?.role !== "admin") {
      await supabase.auth.signOut();
      router.replace("/admin/login");
      return;
    }

    const [ordersResult, mitrasResult] = await Promise.all([
      supabase
        .from("pemesanan")
        .select("*")
        .order("created_at", { ascending: false }),

      supabase
        .from("mitra")
        .select("id,nama,nomor_whatsapp,area_layanan,status_aktif")
        .eq("status_aktif", true)
        .order("nama", { ascending: true }),
    ]);
    const { count, error: pendingError } = await supabase
      .from("mitra")
      .select("*", { count: "exact", head: true })
      .eq("status_pendaftaran", "menunggu");

    if (!pendingError) {
      setPendingMitraCount(count ?? 0);
    }

    if (ordersResult.error) {
      console.error("Load orders error:", ordersResult.error);
      setMessage(ordersResult.error.message);
      setOrders([]);
    } else {
      setOrders((ordersResult.data ?? []) as Order[]);
    }
    setPendingOrderCount(
      (ordersResult.data ?? []).filter((order) => order.status === "menunggu")
        .length,
    );

    if (mitrasResult.error) {
      console.error("Load mitras error:", mitrasResult.error);
      setMessage((current) =>
        current
          ? current + " | Gagal memuat mitra: " + mitrasResult.error.message
          : "Gagal memuat mitra: " + mitrasResult.error.message,
      );
      setMitras([]);
    } else {
      setMitras((mitrasResult.data ?? []) as Mitra[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadOrders();
  }, []);


useEffect(() => {
  const refreshPendingCount = async () => {
    const { count, error } = await supabase
      .from("mitra")
      .select("*", { count: "exact", head: true })
      .eq("status_pendaftaran", "menunggu");

    if (error) {
      console.error("Gagal memperbarui notifikasi mitra:", error);
      return;
    }

    setPendingMitraCount(count ?? 0);
  };

  const channel = supabase
    .channel("admin-mitra-realtime")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "mitra",
      },
      () => {
        void refreshPendingCount();
      },
    )
    .subscribe();

    const orderChannel = supabase
      .channel("admin-pemesanan-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "pemesanan",
        },
        () => {
          void loadOrders();
        },
      )
      .subscribe();

  return () => {
    void supabase.removeChannel(channel);
    void supabase.removeChannel(orderChannel);
  };
}, []);


  async function updateStatus(id: string, status: string) {
    const { error } = await supabase
      .from("pemesanan")
      .update({ status })
      .eq("id", id);

    if (error) {
      alert("Gagal mengubah status: " + error.message);
      return;
    }

    await loadOrders();
  }

  async function assignMitra(orderId: string) {
    const mitraId = selectedMitra[orderId];

    if (!mitraId) {
      alert("Silakan pilih mitra terlebih dahulu.");
      return;
    }

    const { error } = await supabase
      .from("pemesanan")
      .update({
        mitra_id: mitraId,
        status_penugasan: "menunggu_respons",
      })
      .eq("id", orderId);

    if (error) {
      alert("Gagal menugaskan mitra: " + error.message);
      return;
    }

    alert("Mitra berhasil ditugaskan.");
    await loadOrders();
  }

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  function formatPrice(price: number) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);
  }

  function getMitra(order: Order) {
    return mitras.find((mitra) => mitra.id === order.mitra_id);
  }

  function getMitraWhatsApp(mitra: Mitra, order: Order) {
    const phone = mitra.nomor_whatsapp.replace(/\D/g, "").replace(/^0/, "62");

    const message = [
      "Halo " + mitra.nama + ",",
      "",
      "Ada penugasan pekerjaan dari BersihRumah.",
      "",
      "DETAIL PEKERJAAN",
      "Nama pelanggan: " + order.nama_pelanggan,
      "Paket: " + order.paket,
      "Tanggal: " + order.tanggal_pemesanan,
      "Jam: " + order.jam_pemesanan,
      "Alamat: " + order.alamat,
      "Lokasi: " + (order.link_lokasi || "Tidak tersedia"),
      "Area yang dibersihkan: " + (order.area_rumah?.join(", ") || "-"),
      "Catatan: " + (order.catatan || "-"),
      "",
      "Silakan konfirmasi apakah bersedia menerima pekerjaan ini.",
      "Terima kasih.",
      "BersihRumah",
    ].join("\n");

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Admin BersihRumah
            </h1>
            <p className="text-sm text-slate-500">
              Dashboard pesanan pelanggan
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => router.push("/")}
              className="border rounded-lg px-3 py-2 flex items-center gap-2 text-slate-700 hover:bg-slate-50"
            >
              <Home size={16} />
              <span className="hidden sm:inline">Beranda</span>
            </button>

            <button
              onClick={loadOrders}
              className="border rounded-lg px-3 py-2 flex items-center gap-2 hover:bg-slate-50"
            >
              <RefreshCw size={16} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <Link
              href="/admin/dashboard"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              <MessageCircle size={16} />
              Pesanan Baru
              {pendingOrderCount > 0 && (
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-blue-600">
                  {pendingOrderCount}
                </span>
              )}
            </Link>

            <Link
              href="/admin/mitra"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-white hover:bg-amber-600"
            >
              <UserCheck size={16} />
              Persetujuan Mitra
              {pendingMitraCount > 0 && (
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-amber-600">
                  {pendingMitraCount}
                </span>
              )}
            </Link>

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

      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            ["Total Pesanan", orders.length],
            ["Menunggu", orders.filter((o) => o.status === "menunggu").length],
            [
              "Dikonfirmasi",
              orders.filter((o) => o.status === "dikonfirmasi").length,
            ],
            ["Selesai", orders.filter((o) => o.status === "selesai").length],
          ].map(([label, value]) => (
            <div key={label} className="bg-white border rounded-xl p-5">
              <p className="text-sm text-slate-500">{label}</p>
              <p className="text-2xl font-bold mt-2">{value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white border rounded-xl overflow-hidden">
          <div className="p-5 border-b">
            <h2 className="text-lg font-semibold">Daftar Pesanan</h2>
            <p className="text-sm text-slate-500 mt-1">
              Pilih mitra aktif untuk menangani setiap pesanan.
            </p>
          </div>

          {loading ? (
            <p className="p-6 text-slate-500">Memuat pesanan...</p>
          ) : message ? (
            <p className="p-6 text-red-600">Gagal memuat data: {message}</p>
          ) : orders.length === 0 ? (
            <p className="p-6 text-slate-500">Belum ada pesanan masuk.</p>
          ) : (
            <div className="divide-y">
              {orders.map((order) => {
                const assignedMitra = getMitra(order);

                return (
                  <article key={order.id} className="p-5 space-y-4">
                    <div className="flex flex-col md:flex-row md:justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-slate-900">
                          {order.nama_pelanggan}
                        </h3>
                        <p className="text-sm text-slate-500">
                          {order.paket} · {formatPrice(order.harga)}
                        </p>
                        <p className="text-sm text-slate-500">
                          {order.tanggal_pemesanan} · {order.jam_pemesanan}
                        </p>
                      </div>

                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value)}
                        className="border rounded-lg px-3 py-2 text-sm"
                      >
                        <option value="menunggu">Menunggu</option>
                        <option value="dikonfirmasi">Dikonfirmasi</option>
                        <option value="selesai">Selesai</option>
                        <option value="dibatalkan">Dibatalkan</option>
                      </select>
                    </div>

                    <div className="space-y-1 text-sm text-slate-700">
                      <p>
                        <strong>Alamat:</strong> {order.alamat}
                      </p>

                      {order.link_lokasi && (
                        <a
                          href={order.link_lokasi}
                          target="_blank"
                          rel="noreferrer"
                          className="text-emerald-700 underline"
                        >
                          Lihat lokasi pelanggan
                        </a>
                      )}

                      <p>
                        <strong>Area:</strong>{" "}
                        {order.area_rumah?.join(", ") || "-"}
                      </p>

                      {order.catatan && (
                        <p>
                          <strong>Catatan:</strong> {order.catatan}
                        </p>
                      )}
                    </div>

                    <a
                      href={`https://wa.me/${order.nomor_whatsapp.replace(/\D/g, "").replace(/^0/, "62")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-emerald-700 font-medium"
                    >
                      <MessageCircle size={16} />
                      Hubungi pelanggan
                    </a>

                    <div className="rounded-xl border bg-slate-50 p-4 space-y-3">
                      <div className="flex items-center gap-2 font-semibold text-slate-800">
                        <UserCheck size={18} />
                        Penugasan Mitra
                      </div>

                      {assignedMitra ? (
                        <div className="text-sm space-y-1">
                          <p>
                            <strong>Mitra:</strong> {assignedMitra.nama}
                          </p>
                          <p>
                            <strong>Status penugasan:</strong>{" "}
                            {order.status_penugasan === "diterima"
                              ? "Diterima"
                              : order.status_penugasan === "ditolak"
                                ? "Ditolak"
                                : "Menunggu Respons"}
                          </p>
                          <p>
                            <strong>WhatsApp:</strong>{" "}
                            {assignedMitra.nomor_whatsapp}
                          </p>
                        </div>
                      ) : (
                        <p className="text-sm text-slate-500">
                          Belum ada mitra yang ditugaskan.
                        </p>
                      )}

                      <select
                        value={selectedMitra[order.id] ?? order.mitra_id ?? ""}
                        onChange={(e) =>
                          setSelectedMitra((current) => ({
                            ...current,
                            [order.id]: e.target.value,
                          }))
                        }
                        className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
                      >
                        <option value="">Pilih mitra aktif</option>
                        {mitras.map((mitra) => (
                          <option key={mitra.id} value={mitra.id}>
                            {mitra.nama} —{" "}
                            {mitra.area_layanan?.join(", ") ||
                              "Area belum diatur"}
                          </option>
                        ))}
                      </select>

                      {mitras.length === 0 && (
                        <p className="text-sm text-amber-700">
                          Belum ada mitra aktif. Tambahkan mitra melalui menu
                          Kelola Mitra.
                        </p>
                      )}

                      <button
                        type="button"
                        disabled={!selectedMitra[order.id] && !order.mitra_id}
                        onClick={() => assignMitra(order.id)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                      >
                        <UserCheck size={16} />
                        Tugaskan Mitra
                      </button>

                      {assignedMitra && (
                        <a
                          href={getMitraWhatsApp(assignedMitra, order)}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                        >
                          <Send size={16} />
                          Kirim Tugas ke WhatsApp Mitra
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
