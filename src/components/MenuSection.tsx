export default function MenuSection() {
  return (
    <section id="menu" className="bg-[#FDFAF5] px-6 py-10">
      <p className="text-xs tracking-widest text-[#C17D3C] mb-2">
        MENU UNGGULAN
      </p>

      <h2 className="text-2xl text-[#2C1A0E] mb-6">
        Pilihan Terbaik Kami
      </h2>

      <div className="grid grid-cols-1 gap-4">
        <div className="bg-white border rounded p-4">
          <h3 className="text-[#2C1A0E]">Bara Espresso</h3>
          <p className="text-sm text-[#9E8B78]">
            Bold & intense
          </p>
          <p className="text-[#C17D3C] mt-2">Rp 28.000</p>
        </div>

        <div className="bg-white border rounded p-4">
          <h3 className="text-[#2C1A0E]">Latte</h3>
          <p className="text-sm text-[#9E8B78]">
            Creamy & smooth
          </p>
          <p className="text-[#C17D3C] mt-2">Rp 35.000</p>
        </div>
      </div>
    </section>
  )
}