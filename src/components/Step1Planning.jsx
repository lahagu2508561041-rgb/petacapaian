import React, { useState, useEffect, useRef } from 'react'
import {
  SlidersHorizontal,
  FileText,
  Pencil,
  Check,
  ArrowRight,
  Loader2,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import { SAMPLE_CP } from '../utils/aiEngine'

export default function Step1Planning({
  cpText,
  cpAnalysis,
  tps,
  onChangeCpText,
  onRunAnalyzeCP,
  onUpdateTp,
  onToggleVerifyTp,
  onVerifyAllTps,
  onNextStep,
}) {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [editingTpId, setEditingTpId] = useState(null)
  const [cpExpanded, setCpExpanded] = useState(() => tps.length === 0)
  const [analysisExpanded, setAnalysisExpanded] = useState(false)
  const prevTpCountRef = useRef(tps.length)

  useEffect(() => {
    const prevCount = prevTpCountRef.current
    if (tps.length === 0) {
      setCpExpanded(true)
      setAnalysisExpanded(false)
    } else if (prevCount === 0 && tps.length > 0) {
      setCpExpanded(false)
      setAnalysisExpanded(false)
    }
    prevTpCountRef.current = tps.length
  }, [tps.length])

  const handleAnalyze = () => {
    if (!cpText.trim() || isAnalyzing) return
    setIsAnalyzing(true)
    setTimeout(() => {
      onRunAnalyzeCP(cpText)
      setIsAnalyzing(false)
      setEditingTpId(null)
      setCpExpanded(false)
      setAnalysisExpanded(false)
    }, 450)
  }

  const verifiedCount = tps.filter((t) => t.verified).length
  const hasTps = tps.length > 0

  return (
    <div className="space-y-4 lg:space-y-5 animate-fade-in">
      {/* Inline Compact Stat Strip (1 baris hemat ruang) */}
      <dl className="bg-white/80 backdrop-blur-md border border-[#E8EEF7] rounded-2xl card-soft px-3 sm:px-5 py-2.5 grid grid-cols-3 divide-x divide-[#E8EEF7]">
        {[
          {
            label: 'CP',
            desktopLabel: 'Capaian (CP)',
            value: cpAnalysis ? 1 : 0,
            accentDot: cpAnalysis ? 'bg-[#2563EB]' : 'bg-slate-300',
          },
          {
            label: 'TP',
            desktopLabel: 'Tujuan (TP)',
            value: tps.length,
            accentDot: tps.length > 0 ? 'bg-[#2563EB]' : 'bg-slate-300',
          },
          {
            label: 'Disetujui',
            desktopLabel: 'TP Disetujui',
            value: `${verifiedCount}/${tps.length}`,
            accentDot:
              tps.length > 0 && verifiedCount === tps.length
                ? 'bg-[#059669]'
                : tps.length > 0
                  ? 'bg-[#D97706]'
                  : 'bg-slate-300',
          },
        ].map((stat) => (
          <div
            key={stat.desktopLabel}
            className="px-2 sm:px-4 first:pl-1 last:pr-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2"
          >
            <dt className="text-[11px] sm:text-[12.5px] font-medium text-slate-500 flex items-center gap-1.5 truncate">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${stat.accentDot}`} />
              <span className="sm:hidden">{stat.label}</span>
              <span className="hidden sm:inline">{stat.desktopLabel}</span>
            </dt>
            <dd className="num font-mono text-[15px] sm:text-[17px] font-bold text-slate-900 leading-tight pl-3 sm:pl-0">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Collapsible Teks Capaian Pembelajaran (CP) */}
      <section className="bg-white/95 border border-[#E8EEF7] rounded-2xl card-soft overflow-hidden">
        {!cpExpanded && hasTps ? (
          <button
            type="button"
            onClick={() => setCpExpanded(true)}
            className="w-full px-4 sm:px-5 py-3 text-left hover:bg-[#F8FAFD] transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                <h3 className="font-display text-[14px] font-bold tracking-[-0.012em] text-[#0F172A]">
                  Teks Capaian Pembelajaran (CP)
                </h3>
                {cpAnalysis && (
                  <span className="text-xs font-medium text-slate-500 truncate">
                    · {cpAnalysis.subject} · {cpAnalysis.fase}
                  </span>
                )}
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] shrink-0">
                <span>Ubah / Lihat CP</span>
                <ChevronDown className="w-4 h-4" />
              </span>
            </div>
            {cpText && (
              <p className="text-[12.5px] text-slate-500 leading-relaxed mt-1 line-clamp-2">
                {cpText}
              </p>
            )}
          </button>
        ) : (
          <>
            <div className="px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EEF7]">
              <h3 className="font-display text-[14.5px] font-bold tracking-[-0.015em] text-[#0F172A]">
                Teks Capaian Pembelajaran (CP)
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onChangeCpText(SAMPLE_CP)}
                  className="min-h-[44px] sm:min-h-0 sm:h-8 px-3 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] hover:bg-[#DBEAFE]/70 active:bg-[#BFDBFE]/60 text-[12px] font-semibold text-[#1D4ED8] flex items-center gap-1.5 ios-spring active:scale-[0.96] cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
                  Gunakan Contoh CP
                </button>
                {hasTps && (
                  <button
                    type="button"
                    onClick={() => setCpExpanded(false)}
                    className="min-h-[44px] sm:min-h-0 sm:h-8 px-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600 inline-flex items-center gap-1 ios-spring active:scale-[0.96] cursor-pointer"
                  >
                    <span>Ringkas</span>
                    <ChevronUp className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="p-4 sm:p-5 space-y-3.5">
              <textarea
                rows={4}
                value={cpText}
                onChange={(e) => onChangeCpText(e.target.value)}
                placeholder="Tempelkan teks Capaian Pembelajaran di sini, atau klik “Gunakan Contoh CP”."
                className="w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFD] focus:bg-white focus:border-[#2563EB] p-3.5 text-[16px] sm:text-[13.5px] leading-[1.6] text-[#0F172A] placeholder:text-slate-400 resize-y transition-colors"
              />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-[12px] text-slate-500 leading-relaxed">
                  {!cpAnalysis && tps.length === 0
                    ? 'Belum ada data (0 CP · 0 TP · 0 Siswa). Isi teks CP lalu jalankan analisis.'
                    : 'Analisis ulang akan mengganti TP dan mengosongkan data siswa.'}
                </p>
                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={!cpText.trim() || isAnalyzing}
                  className="font-display w-full sm:w-auto justify-center min-h-[44px] sm:min-h-0 sm:h-10 px-5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none disabled:active:scale-100 disabled:cursor-not-allowed text-white text-[13px] font-semibold tracking-[-0.01em] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_14px_-2px_rgba(37,99,235,0.45)] flex items-center gap-2 shrink-0 ios-spring active:scale-[0.96] cursor-pointer"
                >
                  {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <SlidersHorizontal className="w-4 h-4" />}
                  {isAnalyzing ? 'Menganalisis…' : 'Analisis CP dengan AI'}
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Collapsible Hasil Bedah CP */}
      {cpAnalysis && (
        <section className="bg-white/95 border border-[#E8EEF7] rounded-2xl card-soft overflow-hidden">
          <button
            type="button"
            onClick={() => setAnalysisExpanded((v) => !v)}
            className="w-full px-4 sm:px-5 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFD] transition-colors cursor-pointer"
          >
            <div className="min-w-0">
              <h3 className="font-display text-[14px] font-bold tracking-[-0.012em] text-[#0F172A]">
                Hasil Bedah CP
              </h3>
              <div className="mt-0.5 flex items-center gap-2.5 text-xs text-slate-500">
                <span>
                  <strong className="num font-mono font-semibold text-slate-700">{cpAnalysis.kompetensiInti.length}</strong> Kompetensi
                </span>
                <span className="w-px h-3 bg-slate-200" aria-hidden="true" />
                <span>
                  <strong className="num font-mono font-semibold text-slate-700">{cpAnalysis.lingkupMateri.length}</strong> Materi
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] shrink-0">
              <span>{analysisExpanded ? 'Tutup' : 'Lihat Bedah CP'}</span>
              {analysisExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {analysisExpanded && (
            <div className="anim-panel-in grid grid-cols-1 md:grid-cols-2 md:divide-x divide-[#E8EEF7] border-t border-[#E8EEF7]">
              <div className="p-4 sm:p-5">
                <h4 className="font-display text-[13px] font-bold text-slate-700 mb-2.5">Kompetensi Inti</h4>
                <ul className="space-y-2">
                  {cpAnalysis.kompetensiInti.map((item, i) => (
                    <li
                      key={i}
                      style={{ '--i': i }}
                      className="anim-stagger-item text-[13px] leading-[1.55] text-slate-700 flex items-baseline gap-2.5"
                    >
                      <span className="num font-mono text-xs font-semibold tracking-wider text-slate-400 shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 sm:p-5 border-t md:border-t-0 border-[#E8EEF7]">
                <h4 className="font-display text-[13px] font-bold text-slate-700 mb-2.5">Lingkup Materi</h4>
                <ul className="space-y-2">
                  {cpAnalysis.lingkupMateri.map((item, i) => (
                    <li
                      key={i}
                      style={{ '--i': i }}
                      className="anim-stagger-item text-[13px] leading-[1.55] text-slate-700 flex items-baseline gap-2.5"
                    >
                      <span className="num font-mono text-xs font-semibold tracking-wider text-slate-400 shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Daftar TP — Langsung tampil di atas lipatan layar */}
      {tps.length > 0 && (
        <section className="bg-white/95 border border-[#E8EEF7] rounded-2xl card-soft overflow-hidden">
          <div className="px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EEF7]">
            <h3 className="font-display text-[14.5px] font-bold tracking-[-0.015em] text-[#0F172A]">
              Tujuan Pembelajaran{' '}
              <span className="num font-mono text-slate-500 font-semibold text-xs">
                ({verifiedCount}/{tps.length} disetujui)
              </span>
            </h3>
            {verifiedCount < tps.length && (
              <button
                type="button"
                onClick={onVerifyAllTps}
                className="group min-h-[44px] sm:min-h-0 sm:h-8 px-3 rounded-full border border-[#A7F3D0] bg-[#E6F9F0] hover:bg-[#059669] hover:border-[#059669] hover:text-white active:bg-[#059669] active:text-white text-[12px] font-semibold text-[#059669] flex items-center gap-1.5 ios-spring active:scale-[0.96] cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#059669] group-hover:text-white group-active:text-white transition-colors" />
                Setujui Semua
              </button>
            )}
          </div>

          <ul className="divide-y divide-[#E8EEF7]">
            {tps.map((tp, idx) => {
              const isEditing = editingTpId === tp.id
              return (
                <li
                  key={tp.id}
                  style={{ '--i': idx }}
                  className="anim-stagger-item p-4 sm:p-5"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-3.5 md:gap-5">
                    <div className="flex-1 min-w-0 space-y-2">
                      {/* Baris header kode TP & KKTP sejajar rapi */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="num font-mono text-xs font-semibold tracking-wider text-[#2563EB]">
                          {tp.code.replace('TP ', 'TP.0')}
                        </span>
                        <span className="num font-mono text-xs text-slate-500">
                          KKTP {tp.kktp}
                        </span>
                      </div>

                      {isEditing ? (
                        <input
                          type="text"
                          value={tp.title}
                          onChange={(e) => onUpdateTp(tp.id, { title: e.target.value })}
                          className="w-full h-10 sm:h-9 px-3 rounded-xl border border-[#DCE5F2] bg-[#F8FAFD] focus:bg-white text-[16px] sm:text-[14px] font-semibold text-slate-900"
                        />
                      ) : (
                        <h4 className="font-display text-[15px] font-semibold text-slate-900 leading-snug">
                          {tp.title}
                        </h4>
                      )}

                      {isEditing ? (
                        <div className="space-y-2 pt-0.5">
                          <textarea
                            rows={3}
                            value={tp.description}
                            onChange={(e) => onUpdateTp(tp.id, { description: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE5F2] bg-[#F8FAFD] focus:bg-white text-[16px] sm:text-[13px] leading-relaxed"
                          />
                          <label className="block text-[11.5px] font-medium text-slate-500">
                            Indikator (satu baris per indikator)
                          </label>
                          <textarea
                            rows={2}
                            value={(tp.indicators || []).join('\n')}
                            onChange={(e) =>
                              onUpdateTp(tp.id, {
                                indicators: e.target.value.split('\n').map((l) => l.trim()).filter(Boolean),
                              })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE5F2] bg-[#F8FAFD] focus:bg-white text-[16px] sm:text-[12.5px] leading-relaxed"
                          />
                        </div>
                      ) : (
                        <>
                          <p className="text-[13px] text-slate-600 leading-relaxed">{tp.description}</p>
                          {tp.indicators?.length > 0 && (
                            <ul className="border-l-2 border-slate-200/80 pl-3 space-y-1.5 text-[13px] text-slate-600 leading-relaxed">
                              {tp.indicators.map((ind, i) => (
                                <li key={i}>{ind}</li>
                              ))}
                            </ul>
                          )}
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1 md:pt-0 md:flex-col md:items-end shrink-0">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={tp.verified}
                        onClick={() => onToggleVerifyTp(tp.id)}
                        className={`flex-1 md:flex-initial justify-center min-h-[44px] md:min-h-0 md:h-9 pl-2.5 pr-3.5 rounded-full border text-[12px] font-semibold flex items-center gap-2 ios-spring active:scale-[0.96] cursor-pointer ${
                          tp.verified
                            ? 'bg-[#059669] border-[#059669] text-white shadow-[0_4px_12px_-3px_rgba(5,150,105,0.42)] hover:bg-[#047857]'
                            : 'border-[#DCE5F2] text-slate-700 bg-[#F8FAFD] hover:border-[#A7F3D0] hover:bg-[#E6F9F0] hover:text-[#059669] active:bg-[#059669] active:border-[#059669] active:text-white'
                        }`}
                      >
                        <span
                          className={`relative inline-block w-7 h-4 rounded-full shrink-0 transition-colors ${
                            tp.verified ? 'bg-white/30' : 'bg-slate-300'
                          }`}
                        >
                          <span
                            className="absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all"
                            style={{ left: tp.verified ? '14px' : '2px' }}
                          />
                        </span>
                        <span className="whitespace-nowrap">{tp.verified ? 'Disetujui Guru' : 'Setujui'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setEditingTpId(isEditing ? null : tp.id)}
                        className={`min-h-[44px] md:min-h-0 md:h-9 px-3.5 rounded-full border text-[12px] font-semibold flex items-center justify-center gap-1.5 shrink-0 ios-spring active:scale-[0.96] cursor-pointer ${
                          isEditing
                            ? 'bg-[#2563EB] border-[#2563EB] text-white shadow-[0_4px_12px_-3px_rgba(37,99,235,0.38)] hover:bg-[#1D4ED8]'
                            : 'border-[#E8EEF7] bg-white text-slate-600 hover:bg-[#EFF6FF] hover:border-[#DBEAFE] hover:text-[#1D4ED8] active:bg-[#2563EB] active:text-white'
                        }`}
                      >
                        {isEditing ? <Check className="w-3.5 h-3.5" /> : <Pencil className="w-3.5 h-3.5" />}
                        {isEditing ? 'Selesai' : 'Edit Teks'}
                      </button>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="px-4 sm:px-5 py-3.5 border-t border-[#E8EEF7] bg-[#F8FAFD] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <p className="text-[12px] text-slate-500">
              {verifiedCount === tps.length
                ? 'Semua TP telah disetujui guru.'
                : 'Anda tetap dapat lanjut ke input asesmen sebelum semua TP disetujui.'}
            </p>
            <button
              type="button"
              onClick={onNextStep}
              className="font-display w-full sm:w-auto justify-center min-h-[44px] sm:min-h-0 sm:h-10 px-5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] text-white text-[13px] font-semibold tracking-[-0.01em] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_14px_-2px_rgba(37,99,235,0.45)] flex items-center gap-2 shrink-0 ios-spring active:scale-[0.96] cursor-pointer"
            >
              Lanjut ke Asesmen
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
