import Link from "next/link";
import { Heart, Home, Sparkles, Users } from "lucide-react";

export default function TentangKamiPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-green-50 px-6 py-20 text-center">
        <p className="mb-3 font-semibold text-green-700">
          TENTANG BERSIH RUMAH
        </p>
        <h1 className="text-4xl font-bold text-gray-900">
          Rumah Bersih, Hati Lebih Nyaman
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-gray-600">
          BersihRumah hadir untuk membantu keluarga menjaga kebersihan rumah
          sekaligus membuka peluang penghasilan bagi ibu rumah tangga.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center">
        <div>
          <p className="font-semibold text-green-700">SIAPA KAMI?</p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            Solusi kebersihan rumah yang praktis dan terpercaya
          </h2>
          <p className="mt-5 leading-7 text-gray-600">
            BersihRumah adalah layanan jasa kebersihan rumah yang membantu
            pelanggan mendapatkan rumah yang lebih bersih, rapi, dan nyaman
            tanpa harus menghabiskan banyak waktu.
          </p>
          <p className="mt-4 leading-7 text-gray-600">
            Kami menghubungkan pelanggan dengan mitra kebersihan yang siap
            membantu pekerjaan rumah tangga dengan pelayanan yang ramah dan
            penuh tanggung jawab.
          </p>
        </div>

        <div className="rounded-3xl bg-green-50 p-10">
          <div className="grid grid-cols-2 gap-5">
            <div className="rounded-2xl bg-white p-6 text-center">
              <Home className="mx-auto text-green-700" size={32} />
              <p className="mt-3 font-semibold">Rumah Bersih</p>
            </div>
            <div className="rounded-2xl bg-white p-6 text-center">
              <Heart className="mx-auto text-green-700" size={32} />
              <p className="mt-3 font-semibold">Pelayanan Ramah</p>
            </div>
            <div className="rounded-2xl bg-white p-6 text-center">
              <Users className="mx-auto text-green-700" size={32} />
              <p className="mt-3 font-semibold">Pemberdayaan Mitra</p>
            </div>
            <div className="rounded-2xl bg-white p-6 text-center">
              <Sparkles className="mx-auto text-green-700" size={32} />
              <p className="mt-3 font-semibold">Lebih Nyaman</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 px-6 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-gray-900">Misi Kami</h2>
          <p className="mt-5 leading-8 text-gray-600">
            Membantu keluarga memiliki rumah yang bersih dan nyaman, serta
            memberikan kesempatan bagi ibu rumah tangga untuk memperoleh
            penghasilan melalui pekerjaan yang fleksibel.
          </p>
          <Link
            href="/pesan"
            className="mt-8 inline-block rounded-full bg-green-700 px-8 py-3 font-semibold text-white hover:bg-green-800"
          >
            Pesan Layanan
          </Link>
        </div>
      </section>
    </main>
  );
}
