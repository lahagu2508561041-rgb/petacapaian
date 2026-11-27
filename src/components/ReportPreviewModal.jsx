import React, { useState, useEffect } from 'react'
import { X, Building2, Users } from 'lucide-react'

const STATUS_DOT = {
  Tuntas: 'bg-[#059669]',
  'Perlu Penguatan': 'bg-[#D97706]',
  'Perlu Remedial': 'bg-[#E11D48]',
}

const WALI_LABEL = {
  Tuntas: 'Sudah berkembang baik',
  'Perlu Penguatan': 'Sedang dikuatkan bersama',
  'Perlu Remedial': 'Sedang didampingi khusus',
}

export default function ReportPreviewModal({ open, onClose, cpAnalysis, tps, classSummary }) {
  const [activeTab, setActiveTab] = useState('kepsek')
  const [selectedStudentId, setSelectedStudentId] = useState('')

  const {
    evaluatedStudents,
    totalStudents,
    classProgressPercent,
    groups,
    tpBreakdown,
    verifiedTpCount,
    approvedDecisionCount,
  } = classSummary

  useEffect(() => {
    if (open && evaluatedStudents.length > 0) {
      if (!evaluatedStudents.some((s) => s.student.id === selectedStudentId)) {
        setSelectedStudentId(evaluatedStudents[0].student.id)
      }
    }
  }, [open, evaluatedStudents, selectedStudentId])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const selected = evaluatedStudents.find((s) => s.student.id === selectedStudentId)

  const tabBtn = (key, Icon, label) => {
    const active = activeTab === key
    return (
      <button
        type="button"
        onClick={() => setActiveTab(key)}
        className={`font-display min-h-[44px] sm:min-h-0 sm:h-10 px-4 rounded-full text-[12.5px] font-semibold flex items-center justify-center gap-2 transition-all duration-150 active:scale-[0.97] cursor-pointer ${
          active
            ? 'bg-[#2563EB] text-white shadow-[0_4px_12px_-3px_rgba(37,99,235,0.4)]'
            : 'text-slate-600 hover:bg-[#EFF6FF] hover:text-[#1D4ED8]'
        }`}
      >
        <Icon className="w-4 h-4 shrink-0" />
        <span className="truncate">{label}</span>
      </button>
    )
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/25 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white/90 backdrop-blur-2xl rounded-2xl max-w-4xl w-full max-h-[90dvh] flex flex-col overflow-hidden border border-white/80 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22)] animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="px-4 sm:px-6 h-16 border-b border-[#E8EEF7] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#2563EB] p-1.5 flex items-center justify-center shrink-0 shadow-[0_4px_12px_-2px_rgba(37,99,235,0.35)]">
              <img
                src="/vektorlogo.png"
                alt="Logo PetaCapaian"
                width={22}
                height={22}
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <h3 id="report-modal-title" className="font-display text-[15.5px] font-bold tracking-[-0.015em] text-[#0F172A] truncate">
                Pratinjau Laporan Lintas Peran
              </h3>
              <p className="text-[11.5px] text-slate-500 truncate">Satu sumber data, dua sudut pandang.</p>
            </div>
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

        {/* Tab Kapsul Kepsek vs Wali */}
        <div className="px-4 sm:px-6 py-3 border-b border-[#E8EEF7] bg-[#F8FAFD] grid grid-cols-2 sm:flex gap-2 shrink-0">
          {tabBtn('kepsek', Building2, 'Kepala Sekolah')}
          {tabBtn('wali', Users, 'Wali Murid')}
        </div>

        {/* Konten Modal */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-[#F4F7FC]">
          {activeTab === 'kepsek' ? (
            <div className="space-y-5">
              <section className="bg-white border border-[#E8EEF7] rounded-2xl card-soft p-4 sm:p-5">
                <p className="text-xs font-medium text-slate-600">
                  {cpAnalysis ? `${cpAnalysis.subject} · ${cpAnalysis.fase}` : 'Belum ada CP aktif'}
                </p>

                <dl className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    ['Progres CP Kelas', `${classProgressPercent}%`, 'text-[#2563EB]'],
                    ['Pengayaan', groups.Pengayaan.length, 'text-slate-900'],
                    ['Penguatan', groups.Penguatan.length, 'text-slate-900'],
                    ['Remedial', groups.Remedial.length, 'text-slate-900'],
                  ].map(([k, v, valueCls]) => (
                    <div key={k} className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
                      <dt className="text-[11.5px] font-medium text-slate-500">{k}</dt>
                      <dd className={`num mt-1.5 text-[22px] font-bold leading-none ${valueCls}`}>
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="text-[12.5px] text-slate-600 mt-4">
                  TP disetujui guru <span className="num font-bold text-[#0F172A]">{verifiedTpCount}/{tps.length}</span> · Saran AI terverifikasi{' '}
                  <span className="num font-bold text-[#0F172A]">{approvedDecisionCount}/{totalStudents}</span> · Siswa dinilai{' '}
                  <span className="num font-bold text-[#0F172A]">{totalStudents}</span>
                </p>
              </section>

              <section className="bg-white border border-[#E8EEF7] rounded-2xl card-soft overflow-hidden">
                <div className="px-5 py-3.5 border-b border-[#E8EEF7]">
                  <h4 className="font-display text-[14px] font-bold tracking-[-0.012em] text-[#0F172A]">
                    Ketercapaian per Tujuan Pembelajaran
                  </h4>
                </div>
                {tpBreakdown.length === 0 ? (
                  <p className="p-5 text-[13px] text-slate-500">Belum ada TP. Selesaikan Langkah 1 terlebih dahulu.</p>
                ) : (
                  <ul className="divide-y divide-[#E8EEF7]">
                    {tpBreakdown.map((row) => (
                      <li key={row.tp.id} className="px-5 py-4 grid sm:grid-cols-[1fr_190px] gap-3 items-center">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="num font-mono text-xs font-semibold tracking-wider text-[#2563EB]">
                              {row.tp.code.replace('TP ', 'TP.0')}
                            </span>
                            <span className="font-display text-[13.5px] font-bold text-[#0F172A]">{row.tp.title}</span>
                            <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium bg-slate-100/90 text-slate-700 border border-slate-200/80 whitespace-nowrap">
                              <span
                                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                  row.tp.verified ? 'bg-[#059669]' : 'bg-slate-400'
                                }`}
                              />
                              {row.tp.verified ? 'Disetujui Guru' : 'Belum Diverifikasi'}
                            </span>
                          </div>
                          <p className="text-[12px] text-slate-500 mt-1.5">
                            Tuntas <span className="num text-[#059669] font-bold">{row.tuntas}</span> · Penguatan{' '}
                            <span className="num text-[#D97706] font-bold">{row.penguatan}</span> · Remedial{' '}
                            <span className="num text-[#E11D48] font-bold">{row.remedial}</span> · Rata-rata sumatif{' '}
                            <span className="num font-bold text-slate-700">{row.avgSumatif}</span>
                          </p>
                        </div>
                        <div>
                          <div className="flex justify-between text-[11.5px] mb-1.5">
                            <span className="text-slate-500 font-medium">Ketercapaian</span>
                            <span className="num font-bold text-[#2563EB]">{row.masteryPercent}%</span>
                          </div>
                          <div className="h-2 bg-[#DBEAFE] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#2563EB] rounded-full transition-all"
                              style={{ width: `${row.masteryPercent}%` }}
                            />
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          ) : evaluatedStudents.length === 0 ? (
            <div className="bg-white border border-[#E8EEF7] rounded-2xl card-soft p-8 text-center">
              <p className="font-display text-[14px] font-bold text-[#0F172A]">Belum ada data siswa.</p>
              <p className="text-[12.5px] text-slate-500 mt-1">Masukkan minimal satu siswa di Langkah 2.</p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <label htmlFor="wali-student-select" className="text-[12px] font-semibold text-slate-600">
                  Pilih siswa
                </label>
                <select
                  id="wali-student-select"
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="h-11 sm:min-w-[300px] px-3.5 rounded-xl border border-[#DCE5F2] bg-white text-[13px] font-semibold text-[#0F172A]"
                >
                  {evaluatedStudents.map(({ student, eval: ev }) => (
                    <option key={student.id} value={student.id}>
                      {student.name} — {ev.progressPercent}% ({ev.group})
                    </option>
                  ))}
                </select>
              </div>

              {selected && (
                <section className="bg-white border border-[#E8EEF7] rounded-2xl card-soft overflow-hidden">
                  <div className="px-5 py-5 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[11.5px] font-medium text-blue-100">Laporan Perkembangan Belajar Ananda</p>
                      <h4 className="font-display text-[19px] font-bold tracking-[-0.015em] text-white truncate mt-0.5">
                        {selected.student.name}
                      </h4>
                      <p className="text-[12px] text-blue-100 mt-0.5">
                        {cpAnalysis ? `${cpAnalysis.subject} · ${cpAnalysis.fase}` : 'Pembelajaran SD'}
                      </p>
                    </div>
                    <div className="text-right bg-white/15 backdrop-blur-md border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] rounded-xl px-3.5 py-2 shrink-0">
                      <p className="text-[11px] text-blue-100">Progres CP</p>
                      <p className="num text-2xl font-bold text-white leading-tight">{selected.eval.progressPercent}%</p>
                    </div>
                  </div>

                  <div className="px-5 py-4 border-b border-[#E8EEF7]">
                    <h5 className="font-display text-[12.5px] font-bold text-slate-700 mb-1.5">Catatan dari Guru Kelas</h5>
                    <p className="text-[13.5px] text-slate-600 leading-[1.65]">{selected.eval.parentSummary}</p>
                  </div>

                  <ul className="divide-y divide-[#E8EEF7] border-b border-[#E8EEF7]">
                    {selected.eval.tpEvaluations.map((ev) => {
                      const dot = STATUS_DOT[ev.status] || 'bg-slate-400'
                      return (
                        <li key={ev.tpId} className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2.5">
                          <div>
                            <p className="font-display text-[13.5px] font-bold text-[#0F172A]">
                              <span className="num font-mono text-xs font-semibold tracking-wider text-[#2563EB] mr-2">
                                {ev.tpCode.replace('TP ', 'TP.0')}
                              </span>
                              {ev.tpTitle}
                            </p>
                            {ev.note && <p className="text-[12px] text-slate-500 mt-1">Catatan observasi: “{ev.note}”</p>}
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium bg-slate-100/90 text-slate-700 border border-slate-200/80 whitespace-nowrap">
                            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dot}`} />
                            {WALI_LABEL[ev.status]}
                          </span>
                        </li>
                      )
                    })}
                  </ul>

                  <div className="px-5 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <h5 className="font-display text-[12.5px] font-bold text-slate-700">Rencana tindak lanjut di sekolah</h5>
                      <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium bg-slate-100/90 text-slate-700 border border-slate-200/80 whitespace-nowrap">
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            selected.student.aiDecision?.status === 'approved' || selected.student.aiDecision?.status === 'edited'
                              ? 'bg-[#059669]'
                              : 'bg-[#D97706]'
                          }`}
                        />
                        {selected.student.aiDecision?.status === 'approved' || selected.student.aiDecision?.status === 'edited'
                          ? 'Telah diverifikasi Guru Kelas'
                          : 'Menunggu konfirmasi Guru Kelas'}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-slate-600 leading-[1.65]">
                      {selected.student.aiDecision?.status === 'edited' && selected.student.aiDecision?.customAdvice
                        ? selected.student.aiDecision.customAdvice
                        : selected.eval.aiRecommendation}
                    </p>
                  </div>
                </section>
              )}
            </div>
          )}
        </div>

        {/* Footer Modal */}
        <div className="px-5 py-3.5 border-t border-[#E8EEF7] bg-white flex justify-end shrink-0">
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
