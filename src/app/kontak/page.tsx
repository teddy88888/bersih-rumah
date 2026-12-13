
import Link from "next/link";
import { Clock, CreditCard, MapPin, MessageCircle } from "lucide-react";

export default function KontakPage() {
  const nomorWhatsApp = "6281283526238"; // Isi dengan nomor WhatsApp admin

  const pesanWhatsApp = encodeURIComponent(
    "Halo BersihRumah, saya ingin bertanya tentang layanan kebersihan rumah."
  );

  const linkWhatsApp = nomorWhatsApp
    ? `https://wa.me/${nomorWhatsApp}?text=${pesanWhatsApp}`
    : "/pesan";

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-green-50 px-6 py-20 text-center">
        <p className="font-semibold text-green-700">HUBUNGI KAMI</p>
        <h1 className="mt-3 text-4xl font-bold text-gray-900">
          Kami Siap Membantu Anda
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-gray-600">
          Punya pertanyaan tentang layanan BersihRumah?
          Silakan hubungi kami.
        </p>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-16 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 p-7">
          <MapPin className="text-green-700" size={30} />
          <h2 className="mt-4 text-xl font-bold">Area Layanan</h2>
          <p className="mt-2 text-gray-600">
            Kota Bekasi dan sekitarnya.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 p-7">
          <Clock className="text-green-700" size={30} />
          <h2 className="mt-4 text-xl font-bold">Jam Layanan</h2>
          <p className="mt-2 text-gray-600">
            Jadwal layanan berdasarkan ketersediaan dan konfirmasi
            pemesanan.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 p-7">
          <CreditCard className="text-green-700" size={30} />
          <h2 className="mt-4 text-xl font-bold">Metode Pembayaran</h2>
          <p className="mt-2 text-gray-600">
            Transfer BCA, Mandiri, GoPay, dan DANA.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 p-7">
          <MessageCircle className="text-green-700" size={30} />
          <h2 className="mt-4 text-xl font-bold">WhatsApp</h2>
          <p className="mt-2 text-gray-600">
            Hubungi admin untuk bertanya atau mendapatkan informasi
            layanan.
          </p>
          <a
            href={linkWhatsApp}
            target={nomorWhatsApp ? "_blank" : undefined}
            rel={nomorWhatsApp ? "noopener noreferrer" : undefined}
            className="mt-5 inline-block rounded-full bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
          >
            Hubungi Kami
          </a>
        </div>
      </section>

      <section className="bg-gray-50 px-6 py-14 text-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Ingin rumah lebih bersih dan nyaman?
        </h2>
        <p className="mt-3 text-gray-600">
          Pesan layanan BersihRumah sekarang.
        </p>
        <Link
          href="/pesan"
          className="mt-6 inline-block rounded-full bg-green-700 px-8 py-3 font-semibold text-white hover:bg-green-800"
        >
          Pesan Sekarang
        </Link>
      </section>
    </main>
  );
}
