import React, { useEffect } from 'react'
import { X } from 'lucide-react'

export default function JudgeGuideModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[88dvh] overflow-y-auto border border-[#E8EEF7] shadow-2xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm px-5 h-16 border-b border-[#E8EEF7] flex items-center justify-between">
          <div>
            <h3 id="guide-modal-title" className="font-display text-[15.5px] font-bold tracking-[-0.015em] text-[#0F172A]">
              Panduan Penggunaan
            </h3>
            <p className="text-[11.5px] text-slate-500">Alur Start-from-Zero &amp; Verifikasi Guru</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 sm:w-9 sm:h-9 -mr-1.5 sm:mr-0 rounded-full text-slate-500 hover:bg-[#F4F7FC] hover:text-[#0F172A] flex items-center justify-center transition-all duration-150 active:scale-[0.97] cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 text-[13.5px] leading-relaxed text-slate-600">
          <section>
            <h4 className="font-display text-[13px] font-bold text-[#0F172A] mb-2.5">Alur uji cepat</h4>
            <ol className="divide-y divide-[#E8EEF7] border-y border-[#E8EEF7]">
              {[
                ['Mulai dari nol', 'Kondisi awal 0 CP, 0 TP, 0 Siswa. Klik “Gunakan Contoh CP”, lalu “Analisis CP dengan AI”.'],
                ['Verifikasi TP', 'Edit teks kartu TP bila perlu, aktifkan sakelar “Disetujui Guru”, lanjut ke Asesmen.'],
                ['Input satu siswa', 'Isi nama, rubrik formatif, dan skor sumatif per TP, lalu “Simpan & Lihat Analisis AI”.'],
                ['Verifikasi & laporan', 'Buka “Lihat Dasar Data AI”, putuskan Setujui/Edit/Tolak, lalu buka Pratinjau Laporan.'],
              ].map(([t, d], i) => (
                <li key={t} className="py-3 flex gap-3 items-baseline">
                  <span className="num font-mono text-xs font-semibold tracking-wider text-slate-400 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p>
                    <strong className="text-[#0F172A] font-semibold">{t}.</strong> {d}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h4 className="font-display text-[13px] font-bold text-[#0F172A] mb-2.5">Aturan status (KKTP 75)</h4>
            <ul className="divide-y divide-[#E8EEF7] border-y border-[#E8EEF7]">
              <li className="py-3 flex gap-3 items-start">
                <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium bg-slate-100/90 text-slate-700 border border-slate-200/80 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                  Tuntas
                </span>
                <span>
                  Sumatif ≥ 75 <strong>dan</strong> formatif Baik / Sangat Baik.
                </span>
              </li>
              <li className="py-3 flex gap-3 items-start">
                <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium bg-slate-100/90 text-slate-700 border border-slate-200/80 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
                  Penguatan
                </span>
                <span>
                  Salah satu syarat terpenuhi, satu lagi belum.
                </span>
              </li>
              <li className="py-3 flex gap-3 items-start">
                <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium bg-slate-100/90 text-slate-700 border border-slate-200/80 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48]" />
                  Remedial
                </span>
                <span>
                  Sumatif &lt; 75 <strong>dan</strong> formatif Perlu Bimbingan / Cukup.
                </span>
              </li>
            </ul>
            <p className="num mt-3 text-[12px] bg-[#F4F7FC] border border-[#E8EEF7] rounded-xl px-3.5 py-2.5 text-slate-700">
              Progres CP = ((Tuntas×1 + Penguatan×0.5) / Total TP) × 100%
            </p>
            <p className="text-[11.5px] text-slate-500 mt-2">
              Data tersimpan otomatis di localStorage <span className="num font-semibold">petacapaian_data_v1</span>.
            </p>
          </section>
        </div>

        <div className="px-5 py-3.5 border-t border-[#E8EEF7] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="font-display min-h-[44px] sm:min-h-0 sm:h-10 px-5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] text-white text-[13px] font-semibold tracking-[-0.01em] shadow-[0_4px_12px_-3px_rgba(37,99,235,0.4)] transition-all duration-150 active:scale-[0.97] cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}
