import React, { useState } from 'react'
import {
  Plus,
  BookOpenCheck,
  ClipboardEdit,
  SlidersHorizontal,
  FileCheck,
  RotateCcw,
} from 'lucide-react'

export default function Sidebar({
  activeStep,
  reportModalOpen,
  onSelectStep,
  onNewStudent,
  onOpenReportModal,
  onResetAll,
  classProgressPercent,
  totalStudents,
  totalTps,
  verifiedTpCount,
}) {
  const [confirmReset, setConfirmReset] = useState(false)

  const navItems = [
    {
      key: 'step-1',
      label: 'CP & TP',
      icon: BookOpenCheck,
      meta: `${totalTps} TP`,
      active: !reportModalOpen && activeStep === 1,
      onClick: () => onSelectStep(1),
    },
    {
      key: 'step-2',
      label: 'Input Asesmen',
      icon: ClipboardEdit,
      meta: `${totalStudents} Siswa`,
      active: !reportModalOpen && activeStep === 2,
      onClick: () => onSelectStep(2),
    },
    {
      key: 'step-3',
      label: 'Hasil Analisis AI',
      icon: SlidersHorizontal,
      meta: totalStudents > 0 ? 'Siap' : '—',
      active: !reportModalOpen && activeStep === 3,
      onClick: () => onSelectStep(3),
    },
    {
      key: 'report',
      label: 'Pratinjau Laporan',
      icon: FileCheck,
      meta: '3 Peran',
      active: Boolean(reportModalOpen),
      onClick: onOpenReportModal,
    },
  ]

  const handleResetClick = () => {
    if (!confirmReset) {
      setConfirmReset(true)
      setTimeout(() => setConfirmReset(false), 4500)
      return
    }
    setConfirmReset(false)
    onResetAll()
  }

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-[276px] shrink-0 bg-white/80 backdrop-blur-xl text-[#0F172A] border-r border-white/80 shadow-[1px_0_24px_-12px_rgba(15,23,42,0.08)] lg:min-h-dvh lg:sticky lg:top-0 lg:h-dvh">
      {/* Brand Logo */}
      <div className="h-[68px] px-5 flex items-center gap-3 border-b border-[#E8EEF7]/80">
        <div className="w-10 h-10 rounded-xl bg-[#2563EB] p-1.5 flex items-center justify-center shrink-0 shadow-[0_6px_16px_-4px_rgba(37,99,235,0.4)]">
          <img
            src="/vektorlogo.png"
            alt="Logo PetaCapaian"
            width={26}
            height={26}
            decoding="async"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="min-w-0 leading-tight">
          <h1 className="font-display text-[16px] font-bold tracking-[-0.015em] text-[#0F172A]">PetaCapaian</h1>
          <p className="text-[11px] text-slate-500 truncate mt-0.5">Analisis Ketercapaian SD</p>
        </div>
      </div>

      <div className="flex-1 min-h-0 px-4 pt-5 pb-4 flex flex-col justify-between overflow-y-auto">
        <div className="space-y-6">
          {/* Tombol Aksi Utama Kapsul */}
          <button
            type="button"
            onClick={onNewStudent}
            className="font-display w-full h-11 px-4 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] text-white text-[13.5px] font-semibold tracking-[-0.01em] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_14px_-2px_rgba(37,99,235,0.45)] ios-spring active:scale-[0.96] cursor-pointer flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" strokeWidth={2.5} />
            <span>Input Siswa Baru</span>
          </button>

          {/* Navigasi Kapsul */}
          <nav aria-label="Navigasi utama desktop">
            <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Menu Utama</p>
            <ul className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={item.onClick}
                      aria-current={item.active ? 'page' : undefined}
                      className={`font-display w-full h-11 px-4 rounded-full flex items-center justify-between gap-2 text-left text-[13.5px] ios-spring active:scale-[0.96] cursor-pointer ${
                        item.active
                          ? 'bg-[#2563EB] text-white font-semibold shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_14px_-2px_rgba(37,99,235,0.45)]'
                          : 'text-slate-600 font-medium hover:bg-white/75 hover:text-[#2563EB]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-[18px] h-[18px] shrink-0 ${item.active ? 'text-white' : 'text-slate-400'}`}
                          strokeWidth={item.active ? 2.25 : 1.9}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span
                        className={`num font-mono text-[11px] px-1.5 py-0.5 rounded-md shrink-0 font-medium ${
                          item.active
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-100/90 text-slate-500'
                        }`}
                      >
                        {item.meta}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>

        {/* Kartu Ringkasan Progres Kelas & Reset */}
        <div className="mt-6 space-y-3">
          <div className="rounded-2xl bg-[#F4F7FC] border border-[#E8EEF7] p-4 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="font-display text-[12.5px] font-semibold text-slate-700">Progres Kelas</span>
              <span className="num text-xl font-bold leading-none text-[#2563EB]">{classProgressPercent}%</span>
            </div>
            <div className="h-2 bg-[#DBEAFE] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
                style={{ width: `${classProgressPercent}%` }}
              />
            </div>
            <dl className="grid grid-cols-2 gap-2 pt-2.5 border-t border-[#E8EEF7] text-[12px]">
              <div>
                <dt className="text-slate-500 text-[11px]">Siswa Dinilai</dt>
                <dd className="num font-semibold text-[#0F172A] mt-0.5">{totalStudents}</dd>
              </div>
              <div>
                <dt className="text-slate-500 text-[11px]">TP Disetujui</dt>
                <dd className="num font-semibold text-[#0F172A] mt-0.5">
                  {verifiedTpCount}/{totalTps}
                </dd>
              </div>
            </dl>
          </div>
          <button
            type="button"
            onClick={handleResetClick}
            className={`w-full h-10 rounded-full text-[12px] font-semibold flex items-center justify-center gap-2 transition-all duration-150 active:scale-[0.97] cursor-pointer border ${
              confirmReset
                ? 'bg-[#E11D48] border-[#E11D48] text-white shadow-[0_4px_12px_-2px_rgba(225,29,72,0.35)]'
                : 'bg-white border-[#E8EEF7] text-slate-600 hover:border-[#FECDD3] hover:bg-[#FFE4E6] hover:text-[#E11D48]'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {confirmReset ? 'Klik lagi untuk konfirmasi' : 'Reset ke Nol (0)'}
          </button>
        </div>
      </div>
    </aside>
  )
}
