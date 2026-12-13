import Link from "next/link";
import {
  Check,
  Clock,
  Sparkles,
  ArrowRight,
  CalendarDays,
  Info,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const packages = [
  {
    name: "Promo Pelanggan Baru",
    price: "109.000",
    duration: "3 jam",
    description: "Coba layanan BersihRumah untuk kunjungan pertama.",
    features: [
      "1 kali kunjungan",
      "Durasi 3 jam",
      "Layanan kebersihan rutin",
      "Khusus pelanggan baru",
    ],
    href: "/pesan?paket=promo",
    popular: false,
    label: "PROMO",
  },
  {
    name: "Reguler",
    price: "129.000",
    duration: "3 jam",
    description: "Pilihan praktis untuk menjaga rumah tetap bersih.",
    features: [
      "1 kali kunjungan",
      "Durasi 3 jam",
      "Area sesuai prioritas",
      "Pembayaran setelah pekerjaan selesai",
    ],
    href: "/pesan?paket=reguler",
    popular: true,
    label: "PALING FLEKSIBEL",
  },
  {
    name: "Paket 8 Kunjungan",
    price: "1.000.000",
    duration: "8 kali per bulan",
    description: "Cocok untuk rumah yang membutuhkan perawatan rutin.",
    features: [
      "8 kali kunjungan",
      "Durasi 3 jam per kunjungan",
      "Total 24 jam layanan",
      "Jadwal kunjungan teratur",
    ],
    href: "/pesan?paket=8-kunjungan",
    popular: false,
    label: "PAKET BULANAN",
  },
  {
    name: "Paket 12 Kunjungan",
    price: "1.500.000",
    duration: "12 kali per bulan",
    description: "Pilihan untuk menjaga kebersihan rumah lebih rutin.",
    features: [
      "12 kali kunjungan",
      "Durasi 3 jam per kunjungan",
      "Total 36 jam layanan",
      "Jadwal kunjungan teratur",
    ],
    href: "/pesan?paket=12-kunjungan",
    popular: false,
    label: "PAKET BULANAN",
  },
];

export default function HargaPage() {
  return (
    <main className="min-h-screen bg-white">
     
      {/* HERO */}
      <section className="bg-gradient-to-br from-green-50 via-white to-yellow-50">
        <div className="mx-auto max-w-7xl px-5 py-16 text-center md:py-24">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
            <Sparkles size={16} />
            Harga BersihRumah
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl">
            Rumah Bersih,
            <span className="block text-green-600">Harga Bersahabat</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
            Pilih layanan yang sesuai kebutuhan rumah Anda. Tersedia layanan
            satu kali maupun paket kunjungan bulanan untuk pelanggan di Kota
            Bekasi.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-2">
              <Clock size={18} className="text-green-600" />3 jam per kunjungan
            </span>
            <span className="flex items-center gap-2">
              <CalendarDays size={18} className="text-green-600" />
              Pilihan paket bulanan
            </span>
          </div>
        </div>
      </section>

      {/* PRICE CARDS */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {packages.map((item) => (
            <div
              key={item.name}
              className={`relative flex flex-col rounded-3xl border p-7 ${
                item.popular
                  ? "border-green-500 bg-green-50 shadow-xl shadow-green-100"
                  : "border-gray-200 bg-white"
              }`}
            >
              {item.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-green-600 px-4 py-1 text-xs font-bold text-white">
                  REKOMENDASI
                </div>
              )}

              <p className="text-xs font-bold tracking-wider text-green-700">
                {item.label}
              </p>

              <h2 className="mt-4 text-xl font-extrabold text-gray-900">
                {item.name}
              </h2>

              <p className="mt-3 min-h-[48px] text-sm leading-relaxed text-gray-600">
                {item.description}
              </p>

              <div className="mt-6">
                <p className="text-sm text-gray-500">Mulai dari</p>
                <p className="mt-1 text-3xl font-extrabold text-green-700">
                  <span className="text-base">Rp</span>
                  {item.price}
                </p>
                <p className="mt-2 text-sm font-medium text-gray-500">
                  {item.duration}
                </p>
              </div>

              <div className="my-6 border-t border-gray-200" />

              <ul className="flex-1 space-y-4">
                {item.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-gray-600"
                  >
                    <Check
                      size={18}
                      className="mt-0.5 shrink-0 text-green-600"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href={item.href}
                className={`mt-8 flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-center font-bold transition ${
                  item.popular
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "border border-green-600 text-green-700 hover:bg-green-50"
                }`}
              >
                Pilih Paket
                <ArrowRight size={18} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* PRICE NOTES */}
      <section className="mx-auto max-w-5xl px-5 pb-16">
        <div className="rounded-2xl border border-green-100 bg-green-50 p-6 md:p-8">
          <div className="flex items-start gap-3">
            <Info className="mt-1 shrink-0 text-green-700" size={24} />
            <div>
              <h2 className="text-xl font-extrabold text-gray-900">
                Informasi Harga
              </h2>

              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-gray-600">
                <li>• Setiap kunjungan berlangsung selama 3 jam.</li>
                <li>
                  • Pelanggan menyediakan peralatan kebersihan dasar seperti
                  sapu, pel, ember, dan kain lap.
                </li>
                <li>
                  • Promo Rp109.000 berlaku satu kali untuk pelanggan baru,
                  sesuai ketentuan promo.
                </li>
                <li>
                  • Harga paket bulanan mencakup jumlah kunjungan yang
                  tercantum.
                </li>
                <li>
                  • Layanan tersedia di wilayah Kota Bekasi sesuai jangkauan
                  operasional.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-green-700 px-7 py-12 text-center text-white md:px-16">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            Pilih Paket yang Tepat untuk Rumah Anda
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-green-100">
            Mulai dari satu kunjungan dan rasakan kemudahan layanan kebersihan
            BersihRumah.
          </p>

          <Link
            href="/pesan"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-green-800 transition hover:bg-green-50"
          >
            Pesan Sekarang
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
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
