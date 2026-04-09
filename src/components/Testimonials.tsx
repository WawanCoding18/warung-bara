export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#FDFAF5] px-6 py-10">
      <p className="text-xs tracking-widest text-[#C17D3C] mb-2">
        ULASAN
      </p>

      <h2 className="text-2xl text-[#2C1A0E] mb-6">
        Kata Mereka
      </h2>

      <div className="flex gap-4 overflow-x-auto">
        <div className="min-w-50 bg-white border rounded p-4">
          <p className="text-sm text-[#5A4030]">
            &quot;Kopi terenak!&quot;
          </p>
          <p className="text-xs text-[#9E8B78] mt-2">
            — Reza
          </p>
        </div>

        <div className="min-w-50 bg-white border rounded p-4">
          <p className="text-sm text-[#5A4030]">
            &quot;Latte-nya mantap&quot;
          </p>
          <p className="text-xs text-[#9E8B78] mt-2">
            — Dina
          </p>
        </div>
      </div>
    </section>
  )
}