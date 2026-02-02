export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="font-bold text-lg mb-4">Tentang Ansor NU</h3>
            <p className="text-sm leading-relaxed opacity-90">
              Gerakan Pemuda Ansor adalah organisasi yang berkomitmen pada nilai-nilai Amanah, Khidmah, dan Kebermanfaatan. Platform e-commerce ini adalah sarana untuk mendukung kemandirian ekonomi organisasi.
            </p>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="font-bold text-lg mb-4">Hubungi Kami</h3>
            <div className="text-sm space-y-2">
              <p>
                <span className="font-semibold">Email:</span> info@ansor-nu.org
              </p>
              <p>
                <span className="font-semibold">Telepon:</span> (021) 123-4567
              </p>
              <p>
                <span className="font-semibold">Alamat:</span> Jl. Gatot Subroto, Jakarta, Indonesia
              </p>
            </div>
          </div>

          {/* Values Section */}
          <div>
            <h3 className="font-bold text-lg mb-4">Nilai-Nilai Kami</h3>
            <ul className="text-sm space-y-2">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary rounded-full"></span>
                Amanah (Tanggung Jawab)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary rounded-full"></span>
                Khidmah (Pelayanan)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary rounded-full"></span>
                Kebermanfaatan (Utilitas)
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="text-center text-sm opacity-80">
            <p>
              © {currentYear} Gerakan Pemuda Ansor Nahdlatul Ulama. Semua hak dilindungi. Dibuat dengan khidmah untuk
              organisasi dan umat.
            </p>
            <div className="mt-4 flex justify-center gap-4 text-xs">
              <a href="#" className="hover:underline">
                Kebijakan Privasi
              </a>
              <span>|</span>
              <a href="#" className="hover:underline">
                Syarat & Ketentuan
              </a>
              <span>|</span>
              <a href="#" className="hover:underline">
                Hubungi Kami
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
