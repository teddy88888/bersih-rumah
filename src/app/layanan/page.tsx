import Link from "next/link";
import {
  CheckCircle2,
  Sparkles,
  Clock,
  Home,
  BedDouble,
  CookingPot,
  Bath,
  Sofa,
  Brush,
  ArrowRight,
  Info,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const cleaningAreas = [
  {
    icon: <Sofa size={28} />,
    title: "Ruang Tamu",
    description:
      "Merapikan area, membersihkan permukaan meja dan perabot, serta menyapu dan mengepel lantai.",
  },
  {
    icon: <BedDouble size={28} />,
    title: "Kamar Tidur",
    description:
      "Merapikan tempat tidur, membersihkan permukaan perabot, dan membersihkan lantai.",
  },
  {
    icon: <CookingPot size={28} />,
    title: "Dapur",
    description:
      "Membersihkan permukaan meja dapur, area luar kompor, dan lantai dapur.",
  },
  {
    icon: <Bath size={28} />,
    title: "Kamar Mandi",
    description:
      "Membersihkan kloset, wastafel, area lantai, dan permukaan kamar mandi.",
  },
  {
    icon: <Brush size={28} />,
    title: "Lantai Rumah",
    description: "Menyapu dan mengepel area lantai yang dapat dijangkau.",
  },
  {
    icon: <Home size={28} />,
    title: "Area Rumah Lainnya",
    description:
      "Membersihkan area tambahan sesuai prioritas dan waktu kunjungan.",
  },
];

const included = [
  "Menyapu dan mengepel lantai",
  "Membersihkan permukaan perabot",
  "Merapikan area yang dibersihkan",
  "Membersihkan area sesuai prioritas pelanggan",
];

const notIncluded = [
  "Pembersihan pasca renovasi",
  "Pembersihan mendalam (deep cleaning)",
  "Pekerjaan di luar jangkauan aman",
  "Pencucian sofa atau kasur",
  "Pembersihan menggunakan vacuum cleaner",
];

export default function LayananPage() {
  return (
    <main className="min-h-screen bg-white">
      
      {/* HERO */}
      <section className="bg-gradient-to-br from-green-50 via-white to-yellow-50">
        <div className="mx-auto max-w-7xl px-5 py-16 text-center md:py-24">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
            <Sparkles size={16} />
            Layanan Kebersihan Rumah
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl">
            Rumah Bersih,
            <span className="block text-green-600">
              Lebih Nyaman Setiap Hari
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
            BersihRumah membantu Anda menjaga kebersihan rumah dengan layanan
            rutin yang praktis dan terjangkau untuk keluarga di Kota Bekasi.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/pesan"
              className="inline-flex items-center gap-2 rounded-full bg-green-600 px-7 py-4 font-bold text-white transition hover:bg-green-700"
            >
              Pesan Layanan
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/harga"
              className="rounded-full border border-green-600 px-7 py-4 font-bold text-green-700 transition hover:bg-green-50"
            >
              Lihat Harga
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICE DURATION */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="flex items-center gap-4 rounded-2xl border border-green-100 bg-white p-6">
            <div className="rounded-xl bg-green-100 p-3 text-green-700">
              <Clock size={26} />
            </div>
            <div>
              <p className="font-bold text-gray-900">3 Jam</p>
              <p className="text-sm text-gray-500">Setiap kunjungan</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-green-100 bg-white p-6">
            <div className="rounded-xl bg-green-100 p-3 text-green-700">
              <Home size={26} />
            </div>
            <div>
              <p className="font-bold text-gray-900">Rumah Pribadi</p>
              <p className="text-sm text-gray-500">
                Fokus layanan rumah tangga
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-green-100 bg-white p-6">
            <div className="rounded-xl bg-green-100 p-3 text-green-700">
              <Brush size={26} />
            </div>
            <div>
              <p className="font-bold text-gray-900">Peralatan Pelanggan</p>
              <p className="text-sm text-gray-500">
                Peralatan dasar disiapkan di rumah
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CLEANING AREAS */}
      <section className="bg-green-50 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-green-600">
              Area Layanan
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-4xl">
              Apa Saja yang Dibersihkan?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Pelanggan dapat menentukan area yang menjadi prioritas selama
              waktu kunjungan.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cleaningAreas.map((area) => (
              <div
                key={area.title}
                className="rounded-2xl border border-green-100 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 inline-flex rounded-xl bg-green-100 p-4 text-green-700">
                  {area.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900">
                  {area.title}
                </h3>

                <p className="mt-3 leading-relaxed text-gray-600">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INCLUDED / NOT INCLUDED */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-green-100 bg-white p-7 md:p-10">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-600" size={28} />
              <h2 className="text-2xl font-extrabold text-gray-900">
                Termasuk dalam Layanan
              </h2>
            </div>

            <ul className="mt-7 space-y-4">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-600">
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-green-600"
                    size={20}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-yellow-100 bg-yellow-50 p-7 md:p-10">
            <div className="flex items-center gap-3">
              <Info className="text-yellow-600" size={28} />
              <h2 className="text-2xl font-extrabold text-gray-900">
                Tidak Termasuk
              </h2>
            </div>

            <ul className="mt-7 space-y-4">
              {notIncluded.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-600">
                  <span className="mt-0.5 font-bold text-yellow-600">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-gray-50 p-6">
          <p className="text-sm leading-relaxed text-gray-600">
            <strong className="text-gray-800">Catatan:</strong> Pelanggan
            menyediakan peralatan kebersihan dasar seperti sapu, pel, ember,
            kain lap, dan cairan pembersih. Pekerjaan dilakukan berdasarkan
            prioritas pelanggan dan kondisi rumah selama durasi 3 jam.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-green-700 px-7 py-12 text-center text-white md:px-16">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            Siap Menikmati Rumah yang Bersih?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-green-100">
            Pesan layanan BersihRumah dan nikmati waktu lebih berkualitas
            bersama keluarga.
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
