import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="text-xl font-bold text-green-700">BersihRumah</h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              Solusi praktis untuk membantu menjaga rumah tetap bersih, rapi,
              dan nyaman.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">Navigasi</h3>
            <div className="mt-3 flex flex-col gap-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-green-700">
                Beranda
              </Link>
              <Link href="/layanan" className="hover:text-green-700">
                Layanan
              </Link>
              <Link href="/harga" className="hover:text-green-700">
                Harga
              </Link>
              <Link href="/tentang" className="hover:text-green-700">
                Tentang Kami
              </Link>
              <Link href="/kontak" className="hover:text-green-700">
                Kontak
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">Area Layanan</h3>
            <p className="mt-3 text-sm text-gray-600">
              Kota Bekasi dan sekitarnya.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6 text-center">
          <p className="text-sm text-gray-500">
            © 2026 BersihRumah. Semua hak dilindungi.
          </p>
          <Link
            href="/admin/login"
            className="mt-3 inline-block text-xs text-gray-500 hover:text-green-700"
          >
            Login Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
