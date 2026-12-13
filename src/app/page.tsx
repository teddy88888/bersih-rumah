import Link from "next/link";
import {
  Sparkles,
  Clock,
  ShieldCheck,
  Heart,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const services = [
  "Membersihkan ruang tamu",
  "Membersihkan kamar tidur",
  "Membersihkan dapur",
  "Membersihkan kamar mandi",
  "Menyapu dan mengepel lantai",
  "Membersihkan perabot rumah",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      
      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-green-100 via-white to-green-100">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
              <Sparkles size={16} />
              Solusi kebersihan rumah Anda
            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-gray-900 md:text-6xl">
              Rumah Bersih,
              <span className="block text-green-600">Hidup Lebih Nyaman</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-600">
              Nikmati rumah yang bersih dan nyaman tanpa harus menghabiskan
              waktu dan tenaga. Percayakan kebersihan rumah Anda kepada mitra
              BersihRumah.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/pesan"
                className="inline-flex items-center gap-2 rounded-full bg-green-600 px-7 py-4 font-bold text-white shadow-lg shadow-green-200 transition hover:bg-green-700"
              >
                Pesan Sekarang
                <ArrowRight size={19} />
              </Link>

              <Link
                href="/harga"
                className="rounded-full border border-green-600 px-7 py-4 font-bold text-green-700 transition hover:bg-green-50"
              >
                Lihat Harga
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-600">
              <span className="flex items-center gap-2">
                <ShieldCheck className="text-green-600" size={19} />
                Layanan terpercaya
              </span>
              <span className="flex items-center gap-2">
                <Clock className="text-green-600" size={19} />3 jam per
                kunjungan
              </span>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative">
            <div className="flex min-h-[350px] items-center justify-center overflow-hidden rounded-[2rem] bg-green-100 p-8 md:min-h-[460px]">
              <div className="text-center">
                <div className="text-8xl">
                  <img src=" /mengelap.gif" alt="wipe" />
                </div>
                <p className="mt-5 text-2xl font-extrabold text-green-800">
                  Rumah Bersih
                </p>
                <p className="mt-2 text-green-700">Keluarga Lebih Bahagia</p>
              </div>
            </div>

            <div className="absolute bottom-[260] -left-3 rounded-2xl bg-white p-1 shadow-xl md:-left-8">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-yellow-100 p-3">
                  <Heart className="text-yellow-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Bersih dan Nyaman</p>
                  <p className="text-sm text-gray-500">
                    Untuk keluarga Indonesia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-green-600">
            Mengapa BersihRumah?
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-gray-900">
            Lebih Mudah Merawat Rumah
          </h2>
          <p className="mt-4 text-gray-600">
            Kami membantu membuat rumah Anda lebih nyaman setiap hari.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: <Clock size={28} />,
              title: "Hemat Waktu",
              desc: "Gunakan waktu Anda untuk keluarga dan aktivitas lainnya.",
            },
            {
              icon: <ShieldCheck size={28} />,
              title: "Mitra Terpilih",
              desc: "Layanan dilakukan oleh mitra yang telah melalui proses seleksi.",
            },
            {
              icon: <Heart size={28} />,
              title: "Berdampak Sosial",
              desc: "Membuka peluang penghasilan bagi ibu rumah tangga.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-green-100 bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 inline-flex rounded-xl bg-green-100 p-4 text-green-700">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-green-50 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-green-600">
              Layanan Kami
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-gray-900">
              Rumah Bersih dari Sudut ke Sudut
            </h2>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <div
                key={service}
                className="flex items-center gap-3 rounded-xl bg-white p-5 shadow-sm"
              >
                <CheckCircle2 className="shrink-0 text-green-600" />
                <span className="font-medium text-gray-700">{service}</span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-gray-500">
            Layanan kebersihan rutin. Peralatan kebersihan dasar disediakan oleh
            pelanggan.
          </p>

          <div className="mt-8 text-center">
            <Link
              href="/layanan"
              className="font-bold text-green-700 hover:underline"
            >
              Pelajari layanan kami →
            </Link>
          </div>
        </div>
      </section>

      {/* PRICE PROMOTION */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="overflow-hidden rounded-3xl bg-green-700 px-7 py-12 text-center text-white md:px-16">
          <p className="font-semibold text-green-100">PROMO PELANGGAN BARU</p>

          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            Coba BersihRumah Sekarang!
          </h2>

          <p className="mt-4 text-green-100">
            Nikmati kunjungan pertama selama 3 jam.
          </p>

          <p className="mt-6 text-5xl font-extrabold">Rp109.000</p>

          <p className="mt-2 text-sm text-green-100">
            Harga promo satu kali untuk pelanggan baru.
          </p>

          <Link
            href="/pesan"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-green-800 transition hover:bg-green-50"
          >
            Pesan Layanan
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 px-5 py-10 text-center text-gray-300">
        <div className="border-t border-gray-200 mt-6 pt-4 text-center">
          <p className="text-sm text-gray-500">
            © 2026 BersihRumah. Semua hak dilindungi.
          </p>

          <a
            href="/admin/login"
            className="inline-block mt-3 text-xs text-gray-400 hover:text-emerald-600 transition"
          >
            Login Admin
          </a>
        </div>
      </footer>
    </main>
  );
}
