"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabase";
import {
  ClipboardList,
  MapPin,
  CalendarDays,
  Camera,
  ArrowRight,
  LoaderCircle,
} from "lucide-react";

const WHATSAPP_ADMIN = "6281283526238"; // Isi nomor bisnis, contoh: 62812xxxxxxxx

const packages = [
  { value: "promo", label: "Promo Pelanggan Baru — Rp109.000", price: 109000 },
  { value: "reguler", label: "Reguler — Rp129.000", price: 129000 },
  {
    value: "8-kunjungan",
    label: "Paket 8 Kunjungan — Rp1.000.000",
    price: 1000000,
  },
  {
    value: "12-kunjungan",
    label: "Paket 12 Kunjungan — Rp1.500.000",
    price: 1500000,
  },
];

const areas = [
  "Ruang tamu",
  "Kamar tidur",
  "Dapur",
  "Kamar mandi",
  "Lantai rumah",
  "Area lainnya",
];

export default function PesanPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [packageValue, setPackageValue] = useState("reguler");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [address, setAddress] = useState("");
  const [location, setLocation] = useState("");
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [photos, setPhotos] = useState<FileList | null>(null);
  const [minDate, setMinDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    setMinDate(`${year}-${month}-${day}`);
  }, []);

  function toggleArea(area: string) {
    setSelectedAreas((current) =>
      current.includes(area)
        ? current.filter((item) => item !== area)
        : [...current, area],
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    if (selectedAreas.length === 0) {
      setErrorMessage(
        "Silakan pilih minimal satu area yang ingin dibersihkan.",
      );
      return;
    }

    if (!date || date < minDate) {
      setErrorMessage("Silakan pilih tanggal layanan yang valid.");
      return;
    }

    const selectedPackage = packages.find(
      (item) => item.value === packageValue,
    );

    if (!selectedPackage) {
      setErrorMessage("Paket layanan tidak valid.");
      return;
    }

    if (photos && photos.length > 0) {
      setErrorMessage(
        "Untuk sementara, hapus pilihan foto terlebih dahulu. Fitur penyimpanan foto akan kita buat pada tahap berikutnya.",
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const orderId = crypto.randomUUID();
      const { error } = await supabase.from("pemesanan").insert({
        id: orderId,
        nama_pelanggan: name.trim(),
        nomor_whatsapp: phone.trim(),
        paket: packageValue,
        harga: selectedPackage.price,
        tanggal_pemesanan: date,
        jam_pemesanan: time,
        alamat: address.trim(),
        link_lokasi: location.trim() || null,
        area_rumah: selectedAreas,
        catatan: notes.trim() || null,
      });

      if (error) {
        console.error("Supabase booking error:", {
          message: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint,
        });

        throw new Error(`${error.message} (Kode: ${error.code})`);
      }

      const orderNumber = `BR-${orderId.slice(0, 8).toUpperCase()}`;

      const message = [
        "Halo BersihRumah, saya ingin mengonfirmasi pesanan.",
        "",
        `Nomor pesanan: ${orderNumber}`,
        `Nama: ${name}`,
        `WhatsApp pelanggan: ${phone}`,
        `Paket: ${selectedPackage.label}`,
        `Tanggal: ${date}`,
        `Waktu mulai: ${time}`,
        `Alamat: ${address}`,
        `Lokasi Google Maps: ${location || "Belum diisi"}`,
        `Area dibersihkan: ${selectedAreas.join(", ")}`,
        `Catatan: ${notes || "-"}`,
        "",
        "Data pesanan saya sudah dikirim melalui website. Mohon konfirmasi ketersediaan jadwal. Terima kasih.",
      ].join("\n");

      if (WHATSAPP_ADMIN.trim()) {
        const whatsappUrl = `https://wa.me/${WHATSAPP_ADMIN.trim()}?text=${encodeURIComponent(message)}`;
        window.location.href = whatsappUrl;
      } else {
        alert(
          `Pesanan berhasil disimpan!\n\nNomor pesanan: ${orderNumber}\n\nWhatsApp BersihRumah belum diatur. Silakan isi WHATSAPP_ADMIN pada kode untuk mengaktifkan pengiriman WhatsApp.`,
        );
        setName("");
        setPhone("");
        setPackageValue("reguler");
        setDate("");
        setTime("");
        setAddress("");
        setLocation("");
        setSelectedAreas([]);
        setNotes("");
        setPhotos(null);
      }
    } catch (error) {
      console.error(error);
      setErrorMessage(
        error instanceof Error
          ? `Pesanan belum berhasil disimpan: ${error.message}`
          : "Terjadi kesalahan. Silakan coba kembali.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-white">
     
      <section className="bg-gradient-to-br from-green-50 via-white to-yellow-50">
        <div className="mx-auto max-w-4xl px-5 py-14 text-center md:py-20">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
            <ClipboardList size={16} />
            Form Pemesanan
          </div>

          <h1 className="mt-6 text-4xl font-extrabold text-gray-900 md:text-5xl">
            Pesan Layanan
            <span className="block text-green-600">BersihRumah</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-gray-600">
            Isi data berikut untuk mengajukan pemesanan. Jadwal akan
            dikonfirmasi oleh tim BersihRumah.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-3xl border border-green-100 bg-white p-6 shadow-sm md:p-10"
        >
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              1. Data Pelanggan
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Nama lengkap *
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Anda"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Nomor WhatsApp *
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              2. Pilih Paket
            </h2>

            <label className="mb-2 mt-5 block text-sm font-semibold text-gray-700">
              Paket layanan *
            </label>
            <select
              required
              value={packageValue}
              onChange={(e) => setPackageValue(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            >
              {packages.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              3. Jadwal Layanan
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <CalendarDays size={17} />
                  Tanggal *
                </label>
                <input
                  required
                  type="date"
                  min={minDate}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Waktu mulai *
                </label>
                <select
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-500"
                >
                  <option value="">Pilih waktu</option>
                  <option value="08:00">08.00</option>
                  <option value="09:00">09.00</option>
                  <option value="10:00">10.00</option>
                  <option value="13:00">13.00</option>
                  <option value="14:00">14.00</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              4. Alamat Rumah
            </h2>

            <label className="mb-2 mt-5 flex items-center gap-2 text-sm font-semibold text-gray-700">
              <MapPin size={17} />
              Alamat lengkap *
            </label>
            <textarea
              required
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Jalan, nomor rumah, RT/RW, kelurahan, kecamatan, Kota Bekasi"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-500"
            />

            <label className="mb-2 mt-5 block text-sm font-semibold text-gray-700">
              Link lokasi Google Maps
            </label>
            <input
              type="url"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="https://maps.google.com/..."
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-500"
            />
            <p className="mt-2 text-xs text-gray-500">
              Buka Google Maps, pilih lokasi rumah, lalu salin tautannya.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              5. Area yang Dibersihkan
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Pilih area yang menjadi prioritas.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {areas.map((area) => (
                <label
                  key={area}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-green-400"
                >
                  <input
                    type="checkbox"
                    checked={selectedAreas.includes(area)}
                    onChange={() => toggleArea(area)}
                    className="h-4 w-4 accent-green-600"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {area}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              6. Foto Area Rumah
            </h2>

            <label className="mb-2 mt-5 flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Camera size={17} />
              Unggah foto (opsional)
            </label>

            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => setPhotos(e.target.files)}
              className="w-full rounded-xl border border-gray-300 p-3 text-sm"
            />

            {photos && photos.length > 0 && (
              <p className="mt-2 text-sm text-amber-700">
                {photos.length} foto dipilih. Fitur penyimpanan foto belum
                aktif.
              </p>
            )}

            <p className="mt-2 text-xs leading-relaxed text-gray-500">
              Untuk saat ini, kosongkan pilihan foto sebelum mengirim pesanan.
              Fitur unggah foto ke penyimpanan aman akan dibuat pada tahap
              berikutnya.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Catatan tambahan
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: mohon prioritaskan dapur dan kamar mandi."
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div className="border-t border-gray-100 pt-6">
            <p className="mb-5 text-sm leading-relaxed text-gray-500">
              Dengan mengirim pesanan, Anda mengajukan permintaan layanan.
              Jadwal dan ketersediaan akan dikonfirmasi oleh BersihRumah melalui
              WhatsApp.
            </p>

            {errorMessage && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-green-600 px-6 py-4 font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle size={19} className="animate-spin" />
                  Menyimpan Pesanan...
                </>
              ) : (
                <>
                  Kirim Pesanan via WhatsApp
                  <ArrowRight size={19} />
                </>
              )}
            </button>

            <Link
              href="/harga"
              className="mt-4 block text-center text-sm font-semibold text-green-700 hover:underline"
            >
              Kembali melihat harga
            </Link>
          </div>
        </form>
      </section>

      <footer className="bg-gray-900 px-5 py-10 text-center text-gray-300">
        <p className="text-xl font-extrabold text-white">BersihRumah</p>
        <p className="mt-3 text-sm">Rumah Bersih, Hidup Lebih Nyaman.</p>
        <p className="mt-6 text-xs text-gray-500">
          © 2026 BersihRumah. Semua hak dilindungi.
        </p>
      </footer>
    </main>
  );
}
