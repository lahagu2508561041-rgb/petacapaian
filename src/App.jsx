import React, { useState, useEffect, useMemo, useRef } from 'react'
import Sidebar from './components/Sidebar'
import TopHeader from './components/TopHeader'
import BottomNav from './components/BottomNav'
import Step1Planning from './components/Step1Planning'
import Step2Assessment from './components/Step2Assessment'
import Step3Analysis from './components/Step3Analysis'
import ReportPreviewModal from './components/ReportPreviewModal'
import JudgeGuideModal from './components/JudgeGuideModal'
import { loadAppState, saveAppState, resetAppState } from './utils/storage'
import { analyzeCPText, calculateClassSummary } from './utils/aiEngine'

export default function App() {
  const [state, setState] = useState(() => loadAppState())
  const [reportModalOpen, setReportModalOpen] = useState(false)
  const [judgeGuideOpen, setJudgeGuideOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const touchStartRef = useRef(null)

  // Persistensi otomatis ke localStorage (petacapaian_data_v1)
  useEffect(() => {
    saveAppState(state)
  }, [state])

  const showToast = (message) => {
    setToast(message)
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev))
    }, 3200)
  }

  const classSummary = useMemo(
    () => calculateClassSummary(state.students, state.tps),
    [state.students, state.tps],
  )

  const handleSelectStep = (step) => {
    setReportModalOpen(false)
    setState((prev) => ({ ...prev, activeStep: step }))
  }

  const handleNewStudent = () => {
    setReportModalOpen(false)
    if (state.tps.length === 0) {
      setState((prev) => ({ ...prev, activeStep: 1 }))
      showToast('Silakan analisis CP menjadi TP di Langkah 1 terlebih dahulu.')
      return
    }
    setState((prev) => ({ ...prev, activeStep: 2 }))
  }

  const handleResetAll = () => {
    const clean = resetAppState()
    setState(clean)
    showToast('Seluruh data direset ke nol (0 CP, 0 TP, 0 Siswa).')
  }

  // Dukungan swipe horizontal antar-tab di HP (< lg)
  const handleTouchStart = (e) => {
    if (window.innerWidth >= 1024 || reportModalOpen || judgeGuideOpen) return
    if (e.touches.length !== 1) return
    const target = e.target
    if (target && typeof target.closest === 'function') {
      if (target.closest('input, textarea, select, [data-no-swipe]')) {
        touchStartRef.current = null
        return
      }
    }
    const touch = e.touches[0]
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, time: Date.now() }
  }

  const handleTouchEnd = (e) => {
    const start = touchStartRef.current
    touchStartRef.current = null
    if (!start || window.innerWidth >= 1024 || reportModalOpen || judgeGuideOpen) return
    if (e.changedTouches.length !== 1) return

    const touch = e.changedTouches[0]
    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    const dt = Date.now() - start.time

    if (dt < 550 && Math.abs(dx) >= 64 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      if (dx < 0 && state.activeStep < 3) {
        handleSelectStep(state.activeStep + 1)
      } else if (dx > 0 && state.activeStep > 1) {
        handleSelectStep(state.activeStep - 1)
      }
    }
  }

  // Langkah 1 handlers
  const handleChangeCpText = (cpText) => {
    setState((prev) => ({ ...prev, cpText }))
  }

  const handleRunAnalyzeCP = (cpText) => {
    const { cpAnalysis, tps } = analyzeCPText(cpText)
    setState((prev) => ({
      ...prev,
      cpText,
      cpAnalysis,
      tps,
      students: [],
      highlightedStudentId: null,
    }))
    showToast('CP berhasil dibedah AI menjadi 3 kartu Tujuan Pembelajaran.')
  }

  const handleUpdateTp = (tpId, patch) => {
    setState((prev) => ({
      ...prev,
      tps: prev.tps.map((tp) => (tp.id === tpId ? { ...tp, ...patch } : tp)),
    }))
  }

  const handleToggleVerifyTp = (tpId) => {
    setState((prev) => ({
      ...prev,
      tps: prev.tps.map((tp) =>
        tp.id === tpId ? { ...tp, verified: !tp.verified } : tp,
      ),
    }))
  }

  const handleVerifyAllTps = () => {
    setState((prev) => ({
      ...prev,
      tps: prev.tps.map((tp) => ({ ...tp, verified: true })),
    }))
    showToast('Seluruh Tujuan Pembelajaran telah disetujui guru.')
  }

  // Langkah 2 handlers
  const handleSaveStudent = ({ name, assessments }) => {
    const newStudent = {
      id: `stu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      createdAt: new Date().toISOString(),
      assessments,
      aiDecision: {
        status: 'pending',
        customAdvice: '',
        updatedAt: null,
      },
    }

    setState((prev) => ({
      ...prev,
      students: [...prev.students, newStudent],
      highlightedStudentId: newStudent.id,
      activeStep: 3,
    }))
    showToast(`Asesmen ${name} tersimpan. Menampilkan hasil analisis AI.`)
  }

  // Langkah 3 handlers
  const handleSelectHighlight = (studentId) => {
    setState((prev) => ({ ...prev, highlightedStudentId: studentId }))
  }

  const handleUpdateDecision = (studentId, decisionPatch) => {
    setState((prev) => ({
      ...prev,
      students: prev.students.map((st) =>
        st.id === studentId
          ? {
              ...st,
              aiDecision: {
                ...(st.aiDecision || { status: 'pending', customAdvice: '' }),
                ...decisionPatch,
                updatedAt: new Date().toISOString(),
              },
            }
          : st,
      ),
    }))
    if (decisionPatch.status === 'approved') {
      showToast('Saran tindak lanjut AI disetujui guru.')
    } else if (decisionPatch.status === 'edited') {
      showToast('Saran tindak lanjut berhasil disesuaikan & disetujui guru.')
    } else if (decisionPatch.status === 'rejected') {
      showToast('Saran tindak lanjut AI ditandai ditolak oleh guru.')
    }
  }

  const handleDeleteStudent = (studentId) => {
    setState((prev) => {
      const remaining = prev.students.filter((s) => s.id !== studentId)
      return {
        ...prev,
        students: remaining,
        highlightedStudentId:
          prev.highlightedStudentId === studentId
            ? remaining[remaining.length - 1]?.id || null
            : prev.highlightedStudentId,
      }
    })
    showToast('Data siswa berhasil dihapus.')
  }

  return (
    <div className="min-h-[100dvh] flex flex-col lg:flex-row canvas-ambient text-[#0F172A]">
      {/* Sidebar Kiri Desktop (lg+) */}
      <Sidebar
        activeStep={state.activeStep}
        reportModalOpen={reportModalOpen}
        onSelectStep={handleSelectStep}
        onNewStudent={handleNewStudent}
        onOpenReportModal={() => setReportModalOpen(true)}
        onResetAll={handleResetAll}
        classProgressPercent={classSummary.classProgressPercent}
        totalStudents={classSummary.totalStudents}
        totalTps={state.tps.length}
        verifiedTpCount={classSummary.verifiedTpCount}
      />

      {/* Area Konten Utama */}
      <div className="flex-1 min-w-0 flex flex-col">
        <TopHeader
          activeStep={state.activeStep}
          cpAnalysis={state.cpAnalysis}
          totalTps={state.tps.length}
          totalStudents={state.students.length}
          onOpenJudgeGuide={() => setJudgeGuideOpen(true)}
          onNewStudent={handleNewStudent}
        />

        <main
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex-1 px-3.5 sm:px-6 lg:px-8 pt-3.5 sm:pt-5 pb-[calc(7rem+env(safe-area-inset-bottom,0px))] scroll-pb-28 lg:py-8 lg:pb-10"
        >
          <div className="max-w-6xl mx-auto">
            {state.activeStep === 1 && (
              <Step1Planning
                cpText={state.cpText}
                cpAnalysis={state.cpAnalysis}
                tps={state.tps}
                onChangeCpText={handleChangeCpText}
                onRunAnalyzeCP={handleRunAnalyzeCP}
                onUpdateTp={handleUpdateTp}
                onToggleVerifyTp={handleToggleVerifyTp}
                onVerifyAllTps={handleVerifyAllTps}
                onNextStep={() => handleSelectStep(2)}
              />
            )}

            {state.activeStep === 2 && (
              <Step2Assessment
                tps={state.tps}
                totalStudents={state.students.length}
                onSaveStudent={handleSaveStudent}
                onBackToStep1={() => handleSelectStep(1)}
              />
            )}

            {state.activeStep === 3 && (
              <Step3Analysis
                tps={state.tps}
                classSummary={classSummary}
                highlightedStudentId={state.highlightedStudentId}
                onSelectHighlight={handleSelectHighlight}
                onUpdateDecision={handleUpdateDecision}
                onDeleteStudent={handleDeleteStudent}
                onAddNextStudent={handleNewStudent}
              />
            )}
          </div>
        </main>
      </div>

      {/* Modal Pratinjau Lintas Peran (Kepala Sekolah & Wali Murid) */}
      <ReportPreviewModal
        open={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        cpAnalysis={state.cpAnalysis}
        tps={state.tps}
        classSummary={classSummary}
      />

      {/* Modal Panduan Penggunaan */}
      <JudgeGuideModal
        open={judgeGuideOpen}
        onClose={() => setJudgeGuideOpen(false)}
      />

      {/* Floating Expanding Active Pill Bottom Nav khusus HP/Tablet (< lg) */}
      <BottomNav
        activeStep={state.activeStep}
        reportModalOpen={reportModalOpen}
        onSelectStep={handleSelectStep}
        onOpenReportModal={() => setReportModalOpen(true)}
        totalTps={state.tps.length}
        totalStudents={state.students.length}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 lg:bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-50 bg-[#0F172A]/90 backdrop-blur-md border border-white/10 text-white text-[13px] font-medium px-4 py-3 rounded-2xl shadow-lg animate-fade-in"
        >
          {toast}
        </div>
      )}
    </div>
  )
}
