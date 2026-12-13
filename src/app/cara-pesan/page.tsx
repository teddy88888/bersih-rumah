import Link from "next/link";
import {
  Package,
  ClipboardList,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  MapPin,
  CalendarDays,
  Camera,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const steps = [
  {
    number: "01",
    icon: <Package size={30} />,
    title: "Pilih Paket Layanan",
    description:
      "Pilih layanan reguler atau paket bulanan sesuai kebutuhan rumah Anda.",
    detail: [
      "Promo pelanggan baru",
      "Layanan reguler",
      "Paket 8 atau 12 kunjungan",
    ],
  },
  {
    number: "02",
    icon: <ClipboardList size={30} />,
    title: "Isi Data Pemesanan",
    description:
      "Masukkan informasi pelanggan, alamat, jadwal, dan area rumah yang ingin dibersihkan.",
    detail: [
      "Nama dan nomor WhatsApp",
      "Alamat dan lokasi rumah",
      "Tanggal dan waktu layanan",
    ],
  },
  {
    number: "03",
    icon: <MessageCircle size={30} />,
    title: "Konfirmasi Pesanan",
    description:
      "Periksa kembali pesanan Anda dan konfirmasi melalui WhatsApp BersihRumah.",
    detail: [
      "Periksa detail pesanan",
      "Konfirmasi jadwal",
      "Tunggu konfirmasi layanan",
    ],
  },
  {
    number: "04",
    icon: <Sparkles size={30} />,
    title: "Nikmati Rumah Bersih",
    description:
      "Mitra BersihRumah datang sesuai jadwal dan membantu membersihkan rumah selama 3 jam.",
    detail: [
      "Siapkan peralatan kebersihan",
      "Sampaikan prioritas area",
      "Pembayaran layanan reguler setelah selesai",
    ],
  },
];

export default function CaraPesanPage() {
  return (
    <main className="min-h-screen bg-white">
    
      {/* HERO */}
      <section className="bg-gradient-to-br from-green-50 via-white to-yellow-50">
        <div className="mx-auto max-w-7xl px-5 py-16 text-center md:py-24">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
            <ClipboardList size={16} />
            Cara Pemesanan
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl">
            Pesan Layanan
            <span className="block text-green-600">dengan Mudah</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
            Hanya beberapa langkah untuk menikmati rumah yang bersih dan nyaman
            bersama BersihRumah.
          </p>
        </div>
      </section>

      {/* STEPS */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-8 md:grid-cols-2">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative rounded-3xl border border-green-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg md:p-9"
            >
              <div className="flex items-start justify-between">
                <div className="rounded-2xl bg-green-100 p-4 text-green-700">
                  {step.icon}
                </div>

                <span className="text-4xl font-extrabold text-green-100">
                  {step.number}
                </span>
              </div>

              <h2 className="mt-6 text-2xl font-extrabold text-gray-900">
                {step.title}
              </h2>

              <p className="mt-3 leading-relaxed text-gray-600">
                {step.description}
              </p>

              <ul className="mt-6 space-y-3">
                {step.detail.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-center gap-3 text-sm text-gray-600"
                  >
                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-green-600"
                    />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* DATA PREPARATION */}
      <section className="bg-green-50 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-green-600">
              Sebelum Memesan
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-gray-900">
              Siapkan Informasi Berikut
            </h2>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl bg-white p-6">
              <MapPin className="text-green-600" size={28} />
              <h3 className="mt-4 font-bold text-gray-900">Alamat Rumah</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Alamat lengkap dan titik lokasi rumah agar mitra dapat menemukan
                lokasi dengan mudah.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6">
              <CalendarDays className="text-green-600" size={28} />
              <h3 className="mt-4 font-bold text-gray-900">Jadwal Layanan</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Pilih tanggal dan waktu yang sesuai dengan kebutuhan Anda.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6">
              <Camera className="text-green-600" size={28} />
              <h3 className="mt-4 font-bold text-gray-900">Foto Area Rumah</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Foto area yang ingin dibersihkan dapat membantu kami memahami
                kebutuhan layanan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PAYMENT INFO */}
      <section className="mx-auto max-w-5xl px-5 py-20">
        <div className="rounded-3xl border border-green-100 bg-white p-8 md:p-12">
          <h2 className="text-2xl font-extrabold text-gray-900">
            Informasi Pembayaran
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-bold text-green-700">Layanan Reguler</h3>
              <p className="mt-2 leading-relaxed text-gray-600">
                Pembayaran dilakukan setelah pekerjaan selesai sesuai pesanan.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-green-700">Paket Bulanan</h3>
              <p className="mt-2 leading-relaxed text-gray-600">
                Pembayaran paket bulanan mengikuti ketentuan periode layanan
                yang dikonfirmasi saat pemesanan.
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-gray-500">
            Metode pembayaran yang direncanakan: transfer BCA, Bank Mandiri,
            GoPay, dan DANA.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-green-700 px-7 py-12 text-center text-white md:px-16">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            Siap Memesan BersihRumah?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-green-100">
            Pilih paket layanan dan jadwalkan kunjungan sesuai kebutuhan rumah
            Anda.
          </p>

          <Link
            href="/pesan"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-green-800 transition hover:bg-green-50"
          >
            Mulai Pemesanan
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
