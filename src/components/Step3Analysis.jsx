import React, { useState, useEffect } from 'react'
import {
  Plus,
  ChevronDown,
  ChevronUp,
  Check,
  Pencil,
  X,
  Trash2,
  SlidersHorizontal,
  Layers,
} from 'lucide-react'
import { generateTeacherReflections } from '../utils/aiEngine'

/* --- Komponen Ikon Tactile Soft-3D Duotone Kustom --- */

// Remedial: Duotone buku terbuka / blok fondasi belajar (#E11D48 + #FB7185)
function DuotoneRemedialIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Lapis transparan belakang: bayangan lembaran/fondasi buku */}
      <path
        d="M3.75 6.75C3.75 5.50736 4.75736 4.5 6 4.5H11.25V17.25H6C4.75736 17.25 3.75 16.2426 3.75 15V6.75Z"
        fill="#FB7185"
        fillOpacity="0.32"
      />
      <path
        d="M20.25 6.75C20.25 5.50736 19.2426 4.5 18 4.5H12.75V17.25H18C19.2426 17.25 20.25 16.2426 20.25 15V6.75Z"
        fill="#FB7185"
        fillOpacity="0.32"
      />
      {/* Blok fondasi tebal & sampul utama */}
      <path
        d="M3.5 16.25C3.5 15.2835 4.2835 14.5 5.25 14.5H11.25V19.5H5.25C4.2835 19.5 3.5 18.7165 3.5 17.75V16.25Z"
        fill="#E11D48"
      />
      <path
        d="M20.5 16.25C20.5 15.2835 19.7165 14.5 18.75 14.5H12.75V19.5H18.75C19.7165 19.5 20.5 18.7165 20.5 17.75V16.25Z"
        fill="#E11D48"
      />
      {/* Garis batas kontur presisi & tulang buku */}
      <path
        d="M12 4.5V19.5"
        stroke="#E11D48"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4.5 5.25C6 5 9.5 5 12 6.75C14.5 5 18 5 19.5 5.25"
        stroke="#E11D48"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Tanda bookmark / fokus bimbingan */}
      <rect x="7" y="7.5" width="2.5" height="4" rx="1" fill="#E11D48" />
    </svg>
  )
}

// Penguatan: Duotone kompas petunjuk & anak tangga progres (#D97706 + #FBBF24)
function DuotonePenguatanIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Lapis transparan: latar anak tangga & busur pemandu */}
      <rect x="4" y="14" width="4" height="6" rx="1.5" fill="#FBBF24" fillOpacity="0.3" />
      <rect x="10" y="10" width="4" height="10" rx="1.5" fill="#FBBF24" fillOpacity="0.3" />
      <rect x="16" y="6" width="4" height="14" rx="1.5" fill="#FBBF24" fillOpacity="0.35" />
      {/* Kompas / jarum arah naik solid */}
      <path
        d="M14.5 4.5L19.5 4.5L19.5 9.5"
        stroke="#D97706"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 15.5L19 5"
        stroke="#D97706"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Titik pijakan anak tangga solid */}
      <circle cx="6" cy="14" r="1.5" fill="#D97706" />
      <circle cx="12" cy="10" r="1.5" fill="#D97706" />
      <circle cx="18" cy="6" r="1.75" fill="#D97706" />
    </svg>
  )
}

// Pengayaan: Duotone bendera puncak capaian & bintang prestasi (#059669 + #34D399)
function DuotonePengayaanIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Lapis transparan: kibaran bendera lapis kedua & cahaya bintang */}
      <path
        d="M5.5 13.5C8 12.5 11 15 14 13.5C16.5 12.25 18 13 18.5 13.5V6C18 5.5 16.5 4.75 14 6C11 7.5 8 5 5.5 6V13.5Z"
        fill="#34D399"
        fillOpacity="0.3"
      />
      {/* Tiang bendera tegak kokoh */}
      <path
        d="M5 3.5V20.5"
        stroke="#059669"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Kibaran bendera utama solid dengan lekukan dinamis */}
      <path
        d="M5.5 4.75C8 3.5 11 6 14 4.5C16.5 3.25 18.2 4 19 4.75V11.5C18.2 10.75 16.5 10 14 11.25C11 12.75 8 10.25 5.5 11.5V4.75Z"
        fill="#059669"
      />
      {/* Bintang kecil / puncak capaian di atas tiang */}
      <circle cx="5" cy="3.5" r="1.5" fill="#059669" />
      {/* Sparkle bintang prestasi */}
      <path
        d="M17.5 15.5L18.2 17.2L20 17.5L18.6 18.7L19 20.5L17.5 19.6L16 20.5L16.4 18.7L15 17.5L16.8 17.2L17.5 15.5Z"
        fill="#059669"
      />
    </svg>
  )
}

const STATUS_DOT = {
  Tuntas: 'bg-[#059669]',
  'Perlu Penguatan': 'bg-[#D97706]',
  'Perlu Remedial': 'bg-[#E11D48]',
}

const GROUP_DOT = {
  Pengayaan: 'bg-[#059669]',
  Penguatan: 'bg-[#D97706]',
  Remedial: 'bg-[#E11D48]',
}

function EditorialBadge({ dotColor, label }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium bg-slate-100/90 text-slate-700 border border-slate-200/80 whitespace-nowrap">
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColor || 'bg-slate-400'}`} />
      <span>{label}</span>
    </span>
  )
}

export default function Step3Analysis({
  tps,
  classSummary,
  highlightedStudentId,
  onSelectHighlight,
  onUpdateDecision,
  onDeleteStudent,
  onAddNextStudent,
}) {
  const { evaluatedStudents, groups } = classSummary
  const [showDataBasis, setShowDataBasis] = useState(false)
  const [isEditingAdvice, setIsEditingAdvice] = useState(false)
  const [draftAdvice, setDraftAdvice] = useState('')
  const [activeGroupFilter, setActiveGroupFilter] = useState('Semua')
  const [activeView, setActiveView] = useState('detail')

  const activeEntry =
    evaluatedStudents.find((s) => s.student.id === highlightedStudentId) ||
    evaluatedStudents[evaluatedStudents.length - 1] ||
    null

  useEffect(() => {
    setIsEditingAdvice(false)
    setShowDataBasis(false)
  }, [activeEntry?.student?.id])

  if (evaluatedStudents.length === 0) {
    return (
      <div className="bg-white border border-[#E8EEF7] rounded-2xl card-soft p-7 sm:p-10 text-center space-y-3.5 animate-fade-in">
        <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mx-auto">
          <SlidersHorizontal className="w-6 h-6" />
        </div>
        <h3 className="font-display text-[16px] font-bold text-[#0F172A]">Belum ada hasil analisis</h3>
        <p className="text-[13.5px] text-slate-500 max-w-md mx-auto">
          Masukkan minimal satu data asesmen siswa di Langkah 2 untuk melihat analisis ketercapaian berbasis AI.
        </p>
        <button
          type="button"
          onClick={onAddNextStudent}
          className="font-display w-full sm:w-auto justify-center min-h-[46px] sm:min-h-0 sm:h-11 px-5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] text-white text-[13.5px] font-semibold tracking-[-0.01em] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.42)] inline-flex items-center gap-2 transition-all duration-150 active:scale-[0.97] cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} />
          Input Siswa Pertama
        </button>
      </div>
    )
  }

  const { student, eval: ev } = activeEntry
  const decision = student.aiDecision || { status: 'pending', customAdvice: '' }
  const displayedAdvice =
    decision.status === 'edited' && decision.customAdvice ? decision.customAdvice : ev.aiRecommendation
  const reflections = generateTeacherReflections(evaluatedStudents, tps)

  const startEdit = () => {
    setDraftAdvice(displayedAdvice)
    setIsEditingAdvice(true)
  }
  const saveEdit = () => {
    onUpdateDecision(student.id, { status: 'edited', customAdvice: draftAdvice.trim() || ev.aiRecommendation })
    setIsEditingAdvice(false)
  }

  const toggleGroupFilter = (groupKey) => {
    setActiveGroupFilter((prev) => (prev === groupKey ? 'Semua' : groupKey))
  }

  const handleSelectStudentFromClass = (studentId) => {
    onSelectHighlight(studentId)
    setActiveView('detail')
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const decisionMeta = {
    approved: { label: 'Disetujui Guru', dot: 'bg-[#059669]' },
    edited: { label: 'Diedit & disetujui Guru', dot: 'bg-[#2563EB]' },
    rejected: { label: 'Ditolak Guru', dot: 'bg-[#E11D48]' },
    pending: { label: 'Menunggu verifikasi Guru', dot: 'bg-[#D97706]' },
  }[decision.status]

  const groupCards = [
    {
      key: 'Remedial',
      label: 'Remedial',
      desc: 'Bimbingan konsep dasar',
      icon: DuotoneRemedialIcon,
      tileClass:
        'bg-gradient-to-br from-rose-50 via-rose-100/90 to-rose-200/70 border border-rose-200/70 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_6px_14px_-4px_rgba(225,29,72,0.18)]',
      list: groups.Remedial,
    },
    {
      key: 'Penguatan',
      label: 'Penguatan',
      desc: 'Latihan terbimbing',
      icon: DuotonePenguatanIcon,
      tileClass:
        'bg-gradient-to-br from-amber-50 via-amber-100/90 to-amber-200/70 border border-amber-200/70 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_6px_14px_-4px_rgba(217,119,6,0.18)]',
      list: groups.Penguatan,
    },
    {
      key: 'Pengayaan',
      label: 'Pengayaan',
      desc: 'Tantangan lanjutan',
      icon: DuotonePengayaanIcon,
      tileClass:
        'bg-gradient-to-br from-emerald-50 via-emerald-100/90 to-emerald-200/70 border border-emerald-200/70 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),0_6px_14px_-4px_rgba(5,150,105,0.18)]',
      list: groups.Pengayaan,
    },
  ]

  const filteredStudents =
    activeGroupFilter === 'Semua' ? evaluatedStudents : groups[activeGroupFilter] || []

  return (
    <div className="space-y-4 lg:space-y-5 animate-fade-in">
      {/* Bar Atas: iOS Segmented Control (Detail Siswa | Peta Kelas) + Input Siswa Berikutnya */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Tampilan hasil analisis"
          className="bg-slate-200/70 backdrop-blur-md p-1 rounded-full grid grid-cols-2 w-full sm:w-auto sm:min-w-[290px] border border-white/60 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'detail'}
            onClick={() => setActiveView('detail')}
            className={`font-display min-h-[44px] sm:min-h-0 sm:h-9 px-3 sm:px-4 rounded-full text-[12.5px] sm:text-[13px] flex items-center justify-center gap-1.5 ios-spring active:scale-[0.96] cursor-pointer ${
              activeView === 'detail'
                ? 'bg-white text-[#0F172A] font-semibold shadow-[0_2px_8px_-2px_rgba(15,23,42,0.14)]'
                : 'text-slate-500 font-medium hover:text-slate-800'
            }`}
          >
            <span className="truncate">Detail Siswa</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'class'}
            onClick={() => setActiveView('class')}
            className={`font-display min-h-[44px] sm:min-h-0 sm:h-9 px-3 sm:px-4 rounded-full text-[12.5px] sm:text-[13px] flex items-center justify-center gap-1.5 ios-spring active:scale-[0.96] cursor-pointer ${
              activeView === 'class'
                ? 'bg-white text-[#0F172A] font-semibold shadow-[0_2px_8px_-2px_rgba(15,23,42,0.14)]'
                : 'text-slate-500 font-medium hover:text-slate-800'
            }`}
          >
            <span className="truncate">Peta Kelas</span>
            <span className="num font-mono text-[11px] text-slate-500 font-semibold shrink-0">
              {evaluatedStudents.length}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={onAddNextStudent}
          className="font-display w-full sm:w-auto justify-center min-h-[44px] sm:min-h-0 sm:h-10 px-5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] text-white text-[13px] font-semibold tracking-[-0.01em] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_14px_-2px_rgba(37,99,235,0.45)] flex items-center gap-2 self-start sm:self-auto ios-spring active:scale-[0.96] cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} />
          Input Siswa Berikutnya
        </button>
      </div>

      {activeView === 'detail' ? (
        <div key="detail-view" className="space-y-4 lg:space-y-5 anim-panel-in">
          {/* 1. Hero Card Biru (#2563EB) — Sorotan Siswa Aktif */}
      <section className="relative rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white p-5 sm:p-6 hero-shadow overflow-hidden">
        <div className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 w-52 h-52 rounded-full bg-white/5" />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-3 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11.5px] font-semibold uppercase tracking-wider text-blue-100">
                Evaluasi Siswa Aktif
              </span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white text-xs font-semibold text-slate-800 shadow-sm">
                <span className={`w-1.5 h-1.5 rounded-full ${GROUP_DOT[ev.group] || 'bg-[#2563EB]'}`} />
                <span>{ev.group}</span>
              </span>
            </div>

            <h2 className="font-display text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-white leading-tight truncate">
              {student.name}
            </h2>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/15 backdrop-blur-md border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] text-white font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                Tuntas <strong className="num font-bold">{ev.counts.tuntas}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/15 backdrop-blur-md border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] text-white font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBBF24]" />
                Penguatan <strong className="num font-bold">{ev.counts.penguatan}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/15 backdrop-blur-md border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] text-white font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FB7185]" />
                Remedial <strong className="num font-bold">{ev.counts.remedial}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/15 backdrop-blur-md border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] text-white font-medium">
                Rata-rata sumatif <strong className="num font-bold">{ev.avgSumatif}</strong>
              </span>
            </div>
          </div>

          <div className="w-full lg:w-64 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] p-4 shrink-0">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-[12px] font-semibold text-blue-100">Progres Capaian (CP)</span>
              <span className="num text-3xl font-bold text-white leading-none">{ev.progressPercent}%</span>
            </div>
            <div className="h-2 bg-white/25 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-500 ease-out"
                style={{ width: `${ev.progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Kartu Putih Rincian per TP, Saran Tindak Lanjut & Transparansi AI */}
      <section className="bg-white/95 border border-[#E8EEF7] rounded-2xl card-soft overflow-hidden">
        {/* Ketercapaian per TP */}
        <div className="px-4 sm:px-6 pt-4 pb-2">
          <h3 className="font-display text-[13.5px] font-bold text-[#0F172A] mb-1">
            Ketercapaian per Tujuan Pembelajaran
          </h3>
          <ul className="divide-y divide-[#E8EEF7]">
            {ev.tpEvaluations.map((item, idx) => (
              <li
                key={item.tpId}
                style={{ '--i': idx }}
                className="anim-stagger-item py-3.5 flex flex-col lg:flex-row lg:items-center gap-2.5 lg:gap-4"
              >
                <div className="flex items-start lg:items-center justify-between gap-2.5 lg:flex-1 min-w-0">
                  <div className="flex items-baseline lg:items-center gap-2.5 min-w-0">
                    <span className="num font-mono text-xs font-semibold tracking-wider text-[#2563EB] shrink-0">
                      {item.tpCode.replace('TP ', 'TP.0')}
                    </span>
                    <span className="font-display text-[14px] font-semibold text-[#0F172A] leading-snug">
                      {item.tpTitle}
                    </span>
                  </div>
                  <span className="lg:hidden shrink-0">
                    <EditorialBadge dotColor={STATUS_DOT[item.status]} label={item.status} />
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-slate-500 shrink-0">
                  <span>
                    Formatif: <strong className="text-slate-800 font-semibold">{item.formatif}</strong>
                  </span>
                  <span>
                    Sumatif:{' '}
                    <strong className={`num font-bold ${item.sumatifPass ? 'text-[#059669]' : 'text-[#E11D48]'}`}>
                      {item.sumatif}
                    </strong>
                  </span>
                  <span className="hidden lg:inline-flex w-[144px] justify-end">
                    <EditorialBadge dotColor={STATUS_DOT[item.status]} label={item.status} surface="soft" />
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Saran Tindak Lanjut & Verifikasi Guru */}
        <div className="border-t border-[#E8EEF7] bg-[#FAFBFD]">
          <div className="p-4 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display text-[13.5px] font-bold text-[#0F172A]">
                Saran Tindak Lanjut &amp; Catatan Evaluasi
              </h4>
              <EditorialBadge dotColor={decisionMeta.dot} label={decisionMeta.label} surface="bordered" />
            </div>

            {isEditingAdvice ? (
              <textarea
                rows={3}
                value={draftAdvice}
                onChange={(e) => setDraftAdvice(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-[#DCE5F2] bg-white text-[13.5px] leading-[1.65] text-slate-800 focus:outline-none focus:border-[#2563EB]"
              />
            ) : (
              <p
                className={`text-[13.5px] leading-[1.7] ${
                  decision.status === 'rejected' ? 'line-through text-slate-400' : 'text-slate-700'
                }`}
              >
                {displayedAdvice}
              </p>
            )}

            {/* Pertimbangan Refleksi Guru (Terintegrasi rapi) */}
            {reflections.length > 0 && (
              <div className="pt-3.5 mt-3 border-t border-[#E8EEF7]">
                <p className="text-[11.5px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Pertimbangan Refleksi Guru
                </p>
                <ul className="space-y-1.5 text-[12.5px] text-slate-600 leading-relaxed">
                  {reflections.slice(0, 2).map((q, idx) => (
                    <li key={idx} className="flex gap-2 items-baseline">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0 translate-y-[-1px]" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Bar Tombol Verifikasi Guru */}
          <div className="px-4 sm:px-6 py-3.5 bg-[#F4F7FC] border-t border-[#E8EEF7]">
            {isEditingAdvice ? (
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={saveEdit}
                  className="font-display flex-1 sm:flex-initial justify-center min-h-[44px] sm:min-h-0 sm:h-10 px-4 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] text-white text-[12.5px] font-semibold shadow-[0_4px_12px_-3px_rgba(37,99,235,0.4)] flex items-center gap-1.5 transition-all duration-150 active:scale-[0.97] cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  Simpan &amp; Setujui
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingAdvice(false)}
                  className="min-h-[44px] sm:min-h-0 sm:h-10 px-4 rounded-full border border-[#E2E8F0] bg-white text-slate-700 text-[12.5px] font-semibold hover:bg-slate-50 transition-all duration-150 active:scale-[0.97] cursor-pointer"
                >
                  Batal
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onUpdateDecision(student.id, { status: 'approved', customAdvice: '' })}
                  className={`font-display min-h-[44px] sm:min-h-0 sm:h-10 px-2 sm:px-4 rounded-full text-[12px] sm:text-[12.5px] font-semibold flex items-center justify-center gap-1 sm:gap-1.5 border transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                    decision.status === 'approved'
                      ? 'bg-[#059669] border-[#059669] text-white shadow-[0_4px_12px_-3px_rgba(5,150,105,0.42)] hover:bg-[#047857]'
                      : 'bg-[#2563EB] border-[#2563EB] text-white shadow-[0_4px_12px_-3px_rgba(37,99,235,0.38)] hover:bg-[#1D4ED8] active:bg-[#1E40AF]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} />
                  <span className="truncate">{decision.status === 'approved' ? 'Disetujui' : 'Setujui'}</span>
                </button>
                <button
                  type="button"
                  onClick={startEdit}
                  className={`min-h-[44px] sm:min-h-0 sm:h-10 px-2 sm:px-4 rounded-full text-[12px] sm:text-[12.5px] font-semibold flex items-center justify-center gap-1 sm:gap-1.5 border transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                    decision.status === 'edited'
                      ? 'bg-white border-[#2563EB] text-[#1D4ED8] hover:bg-[#EFF6FF]'
                      : 'bg-white border-[#E2E8F0] text-slate-700 hover:bg-[#EFF6FF] hover:border-[#BFDBFE] hover:text-[#1D4ED8]'
                  }`}
                >
                  <Pencil className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Edit Saran</span>
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateDecision(student.id, { status: 'rejected' })}
                  className={`min-h-[44px] sm:min-h-0 sm:h-10 px-2 sm:px-4 rounded-full text-[12px] sm:text-[12.5px] font-semibold flex items-center justify-center gap-1 sm:gap-1.5 border transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                    decision.status === 'rejected'
                      ? 'bg-[#E11D48] border-[#E11D48] text-white shadow-[0_4px_12px_-3px_rgba(225,29,72,0.42)] hover:bg-[#BE123C]'
                      : 'bg-white border-[#E2E8F0] text-slate-700 hover:bg-[#FFE4E6] hover:border-[#FECDD3] hover:text-[#E11D48]'
                  }`}
                >
                  <X className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Tolak</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Panel Buka-Tutup: Lihat Dasar Data AI (Transparansi) */}
        <div className="border-t border-[#E8EEF7]">
          <button
            type="button"
            onClick={() => setShowDataBasis((v) => !v)}
            className="w-full px-4 sm:px-6 min-h-[52px] flex items-center justify-between text-left hover:bg-[#F8FAFD] active:bg-[#EFF6FF]/60 transition-all duration-150 cursor-pointer"
          >
            <span className="font-display text-[13px] font-bold text-[#0F172A] flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4" />
              </span>
              Lihat Dasar Data AI (Transparansi)
            </span>
            {showDataBasis ? (
              <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
            )}
          </button>

          {showDataBasis && (
            <div className="px-4 sm:px-6 pb-5 pt-3 border-t border-[#E8EEF7] bg-[#F8FAFD] space-y-3">
              <div className="bg-white border border-[#E8EEF7] rounded-xl px-4 py-3 text-[13px] text-slate-600 leading-relaxed">
                Ringkasan dasar analisis untuk <strong className="text-[#0F172A] font-semibold">{student.name}</strong>: dari{' '}
                <span className="num font-semibold text-[#0F172A]">{ev.tpEvaluations.length}</span> Tujuan Pembelajaran yang dinilai,{' '}
                <span className="num font-semibold text-[#0F172A]">{ev.counts.tuntas}</span> TP sudah tuntas,{' '}
                <span className="num font-semibold text-[#0F172A]">{ev.counts.penguatan}</span> TP perlu penguatan, dan{' '}
                <span className="num font-semibold text-[#0F172A]">{ev.counts.remedial}</span> TP memerlukan pendampingan remedial.
                Secara keseluruhan, progres capaian berada di <span className="num font-semibold text-[#2563EB]">{ev.progressPercent}%</span> dengan
                rata-rata sumatif <span className="num font-semibold text-[#0F172A]">{ev.avgSumatif}</span>.
              </div>

              <ul className="divide-y divide-[#E8EEF7] bg-white border border-[#E8EEF7] rounded-xl px-4">
                {ev.tpEvaluations.map((item) => (
                  <li key={item.tpId} className="py-3 text-[12.5px] space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[#0F172A]">
                        <span className="num font-mono text-xs font-semibold tracking-wider text-[#2563EB] mr-2">
                          {item.tpCode.replace('TP ', 'TP.0')}
                        </span>
                        {item.tpTitle}
                      </span>
                      <EditorialBadge dotColor={STATUS_DOT[item.status]} label={item.status} surface="soft" />
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      Nilai sumatif <span className="num font-semibold text-[#0F172A]">{item.sumatif}</span>{' '}
                      {item.sumatifPass
                        ? `sudah memenuhi KKTP (${item.kktp})`
                        : `masih di bawah KKTP (${item.kktp})`}
                      , dengan hasil observasi formatif pada kategori <strong className="text-slate-800 font-medium">“{item.formatif}”</strong>.
                      {item.note ? ` Catatan guru: “${item.note}”.` : ''}
                    </p>
                    <p className="text-slate-500 leading-relaxed">{item.reason}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
        </div>
      ) : (
        <div key="class-view" className="space-y-4 lg:space-y-5 anim-panel-in">
      {/* 3. Opsi B — 3 Kartu Pengelompokan Tindak Lanjut Interaktif (Specialities + Slot Picker) */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div>
            <h3 className="font-display text-[15px] font-bold tracking-[-0.015em] text-[#0F172A]">
              Pengelompokan Tindak Lanjut
            </h3>
            <p className="text-[12px] text-slate-500 mt-0.5">
              Klik kartu untuk menyaring daftar siswa di bawah, atau klik nama siswa untuk membuka evaluasinya.
            </p>
          </div>
          {activeGroupFilter !== 'Semua' && (
            <button
              type="button"
              onClick={() => setActiveGroupFilter('Semua')}
              className="h-8 px-3 rounded-full bg-white border border-[#E2E8F0] hover:bg-[#EFF6FF] hover:border-[#BFDBFE] hover:text-[#1D4ED8] text-[12px] font-semibold text-slate-700 transition-all duration-150 active:scale-[0.97] cursor-pointer shrink-0"
            >
              Tampilkan Semua ({evaluatedStudents.length})
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {groupCards.map((col, idx) => {
            const Icon = col.icon
            const isSelected = activeGroupFilter === col.key
            const hasStudents = col.list.length > 0
            return (
              <div
                key={col.key}
                style={{ '--i': idx }}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => toggleGroupFilter(col.key)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggleGroupFilter(col.key)
                  }
                }}
                className={`anim-stagger-item group rounded-2xl p-4 flex flex-col gap-3.5 transition-all duration-150 cursor-pointer select-none ${
                  isSelected
                    ? 'ring-2 ring-[#2563EB] bg-[#F8FAFF] border border-[#2563EB] shadow-md'
                    : 'bg-white border border-[#E8EEF7] card-soft hover:-translate-y-0.5 hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Wadah Tactile Soft-3D Tile */}
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center relative overflow-hidden shrink-0 transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-rotate-3 group-active:scale-95 ${
                        col.tileClass
                      } ${isSelected ? 'scale-105 shadow-md -rotate-1' : ''}`}
                    >
                      {/* Kilau halus di pojok atas */}
                      <span className="pointer-events-none absolute -top-2 -left-2 w-5 h-5 rounded-full bg-white/70 blur-[2px]" />
                      <Icon className="w-5 h-5 shrink-0 drop-shadow-sm" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-display text-[14.5px] font-bold text-[#0F172A] leading-tight">
                        {col.label}
                      </h4>
                      <p className="text-[11.5px] text-slate-500 truncate mt-0.5">{col.desc}</p>
                    </div>
                  </div>
                  <span
                    className={`num text-[12px] whitespace-nowrap shrink-0 ${
                      hasStudents ? 'text-slate-900 font-semibold' : 'text-slate-500 font-medium'
                    }`}
                  >
                    {col.list.length} siswa
                  </span>
                </div>

                <div className="pt-2.5 border-t border-[#E8EEF7] flex-1">
                  {!hasStudents ? (
                    <div className="rounded-xl border border-dashed border-slate-200 text-slate-400 text-xs py-2.5 px-3 text-center">
                      Belum ada siswa
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {col.list.map(({ student: st, eval: stEv }) => {
                        const isCurrent = st.id === student.id
                        return (
                          <li key={st.id}>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleSelectStudentFromClass(st.id)
                              }}
                              className={`w-full min-h-[44px] lg:min-h-0 px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-left text-[12.5px] border ios-spring active:scale-[0.96] cursor-pointer ${
                                isCurrent
                                  ? 'bg-[#2563EB] border-[#2563EB] text-white font-semibold shadow-[0_4px_12px_-3px_rgba(37,99,235,0.42)]'
                                  : 'bg-white border-[#E2E8F0] text-slate-700 hover:bg-[#EFF6FF] hover:border-[#BFDBFE] hover:text-[#1D4ED8]'
                              }`}
                            >
                              <span className="truncate">{st.name}</span>
                              <span
                                className={`num font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded-md shrink-0 ${
                                  isCurrent ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {stEv.progressPercent}%
                              </span>
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 4. Daftar Seluruh Siswa (Tersaring Otomatis oleh Kartu Kelompok di Atas) */}
      <section className="bg-white/95 border border-[#E8EEF7] rounded-2xl card-soft overflow-hidden">
        <div className="px-4 sm:px-6 py-3.5 border-b border-[#E8EEF7] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-[15px] font-bold tracking-[-0.015em] text-[#0F172A]">
              {activeGroupFilter === 'Semua'
                ? 'Daftar Seluruh Siswa'
                : `Daftar Siswa · ${activeGroupFilter}`}
            </h3>
            <span className="num text-[12px] font-semibold text-slate-500">
              ({filteredStudents.length})
            </span>
          </div>

          {activeGroupFilter !== 'Semua' && (
            <button
              type="button"
              onClick={() => setActiveGroupFilter('Semua')}
              className="h-8 px-3 rounded-full bg-slate-100 hover:bg-slate-200 text-[12px] font-semibold text-slate-700 transition-all duration-150 active:scale-[0.97] cursor-pointer"
            >
              Tampilkan Semua
            </button>
          )}
        </div>

        {filteredStudents.length === 0 ? (
          <div className="px-4 sm:px-6 py-4 flex items-center justify-between gap-3 text-[13px] text-slate-500">
            <span>
              Belum ada siswa pada kelompok <strong className="text-slate-700 font-semibold">{activeGroupFilter}</strong>.
            </span>
            <button
              type="button"
              onClick={() => setActiveGroupFilter('Semua')}
              className="text-[12px] font-semibold text-[#2563EB] hover:underline transition-all duration-150 active:scale-[0.97] cursor-pointer shrink-0"
            >
              Tampilkan Semua ({evaluatedStudents.length})
            </button>
          </div>
        ) : (
          <>
            {/* Tampilan Mobile/Tablet (< lg) */}
            <ul className="lg:hidden divide-y divide-[#E8EEF7]">
              {filteredStudents.map(({ student: st, eval: stEv }) => {
                const selected = st.id === student.id
                const d = st.aiDecision?.status || 'pending'
                const dMeta = {
                  approved: { label: 'Disetujui', dot: 'bg-[#059669]' },
                  edited: { label: 'Diedit', dot: 'bg-[#2563EB]' },
                  rejected: { label: 'Ditolak', dot: 'bg-[#E11D48]' },
                  pending: { label: 'Menunggu', dot: 'bg-[#D97706]' },
                }[d]

                return (
                  <li
                    key={st.id}
                    onClick={() => handleSelectStudentFromClass(st.id)}
                    className={`p-4 cursor-pointer transition-colors ${
                      selected ? 'bg-[#EFF6FF]/75' : 'bg-white hover:bg-[#F8FAFD]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-display text-[14px] font-bold text-[#0F172A] truncate">
                            {st.name}
                          </p>
                          {selected && (
                            <span className="text-[11px] font-semibold text-[#2563EB] bg-white border border-slate-200 px-1.5 py-0.5 rounded-md shrink-0">
                              Aktif
                            </span>
                          )}
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px]">
                          <EditorialBadge dotColor={GROUP_DOT[stEv.group]} label={stEv.group} surface="soft" />
                          <span className="text-slate-500">
                            Progres <strong className="num font-bold text-[#0F172A]">{stEv.progressPercent}%</strong>
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
                            <span className={`w-1.5 h-1.5 rounded-full ${dMeta.dot}`} />
                            {dMeta.label}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          onDeleteStudent(st.id)
                        }}
                        title="Hapus siswa"
                        aria-label={`Hapus ${st.name}`}
                        className="w-11 h-11 -mr-1.5 -mt-1 rounded-full text-slate-400 hover:text-[#E11D48] hover:bg-[#FFE4E6] active:bg-[#E11D48] active:text-white flex items-center justify-center shrink-0 transition-all duration-150 active:scale-[0.97] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>

            {/* Tampilan Desktop (lg+) */}
            <div className="hidden lg:block overflow-x-auto" data-no-swipe>
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="bg-[#F8FAFD] text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-[#E8EEF7]">
                    <th className="px-6 py-3">Nama Siswa</th>
                    <th className="px-3 py-3">Progres CP</th>
                    <th className="px-3 py-3">Kelompok Tindak Lanjut</th>
                    <th className="px-3 py-3">Verifikasi Guru</th>
                    <th className="px-6 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EEF7]">
                  {filteredStudents.map(({ student: st, eval: stEv }) => {
                    const selected = st.id === student.id
                    const d = st.aiDecision?.status || 'pending'
                    const dMeta = {
                      approved: { label: 'Disetujui Guru', dot: 'bg-[#059669]' },
                      edited: { label: 'Diedit & Disetujui', dot: 'bg-[#2563EB]' },
                      rejected: { label: 'Ditolak Guru', dot: 'bg-[#E11D48]' },
                      pending: { label: 'Menunggu', dot: 'bg-[#D97706]' },
                    }[d]

                    return (
                      <tr
                        key={st.id}
                        onClick={() => handleSelectStudentFromClass(st.id)}
                        className={`cursor-pointer transition-colors ${
                          selected ? 'bg-[#EFF6FF]/75' : 'hover:bg-[#F8FAFD]'
                        }`}
                      >
                        <td className="px-6 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <span className="font-display font-bold text-[#0F172A]">{st.name}</span>
                            {selected && (
                              <span className="text-[11px] font-semibold text-[#2563EB] bg-white border border-slate-200 px-1.5 py-0.5 rounded-md">
                                Sorotan Aktif
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-3 py-3.5 num font-bold text-[#2563EB]">{stEv.progressPercent}%</td>
                        <td className="px-3 py-3.5">
                          <EditorialBadge dotColor={GROUP_DOT[stEv.group]} label={stEv.group} surface="soft" />
                        </td>
                        <td className="px-3 py-3.5">
                          <EditorialBadge dotColor={dMeta.dot} label={dMeta.label} surface="bordered" />
                        </td>
                        <td className="px-6 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              onDeleteStudent(st.id)
                            }}
                            title="Hapus siswa"
                            aria-label={`Hapus ${st.name}`}
                            className="p-2 rounded-full text-slate-400 hover:text-[#E11D48] hover:bg-[#FFE4E6] active:bg-[#E11D48] active:text-white transition-all duration-150 active:scale-[0.97] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
        </div>
      )}
    </div>
  )
}
