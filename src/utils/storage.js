export const STORAGE_KEY = 'petacapaian_data_v1'

export const INITIAL_STATE = {
  activeStep: 1, // 1: Perencanaan (CP & TP), 2: Input Asesmen Siswa, 3: Hasil Analisis AI
  cpText: '',
  cpAnalysis: null, // { subject, fase, kompetensiInti: [], lingkupMateri: [], analyzedAt }
  tps: [], // [{ id, code, title, description, indicators: [], kktp: 75, verified: false }]
  students: [], // [{ id, name, createdAt, assessments: { [tpId]: { formatif, sumatif, note } }, aiDecision: { status: 'pending'|'approved'|'edited'|'rejected', customAdvice: '', updatedAt } }]
  highlightedStudentId: null,
}

export function loadAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...INITIAL_STATE }
    const parsed = JSON.parse(raw)
    return {
      ...INITIAL_STATE,
      ...parsed,
      tps: Array.isArray(parsed.tps) ? parsed.tps : [],
      students: Array.isArray(parsed.students) ? parsed.students : [],
    }
  } catch (err) {
    console.warn('Gagal memuat state dari localStorage:', err)
    return { ...INITIAL_STATE }
  }
}

export function saveAppState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (err) {
    console.warn('Gagal menyimpan state ke localStorage:', err)
  }
}

export function resetAppState() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (err) {
    console.warn('Gagal mereset localStorage:', err)
  }
  return { ...INITIAL_STATE }
}
