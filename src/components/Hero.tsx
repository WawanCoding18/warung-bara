export default function Hero() {
  return (
    <section className="bg-[#2C1A0E] text-[#F5ECD7] px-6 py-12">
      
      {/* Badge */}
      <div className="mb-4">
        <span className="text-[10px] tracking-widest text-[#E8C17A] border border-[#C17D3C]/40 px-3 py-1 rounded-full">
          SPECIALTY COFFEE · BANDUNG
        </span>
      </div>

      {/* Title */}
      <h1 className="text-3xl leading-tight mb-4">
        Dari Biji <span className="text-[#C17D3C]">Terbaik</span>, <br />
        Untuk Cangkirmu
      </h1>

      {/* Description */}
      <p className="text-sm text-[#9E8B78] mb-6">
        Nikmati kopi autentik Nusantara, diseduh dengan penuh dedikasi untuk pengalaman terbaik.
      </p>

      {/* Button */}
      <div className="flex gap-3">
        <button className="bg-[#C17D3C] text-white px-5 py-2 rounded">
          Lihat Menu
        </button>

        <button className="border border-[#C9B99A]/40 text-[#C9B99A] px-5 py-2 rounded">
          Tentang Kami
        </button>
      </div>

    </section>
  )
}