export default function LocationSection() {
  return (
    <section id="lokasi" className="bg-[#FDFAF5] px-6 py-12">
      
      {/* Label */}
      <p className="text-[11px] tracking-[3px] text-[#C17D3C] mb-2">
        LOKASI KAMI
      </p>

      {/* Title */}
      <h2 className="text-2xl text-[#2C1A0E] mb-4">
        Temukan Bara Coffee
      </h2>

      {/* Deskripsi */}
      <p className="text-sm text-[#7A6455] mb-6 max-w-md">
        Datang langsung dan rasakan pengalaman kopi terbaik kami di tempat yang nyaman dan hangat.
      </p>

      {/* Maps */}
      <div className="w-full h-75 rounded-lg overflow-hidden border border-[#E8D9C6]">
        <iframe
          src="https://www.google.com/maps?q=Bandung&output=embed"
          width="100%"
          height="100%"
          loading="lazy"
          className="border-0"
        ></iframe>
      </div>

      {/* Info tambahan */}
      <div className="mt-6 text-sm text-[#5A4030] space-y-2">
        <p>📍 Bandung, Jawa Barat</p>
        <p>🕒 08.00 - 22.00 WIB</p>
        <p>📞 +62 812-3456-7890</p>
      </div>

      {/* CTA */}
      <a
        href="https://wa.me/6281234567890"
        target="_blank"
        className="inline-block mt-6 bg-[#C17D3C] text-white px-6 py-2 rounded-md text-sm"
      >
        Hubungi via WhatsApp
      </a>
    </section>
  );
}