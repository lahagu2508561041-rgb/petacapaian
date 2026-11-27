import React from 'react'
import { BookOpenCheck, ClipboardEdit, SlidersHorizontal, FileCheck } from 'lucide-react'

export default function BottomNav({
  activeStep,
  reportModalOpen,
  onSelectStep,
  onOpenReportModal,
  totalTps,
  totalStudents,
}) {
  const tabs = [
    {
      key: 'step-1',
      label: 'CP',
      icon: BookOpenCheck,
      active: !reportModalOpen && activeStep === 1,
      badge: totalTps > 0 ? totalTps : null,
      onClick: () => onSelectStep(1),
    },
    {
      key: 'step-2',
      label: 'Asesmen',
      icon: ClipboardEdit,
      active: !reportModalOpen && activeStep === 2,
      badge: totalStudents > 0 ? totalStudents : null,
      onClick: () => onSelectStep(2),
    },
    {
      key: 'step-3',
      label: 'Analisis',
      icon: SlidersHorizontal,
      active: !reportModalOpen && activeStep === 3,
      badge: null,
      onClick: () => onSelectStep(3),
    },
    {
      key: 'report',
      label: 'Laporan',
      icon: FileCheck,
      active: reportModalOpen,
      badge: null,
      onClick: onOpenReportModal,
    },
  ]

  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 px-3 pb-safe pt-1 pointer-events-none">
      <nav
        aria-label="Navigasi utama mobile"
        className="pointer-events-auto max-w-md mx-auto ios-glass rounded-full p-1.5 flex items-center justify-between gap-1"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.key}
              type="button"
              onClick={tab.onClick}
              aria-label={tab.label}
              aria-current={tab.active ? 'page' : undefined}
              className={`font-display relative h-12 rounded-full flex items-center justify-center ios-spring active:scale-[0.95] cursor-pointer overflow-hidden ${
                tab.active
                  ? 'flex-[1.55] min-w-0 px-3 sm:px-4 bg-[#2563EB] text-white font-semibold gap-1.5 sm:gap-2 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_14px_-2px_rgba(37,99,235,0.45)]'
                  : 'flex-1 min-w-[44px] px-1.5 sm:px-2 text-slate-500 hover:text-[#2563EB] hover:bg-white/60'
              }`}
            >
              <span className="relative inline-flex items-center justify-center shrink-0">
                <Icon className="w-[20px] h-[20px]" strokeWidth={tab.active ? 2.25 : 1.9} />
                {tab.badge !== null && !tab.active && (
                  <span className="num font-mono absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-md bg-slate-100 border border-slate-200/80 text-slate-700 text-[9.5px] font-semibold flex items-center justify-center leading-none">
                    {tab.badge}
                  </span>
                )}
              </span>

              {tab.active && (
                <span className="anim-panel-in min-w-0 text-[12px] sm:text-[12.5px] leading-none tracking-[-0.01em] flex items-center gap-1.5">
                  <span className="truncate">{tab.label}</span>
                  {tab.badge !== null && (
                    <span className="num font-mono text-[10px] px-1.5 py-0.5 rounded-md bg-white/20 text-white font-semibold leading-none shrink-0">
                      {tab.badge}
                    </span>
                  )}
                </span>
              )}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
