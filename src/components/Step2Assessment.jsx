import React, { useState, useEffect } from 'react'
import { ArrowLeft, ArrowRight, AlertCircle, ClipboardList, Plus, X } from 'lucide-react'
import { FORMATIF_LEVELS, DEFAULT_KKTP, evaluateTPStatus } from '../utils/aiEngine'

const STATUS_DOT = {
  Tuntas: 'bg-[#059669]',
  'Perlu Penguatan': 'bg-[#D97706]',
  'Perlu Remedial': 'bg-[#E11D48]',
}

function StatusPill({ status }) {
  const dot = STATUS_DOT[status] || 'bg-slate-400'
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium bg-slate-100/90 text-slate-700 border border-slate-200/80 whitespace-nowrap shrink-0">
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dot}`} />
      <span>{status}</span>
    </span>
  )
}

const FORMATIF_CHIP_STYLE = {
  'Perlu Bimbingan': {
    active: 'bg-[#E11D48] border-[#E11D48] text-white font-semibold shadow-[0_4px_12px_-3px_rgba(225,29,72,0.42)]',
    inactive:
      'bg-[#F8FAFD] border-[#E2E8F0] text-slate-600 hover:bg-[#FFE4E6] hover:border-[#FECDD3] hover:text-[#E11D48] active:bg-[#E11D48] active:text-white',
  },
  Cukup: {
    active: 'bg-[#D97706] border-[#D97706] text-white font-semibold shadow-[0_4px_12px_-3px_rgba(217,119,6,0.42)]',
    inactive:
      'bg-[#F8FAFD] border-[#E2E8F0] text-slate-600 hover:bg-[#FEF3C7] hover:border-[#FDE68A] hover:text-[#D97706] active:bg-[#D97706] active:text-white',
  },
  Baik: {
    active: 'bg-[#2563EB] border-[#2563EB] text-white font-semibold shadow-[0_4px_12px_-3px_rgba(37,99,235,0.42)]',
    inactive:
      'bg-[#F8FAFD] border-[#E2E8F0] text-slate-600 hover:bg-[#EFF6FF] hover:border-[#BFDBFE] hover:text-[#1D4ED8] active:bg-[#2563EB] active:text-white',
  },
  'Sangat Baik': {
    active: 'bg-[#059669] border-[#059669] text-white font-semibold shadow-[0_4px_12px_-3px_rgba(5,150,105,0.42)]',
    inactive:
      'bg-[#F8FAFD] border-[#E2E8F0] text-slate-600 hover:bg-[#E6F9F0] hover:border-[#A7F3D0] hover:text-[#059669] active:bg-[#059669] active:text-white',
  },
}

function buildDefaultAssessments(tps) {
  const obj = {}
  tps.forEach((tp) => {
    obj[tp.id] = { formatif: 'Baik', sumatif: 80, note: '' }
  })
  return obj
}

export default function Step2Assessment({ tps, totalStudents, onSaveStudent, onBackToStep1 }) {
  const [studentName, setStudentName] = useState('')
  const [assessments, setAssessments] = useState(() => buildDefaultAssessments(tps))
  const [openNotes, setOpenNotes] = useState({})
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    setAssessments((prev) => {
      const next = {}
      tps.forEach((tp) => {
        next[tp.id] = prev[tp.id] || { formatif: 'Baik', sumatif: 80, note: '' }
      })
      return next
    })
  }, [tps])

  if (tps.length === 0) {
    return (
      <div className="bg-white/95 border border-[#E8EEF7] rounded-2xl card-soft p-7 sm:p-10 text-center space-y-3.5 animate-fade-in">
        <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mx-auto">
          <ClipboardList className="w-6 h-6" />
        </div>
        <h3 className="font-display text-[16px] font-bold text-[#0F172A]">Belum ada Tujuan Pembelajaran aktif</h3>
        <p className="text-[13.5px] text-slate-500 max-w-md mx-auto">
          Analisis Capaian Pembelajaran di Langkah 1 terlebih dahulu sebelum menginput asesmen siswa.
        </p>
        <button
          type="button"
          onClick={onBackToStep1}
          className="font-display w-full sm:w-auto justify-center min-h-[44px] sm:min-h-0 sm:h-10 px-5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] text-white text-[13px] font-semibold tracking-[-0.01em] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_14px_-2px_rgba(37,99,235,0.45)] inline-flex items-center gap-2 ios-spring active:scale-[0.96] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Perencanaan CP
        </button>
      </div>
    )
  }

  const update = (tpId, patch) =>
    setAssessments((prev) => ({
      ...prev,
      [tpId]: { ...(prev[tpId] || { formatif: 'Baik', sumatif: 80, note: '' }), ...patch },
    }))

  const openNoteFor = (tpId) => setOpenNotes((prev) => ({ ...prev, [tpId]: true }))
  const closeNoteFor = (tpId) => {
    update(tpId, { note: '' })
    setOpenNotes((prev) => ({ ...prev, [tpId]: false }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleanName = studentName.trim()
    if (!cleanName) {
      setErrorMsg('Mohon masukkan nama siswa terlebih dahulu.')
      return
    }
    for (const tp of tps) {
      const entry = assessments[tp.id]
      const val = Number(entry?.sumatif)
      if (entry?.sumatif === '' || Number.isNaN(val) || val < 0 || val > 100) {
        setErrorMsg(`Skor sumatif pada ${tp.code} harus berupa angka 0 sampai 100.`)
        return
      }
    }
    setErrorMsg('')
    onSaveStudent({ name: cleanName, assessments })
    setStudentName('')
    setAssessments(buildDefaultAssessments(tps))
    setOpenNotes({})
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white/95 border border-[#E8EEF7] rounded-2xl card-soft overflow-hidden animate-fade-in">
      {/* Identitas siswa */}
      <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#E8EEF7] flex flex-col sm:flex-row sm:items-end gap-2.5 sm:gap-3 justify-between">
        <div className="flex-1 sm:max-w-md">
          <label htmlFor="student-name-input" className="block text-[12px] font-semibold text-slate-600 mb-1">
            Siswa ke-<span className="num text-[#2563EB]">{totalStudents + 1}</span> · Nama lengkap
          </label>
          <input
            id="student-name-input"
            type="text"
            value={studentName}
            onChange={(e) => {
              setStudentName(e.target.value)
              if (errorMsg) setErrorMsg('')
            }}
            placeholder="Contoh: Chalvin Marcellius Lahagu"
            className="w-full h-11 px-3.5 rounded-xl border border-[#DCE5F2] bg-[#F8FAFD] focus:bg-white focus:border-[#2563EB] text-base lg:text-[13.5px] font-medium text-[#0F172A] placeholder:text-slate-400 transition-colors"
          />
        </div>
        <span className="num font-mono self-start sm:self-end text-xs text-slate-500">
          KKTP {DEFAULT_KKTP}
        </span>
      </div>

      {errorMsg && (
        <div className="px-4 sm:px-6 py-2.5 bg-[#FFE4E6] border-b border-[#FECDD3] text-[12.5px] font-semibold text-[#E11D48] flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Tampilan Mobile/Tablet (< lg): Kartu TP padat & Catatan On-Demand */}
      <div className="lg:hidden divide-y divide-[#E8EEF7]">
        {tps.map((tp) => {
          const cur = assessments[tp.id] || { formatif: 'Baik', sumatif: 80, note: '' }
          const kktp = tp.kktp || DEFAULT_KKTP
          const preview = evaluateTPStatus(cur.sumatif, cur.formatif, kktp)
          const showNote = Boolean(openNotes[tp.id] || cur.note)

          return (
            <div key={tp.id} className="px-3.5 sm:px-5 py-3.5 space-y-2.5 sm:space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <span className="num font-mono text-xs font-semibold tracking-wider text-[#2563EB] mr-2">
                    {tp.code.replace('TP ', 'TP.0')}
                  </span>
                  <span className="font-display text-[14px] font-bold tracking-[-0.01em] text-[#0F172A] leading-snug">
                    {tp.title}
                  </span>
                </div>
                <StatusPill status={preview.status} />
              </div>

              {/* Rubrik Formatif 2x2 (4 kolom di sm+) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {FORMATIF_LEVELS.map((level) => {
                  const sel = cur.formatif === level
                  const style = FORMATIF_CHIP_STYLE[level]
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => update(tp.id, { formatif: level })}
                      className={`min-h-[44px] px-2.5 rounded-full border text-[12px] font-medium text-center ios-spring active:scale-[0.95] cursor-pointer ${
                        sel ? style.active : style.inactive
                      }`}
                    >
                      {level}
                    </button>
                  )
                })}
              </div>

              {/* Baris Sumatif + Pemicu Catatan On-Demand */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-0.5">
                <div className="flex items-center gap-2">
                  <label htmlFor={`sumatif-${tp.id}`} className="text-[12px] font-semibold text-slate-500 whitespace-nowrap">
                    Sumatif
                  </label>
                  <input
                    id={`sumatif-${tp.id}`}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={100}
                    value={cur.sumatif}
                    onChange={(e) =>
                      update(tp.id, {
                        sumatif: e.target.value === '' ? '' : Math.max(0, Math.min(100, Number(e.target.value))),
                      })
                    }
                    className="num w-20 h-11 px-2.5 rounded-xl border border-[#DCE5F2] bg-[#F8FAFD] focus:bg-white text-center text-base font-bold text-[#0F172A]"
                  />
                </div>

                {!showNote && (
                  <button
                    type="button"
                    onClick={() => openNoteFor(tp.id)}
                    className="min-h-[44px] px-2 text-xs font-medium text-slate-400 hover:text-[#2563EB] active:text-[#2563EB] inline-flex items-center gap-1 ios-spring active:scale-[0.96] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah catatan</span>
                  </button>
                )}
              </div>

              {/* Input Catatan On-Demand */}
              {showNote && (
                <div className="flex items-center gap-2 animate-fade-in">
                  <label htmlFor={`note-${tp.id}`} className="sr-only">
                    Catatan singkat {tp.code}
                  </label>
                  <input
                    id={`note-${tp.id}`}
                    type="text"
                    autoFocus={!cur.note}
                    value={cur.note}
                    onChange={(e) => update(tp.id, { note: e.target.value })}
                    placeholder="Tulis catatan observasi singkat…"
                    className="flex-1 min-w-0 h-11 px-3 rounded-xl border border-[#DCE5F2] bg-[#F8FAFD] focus:bg-white text-base text-[#0F172A] placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => closeNoteFor(tp.id)}
                    title="Hapus & tutup catatan"
                    aria-label="Hapus dan tutup catatan"
                    className="w-11 h-11 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 flex items-center justify-center shrink-0 ios-spring active:scale-[0.95] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Tampilan Desktop (lg+): Matriks asesmen dengan Catatan On-Demand */}
      <div className="hidden lg:block overflow-x-auto" data-no-swipe>
        <table className="w-full text-left text-[13px] min-w-[880px]">
          <thead>
            <tr className="bg-[#F8FAFD] text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-[#E8EEF7]">
              <th className="px-6 py-2.5 w-[26%]">Tujuan Pembelajaran</th>
              <th className="px-3 py-2.5 w-[35%]">Formatif (rubrik)</th>
              <th className="px-3 py-2.5 w-[10%]">Sumatif</th>
              <th className="px-3 py-2.5">Catatan</th>
              <th className="px-6 py-2.5 w-[145px] text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8EEF7]">
            {tps.map((tp) => {
              const cur = assessments[tp.id] || { formatif: 'Baik', sumatif: 80, note: '' }
              const kktp = tp.kktp || DEFAULT_KKTP
              const preview = evaluateTPStatus(cur.sumatif, cur.formatif, kktp)
              const showNote = Boolean(openNotes[tp.id] || cur.note)

              return (
                <tr key={tp.id} className="align-middle hover:bg-[#FAFBFD] transition-colors">
                  <td className="px-6 py-3.5">
                    <span className="num font-mono text-xs font-semibold tracking-wider text-[#2563EB] block mb-0.5">
                      {tp.code.replace('TP ', 'TP.0')}
                    </span>
                    <p className="font-display text-[13.5px] font-bold tracking-[-0.01em] text-[#0F172A] leading-snug">
                      {tp.title}
                    </p>
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {FORMATIF_LEVELS.map((level) => {
                        const sel = cur.formatif === level
                        const style = FORMATIF_CHIP_STYLE[level]
                        return (
                          <button
                            key={level}
                            type="button"
                            onClick={() => update(tp.id, { formatif: level })}
                            className={`h-8 px-3 rounded-full border text-[11.5px] font-medium whitespace-nowrap ios-spring active:scale-[0.95] cursor-pointer ${
                              sel ? style.active : style.inactive
                            }`}
                          >
                            {level}
                          </button>
                        )
                      })}
                    </div>
                  </td>
                  <td className="px-3 py-3.5">
                    <input
                      type="number"
                      aria-label={`Skor sumatif ${tp.code}`}
                      min={0}
                      max={100}
                      value={cur.sumatif}
                      onChange={(e) =>
                        update(tp.id, {
                          sumatif: e.target.value === '' ? '' : Math.max(0, Math.min(100, Number(e.target.value))),
                        })
                      }
                      className="num w-[72px] h-9 px-2 rounded-xl border border-[#DCE5F2] bg-[#F8FAFD] focus:bg-white text-center text-[13.5px] font-bold text-[#0F172A]"
                    />
                  </td>
                  <td className="px-3 py-3.5">
                    {showNote ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          autoFocus={!cur.note}
                          aria-label={`Catatan singkat ${tp.code}`}
                          value={cur.note}
                          onChange={(e) => update(tp.id, { note: e.target.value })}
                          placeholder="Catatan observasi…"
                          className="w-full h-9 px-3 rounded-xl border border-[#DCE5F2] bg-[#F8FAFD] focus:bg-white text-[12.5px] text-slate-800 placeholder:text-slate-400"
                        />
                        <button
                          type="button"
                          onClick={() => closeNoteFor(tp.id)}
                          title="Tutup catatan"
                          aria-label={`Hapus dan tutup catatan ${tp.code}`}
                          className="w-8 h-8 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openNoteFor(tp.id)}
                        className="text-xs font-medium text-slate-400 hover:text-[#2563EB] inline-flex items-center gap-1 ios-spring active:scale-[0.96] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Tambah catatan</span>
                      </button>
                    )}
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <StatusPill status={preview.status} />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Footer Aksi */}
      <div className="px-4 sm:px-6 py-3.5 border-t border-[#E8EEF7] bg-[#F8FAFD] flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onBackToStep1}
          className="w-full sm:w-auto justify-center min-h-[44px] sm:min-h-0 sm:h-10 px-4 rounded-full border border-[#E8EEF7] bg-white text-[12.5px] font-semibold text-slate-600 hover:bg-[#EFF6FF] hover:border-[#DBEAFE] hover:text-[#1D4ED8] flex items-center gap-1.5 ios-spring active:scale-[0.96] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Perencanaan
        </button>
        <button
          type="submit"
          className="font-display w-full sm:w-auto justify-center min-h-[44px] sm:min-h-0 sm:h-10 px-5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] text-white text-[13px] font-semibold tracking-[-0.01em] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_14px_-2px_rgba(37,99,235,0.45)] flex items-center gap-2 ios-spring active:scale-[0.96] cursor-pointer"
        >
          Simpan &amp; Lihat Analisis AI
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  )
}
