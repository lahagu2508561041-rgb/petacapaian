import React from 'react'
import { HelpCircle, GraduationCap, Plus } from 'lucide-react'

const STEP_META = {
  1: {
    title: 'Perencanaan Capaian & Tujuan Pembelajaran',
    shortTitle: 'Langkah 1 · CP & TP',
  },
  2: {
    title: 'Input Asesmen Siswa',
    shortTitle: 'Langkah 2 · Asesmen',
  },
  3: {
    title: 'Hasil Analisis AI & Verifikasi Guru',
    shortTitle: 'Langkah 3 · Analisis AI',
  },
}

export default function TopHeader({
  activeStep,
  cpAnalysis,
  totalTps,
  totalStudents,
  onOpenJudgeGuide,
  onNewStudent,
}) {
  const meta = STEP_META[activeStep] || STEP_META[1]

  return (
    <header className="sticky top-0 z-20 pt-safe bg-[#F4F7FC]/70 backdrop-blur-xl backdrop-saturate-150 border-b border-white/70 px-3.5 sm:px-6 lg:px-8 py-2.5 lg:py-0 lg:h-[68px] flex items-center">
      <div className="w-full max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        {/* Kiri: Brand ringkas menyatu dengan kanvas di HP + Judul langkah di Desktop */}
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
          <div className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#2563EB] p-1.5 flex items-center justify-center shrink-0 shadow-[0_6px_14px_-4px_rgba(37,99,235,0.38)]">
            <img
              src="/vektorlogo.png"
              alt="Logo PetaCapaian"
              width={24}
              height={24}
              decoding="async"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="min-w-0 flex-1">
            {/* Tampilan Mobile */}
            <div className="lg:hidden min-w-0">
              <div className="font-display text-[14.5px] sm:text-[15.5px] font-bold tracking-[-0.015em] text-[#0F172A] leading-tight truncate">
                PetaCapaian
              </div>
              <p className="text-[11px] sm:text-[11.5px] font-medium text-slate-500 truncate mt-0.5">
                {meta.shortTitle}
              </p>
            </div>

            {/* Tampilan Desktop */}
            <div className="hidden lg:block">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="num font-mono font-semibold text-[#2563EB] shrink-0">
                  Langkah {activeStep}/3
                </span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="truncate font-medium text-slate-600">
                  {cpAnalysis ? (
                    <>
                      {cpAnalysis.subject} · {cpAnalysis.fase}
                    </>
                  ) : (
                    <>
                      Belum ada CP · <span className="num">{totalTps}</span> TP · <span className="num">{totalStudents}</span> Siswa
                    </>
                  )}
                </span>
              </div>
              <h2 className="font-display text-[16.5px] font-bold text-[#0F172A] tracking-[-0.015em] truncate leading-snug mt-0.5">
                {meta.title}
              </h2>
            </div>
          </div>
        </div>

        {/* Kanan: Aksi Mobile (Kapsul + Siswa & Ikon Bulat Panduan) & Desktop (Pill Panduan & Badge Guru) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onNewStudent}
            className="lg:hidden font-display min-h-[44px] px-3 sm:px-4 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] text-white text-[12px] sm:text-[12.5px] font-semibold tracking-[-0.01em] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_14px_-2px_rgba(37,99,235,0.45)] flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 ios-spring active:scale-[0.95] cursor-pointer"
          >
            <Plus className="w-4 h-4 shrink-0" strokeWidth={2.5} />
            <span>Siswa</span>
          </button>

          {/* Mobile: Tombol Ikon Bulat Panduan */}
          <button
            type="button"
            onClick={onOpenJudgeGuide}
            title="Panduan Penggunaan"
            aria-label="Panduan Penggunaan"
            className="lg:hidden w-11 h-11 rounded-full bg-white/85 backdrop-blur-md border border-white/80 hover:bg-white text-[#2563EB] card-soft flex items-center justify-center shrink-0 ios-spring active:scale-[0.95] cursor-pointer"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          {/* Desktop: Tombol Pill Panduan */}
          <button
            type="button"
            onClick={onOpenJudgeGuide}
            title="Panduan Penggunaan"
            className="hidden lg:flex h-10 px-4 rounded-full border border-white/80 bg-white/80 backdrop-blur-md hover:bg-white text-[12.5px] font-semibold text-slate-700 hover:text-[#1D4ED8] shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] items-center gap-1.5 whitespace-nowrap ios-spring active:scale-[0.96] cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 text-[#2563EB] shrink-0" />
            <span>Panduan</span>
          </button>

          {/* Desktop: Badge Peran Guru (Micro-Square Tag) */}
          <span className="hidden lg:inline-flex h-9 px-3 rounded-md bg-slate-100/90 border border-slate-200/80 text-slate-700 text-xs font-medium items-center gap-1.5 whitespace-nowrap">
            <GraduationCap className="w-3.5 h-3.5 text-slate-500" />
            Guru
          </span>
        </div>
      </div>
    </header>
  )
}
