export const FORMATIF_LEVELS = [
  'Perlu Bimbingan',
  'Cukup',
  'Baik',
  'Sangat Baik',
]

export const DEFAULT_KKTP = 75

export const SAMPLE_CP =
  'Pada akhir Fase B (Kelas IV SD), peserta didik dapat membandingkan dan mengurutkan antar-pecahan dengan pembilang satu dan antar-pecahan dengan penyebut yang sama. Peserta didik dapat mengenali pecahan senilai menggunakan gambar dan simbol matematika, serta menyelesaikan masalah kontekstual sehari-hari yang berkaitan dengan bilangan pecahan.'

/**
 * Menganalisis teks Capaian Pembelajaran (CP) menjadi:
 * - Kompetensi Inti
 * - Lingkup Materi
 * - 3 Tujuan Pembelajaran (TP) operasional + indikator
 */
export function analyzeCPText(rawText) {
  const text = (rawText || '').trim()
  const lower = text.toLowerCase()

  // Deteksi kasus contoh Matematika Bilangan Pecahan (atau mengandung kata pecahan)
  const isPecahan =
    lower.includes('pecahan') ||
    lower.includes('pembilang') ||
    lower.includes('penyebut')

  if (isPecahan) {
    return {
      cpAnalysis: {
        subject: 'Matematika',
        fase: 'Fase B (Kelas IV SD)',
        kompetensiInti: [
          'Membandingkan antar-pecahan dengan pembilang satu dan penyebut yang sama',
          'Mengurutkan bilangan pecahan dari nilai terkecil hingga terbesar atau sebaliknya',
          'Mengenali dan merepresentasikan pecahan senilai melalui media gambar dan simbol',
          'Menyelesaikan masalah kontekstual sehari-hari menggunakan konsep bilangan pecahan',
        ],
        lingkupMateri: [
          'Pecahan dengan pembilang satu (1/2, 1/3, 1/4, dst.)',
          'Pecahan dengan penyebut yang sama',
          'Pecahan senilai (visual konkret & simbol matematika)',
          'Soal cerita kontekstual bilangan pecahan',
        ],
        analyzedAt: new Date().toISOString(),
      },
      tps: [
        {
          id: 'tp-1',
          code: 'TP 1',
          title: 'Membandingkan & Mengurutkan Pecahan',
          description:
            'Peserta didik mampu membandingkan dan mengurutkan antar-pecahan dengan pembilang satu serta antar-pecahan berpenyebut sama menggunakan tanda perbandingan (<, >, =) secara tepat.',
          indicators: [
            'Menentukan pecahan lebih besar/kecil untuk pembilang satu (mis. 1/2 > 1/4).',
            'Mengurutkan minimal 4 pecahan berpenyebut sama dari terkecil ke terbesar.',
          ],
          kktp: DEFAULT_KKTP,
          verified: false,
        },
        {
          id: 'tp-2',
          code: 'TP 2',
          title: 'Mengenali Pecahan Senilai (Gambar & Simbol)',
          description:
            'Peserta didik mampu mengidentifikasi dan menentukan pecahan senilai melalui representasi gambar/benda konkret serta menuliskannya dalam simbol matematika.',
          indicators: [
            'Mencocokkan dua gambar arsiran yang menunjukkan nilai pecahan sama (mis. 1/2 = 2/4).',
            'Menuliskan minimal dua pecahan senilai secara simbolik menggunakan perkalian/pembagian.',
          ],
          kktp: DEFAULT_KKTP,
          verified: false,
        },
        {
          id: 'tp-3',
          code: 'TP 3',
          title: 'Pemecahan Masalah Kontekstual Pecahan',
          description:
            'Peserta didik mampu menyelesaikan masalah kontekstual kehidupan sehari-hari yang berkaitan dengan perbandingan dan kesetaraan bilangan pecahan secara runtut.',
          indicators: [
            'Memodelkan soal cerita pembagian benda/makanan ke dalam bentuk pecahan.',
            'Menyimpulkan jawaban soal cerita beserta alasan matematis sederhana.',
          ],
          kktp: DEFAULT_KKTP,
          verified: false,
        },
      ],
    }
  }

  // Fallback dinamis berbasis ekstraksi teks untuk CP mata pelajaran/materi lain
  const detectedFase = lower.includes('fase a')
    ? 'Fase A (Kelas I–II SD)'
    : lower.includes('fase c')
      ? 'Fase C (Kelas V–VI SD)'
      : 'Fase B (Kelas III–IV SD)'

  const detectedSubject = lower.includes('ipas') || lower.includes('sains') || lower.includes('tumbuhan') || lower.includes('energi')
    ? 'IPAS'
    : lower.includes('membaca') || lower.includes('teks') || lower.includes('kalimat') || lower.includes('bahasa')
      ? 'Bahasa Indonesia'
      : lower.includes('pancasila') || lower.includes('norma') || lower.includes('hak')
        ? 'Pendidikan Pancasila'
        : lower.includes('bilangan') || lower.includes('bangun') || lower.includes('ukur') || lower.includes('matematika')
          ? 'Matematika'
          : 'Pembelajaran Tematik SD'

  // Pisahkan kalimat untuk bahan ekstraksi
  const sentences = text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 8)

  const kkoList = [
    'memahami',
    'mengidentifikasi',
    'menjelaskan',
    'membandingkan',
    'mengurutkan',
    'menganalisis',
    'menghitung',
    'menyajikan',
    'menyelesaikan',
    'menerapkan',
    'membuat',
    'mengenali',
    'mendeskripsikan',
    'menunjukkan',
    'mengamati',
  ]

  const foundKko = kkoList.filter((k) => lower.includes(k))
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)

  const kompetensiInti =
    foundKko.length >= 2
      ? foundKko.slice(0, 4).map((k) => `${cap(k)} konsep utama sesuai rumusan CP`)
      : [
          'Mengidentifikasi konsep dasar dan unsur penting pada materi pembelajaran',
          'Menjelaskan hubungan antar-konsep menggunakan contoh konkret',
          'Menerapkan pemahaman materi untuk menyelesaikan permasalahan sederhana',
        ]

  const cleanedSnippet = (sentences[0] || text).replace(/^pada akhir fase [a-c][^,]*,\s*/i, '').trim()
  const snippetShort =
    cleanedSnippet.length > 75 ? cleanedSnippet.slice(0, 72) + '...' : cleanedSnippet

  const lingkupMateri = [
    `Konsep inti: ${snippetShort}`,
    sentences[1]
      ? `Penerapan: ${sentences[1].slice(0, 75)}${sentences[1].length > 75 ? '...' : ''}`
      : 'Representasi visual & contoh konkret di lingkungan sekitar',
    'Pemecahan masalah kontekstual sehari-hari tingkat SD',
  ]

  return {
    cpAnalysis: {
      subject: detectedSubject,
      fase: detectedFase,
      kompetensiInti,
      lingkupMateri,
      analyzedAt: new Date().toISOString(),
    },
    tps: [
      {
        id: 'tp-1',
        code: 'TP 1',
        title: 'Pemahaman Konsep Dasar',
        description: `Peserta didik mampu mengidentifikasi dan menjelaskan konsep dasar dari materi "${snippetShort}" dengan bahasa sendiri secara tepat.`,
        indicators: [
          'Menyebutkan ciri atau unsur utama konsep yang dipelajari.',
          'Memberikan minimal dua contoh konkret yang sesuai dengan materi.',
        ],
        kktp: DEFAULT_KKTP,
        verified: false,
      },
      {
        id: 'tp-2',
        code: 'TP 2',
        title: 'Analisis & Representasi Materi',
        description: `Peserta didik mampu membandingkan, mengelompokkan, atau merepresentasikan informasi dari ${detectedSubject} (${detectedFase}) secara terstruktur.`,
        indicators: [
          'Membedakan contoh dan bukan contoh berdasarkan kriteria materi.',
          'Menyajikan hasil pengamatan/latihan dalam bentuk tabel, gambar, atau ringkasan.',
        ],
        kktp: DEFAULT_KKTP,
        verified: false,
      },
      {
        id: 'tp-3',
        code: 'TP 3',
        title: 'Penerapan Kontekstual',
        description: `Peserta didik mampu menerapkan pemahaman materi untuk menyelesaikan persoalan kontekstual sederhana yang dekat dengan kehidupan sehari-hari.`,
        indicators: [
          'Menentukan langkah penyelesaian masalah secara runtut.',
          'Menarik kesimpulan yang relevan dan mampu mengomunikasikannya.',
        ],
        kktp: DEFAULT_KKTP,
        verified: false,
      },
    ],
  }
}

/**
 * Aturan Status per TP (SPEC 3 - Langkah 3):
 * - Tuntas (Hijau): Sumatif >= 75 DAN Formatif (Baik | Sangat Baik)
 * - Perlu Penguatan (Kuning): Salah satu memenuhi syarat dan salah satu di bawah syarat
 * - Perlu Remedial (Merah): Sumatif < 75 DAN Formatif (Perlu Bimbingan | Cukup)
 */
export function evaluateTPStatus(sumatif, formatif, kktp = DEFAULT_KKTP) {
  const score = Number(sumatif)
  const sumatifPass = !Number.isNaN(score) && score >= kktp
  const formatifPass = formatif === 'Baik' || formatif === 'Sangat Baik'

  if (sumatifPass && formatifPass) {
    return {
      status: 'Tuntas',
      color: 'emerald',
      weight: 1,
      sumatifPass,
      formatifPass,
      reason: `Skor sumatif (${score} ≥ ${kktp}) dan rubrik formatif (${formatif}) keduanya memenuhi kriteria ketuntasan.`,
    }
  }

  if (!sumatifPass && !formatifPass) {
    return {
      status: 'Perlu Remedial',
      color: 'rose',
      weight: 0,
      sumatifPass,
      formatifPass,
      reason: `Skor sumatif (${score} < ${kktp}) dan rubrik formatif (${formatif}) keduanya masih di bawah kriteria ketuntasan.`,
    }
  }

  return {
    status: 'Perlu Penguatan',
    color: 'amber',
    weight: 0.5,
    sumatifPass,
    formatifPass,
    reason: sumatifPass
      ? `Skor sumatif sudah tuntas (${score} ≥ ${kktp}), namun proses formatif (${formatif}) masih memerlukan penguatan.`
      : `Proses formatif sudah baik (${formatif}), namun skor sumatif (${score} < ${kktp}) belum mencapai KKTP ${kktp}.`,
  }
}

/**
 * Hitung Progres CP Siswa:
 * ((Jumlah Tuntas * 1 + Jumlah Penguatan * 0.5) / Total TP) * 100%
 */
export function evaluateStudent(student, tps) {
  if (!student || !tps || tps.length === 0) {
    return {
      tpEvaluations: [],
      progressPercent: 0,
      counts: { tuntas: 0, penguatan: 0, remedial: 0 },
      group: 'Remedial',
      avgSumatif: 0,
      aiRecommendation: '',
      parentSummary: '',
    }
  }

  const tpEvaluations = tps.map((tp) => {
    const entry = student.assessments?.[tp.id] || {
      formatif: 'Cukup',
      sumatif: 0,
      note: '',
    }
    const evalResult = evaluateTPStatus(
      entry.sumatif,
      entry.formatif,
      tp.kktp || DEFAULT_KKTP,
    )
    return {
      tpId: tp.id,
      tpCode: tp.code,
      tpTitle: tp.title,
      kktp: tp.kktp || DEFAULT_KKTP,
      sumatif: Number(entry.sumatif),
      formatif: entry.formatif,
      note: entry.note || '',
      ...evalResult,
    }
  })

  const tuntas = tpEvaluations.filter((e) => e.status === 'Tuntas').length
  const penguatan = tpEvaluations.filter((e) => e.status === 'Perlu Penguatan').length
  const remedial = tpEvaluations.filter((e) => e.status === 'Perlu Remedial').length
  const totalTp = tpEvaluations.length

  const progressPercent = Math.round(((tuntas * 1 + penguatan * 0.5) / totalTp) * 100)
  const avgSumatif = Math.round(
    tpEvaluations.reduce((acc, item) => acc + item.sumatif, 0) / totalTp,
  )

  let group = 'Pengayaan'
  if (remedial > 0) {
    group = 'Remedial'
  } else if (penguatan > 0) {
    group = 'Penguatan'
  }

  // Susun rekomendasi tindak lanjut AI berbasis data bukti spesifik
  const remedialItems = tpEvaluations.filter((e) => e.status === 'Perlu Remedial')
  const penguatanItems = tpEvaluations.filter((e) => e.status === 'Perlu Penguatan')
  const tuntasItems = tpEvaluations.filter((e) => e.status === 'Tuntas')

  let aiRecommendation = ''
  if (group === 'Remedial') {
    const codes = remedialItems.map((i) => `${i.tpCode} (${i.tpTitle})`).join(', ')
    aiRecommendation = `Berikan pendampingan remedial terstruktur pada ${codes} menggunakan media visual/benda konkret secara bertahap. Mulai dari latihan terbimbing 1-on-1 atau kelompok kecil, lalu lakukan asesmen ulang formatif sebelum tes sumatif susulan.`
  } else if (group === 'Penguatan') {
    const codes = penguatanItems.map((i) => `${i.tpCode} (${i.tpTitle})`).join(', ')
    const hasHighFormativeLowSum = penguatanItems.some(
      (i) => i.formatifPass && !i.sumatifPass,
    )
    if (hasHighFormativeLowSum) {
      aiRecommendation = `Ananda menunjukkan proses belajar formatif yang baik, namun hasil sumatif pada ${codes} masih di bawah KKTP. Berikan latihan soal bertingkat, bimbingan strategi membaca soal, dan kesempatan perbaikan nilai tanpa tekanan.`
    } else {
      aiRecommendation = `Skor sumatif pada ${codes} telah melampaui KKTP, namun konsistensi proses formatif masih perlu diperkuat. Libatkan siswa dalam diskusi berpasangan (peer-sharing) dan praktik menjelaskan langkah penyelesaian secara lisan.`
    }
  } else {
    aiRecommendation = `Seluruh TP telah tercapai tuntas (${tuntas}/${totalTp} TP, rata-rata sumatif ${avgSumatif}). Berikan tantangan pengayaan berupa proyek mini, soal HOTS terbuka, atau peran tutor sebaya untuk membantu teman sekelas.`
  }

  // Narasi santun & personal untuk Wali Murid
  const firstName = student.name.trim().split(' ')[0] || student.name
  let parentSummary = ''
  if (group === 'Pengayaan') {
    parentSummary = `Bapak/Ibu yang kami hormati, Ananda ${student.name} menunjukkan perkembangan belajar yang sangat membanggakan dengan ketercapaian ${progressPercent}% pada seluruh tujuan pembelajaran. Di rumah, Bapak/Ibu dapat terus mengapresiasi semangat belajar ${firstName} dan mengajaknya berdiskusi tentang penerapan materi dalam kegiatan sehari-hari.`
  } else if (group === 'Penguatan') {
    const focusTitles = penguatanItems.map((i) => i.tpTitle.toLowerCase()).join(' dan ')
    const strongPart =
      tuntasItems.length > 0
        ? `Ananda sudah menguasai ${tuntasItems.map((i) => i.tpTitle.toLowerCase()).join(', ')} dengan baik. `
        : ''
    parentSummary = `Bapak/Ibu yang kami hormati, ${strongPart}Saat ini Ananda ${student.name} telah mencapai progres ${progressPercent}% dan sedang kami dampingi untuk penguatan pada bagian ${focusTitles}. Mohon dukungan Bapak/Ibu di rumah melalui latihan santai 10–15 menit dengan contoh benda sehari-hari agar ${firstName} semakin percaya diri.`
  } else {
    const focusTitles = remedialItems.map((i) => i.tpTitle.toLowerCase()).join(' dan ')
    parentSummary = `Bapak/Ibu yang kami hormati, Ananda ${student.name} saat ini berada pada progres ${progressPercent}% dan sedang mendapatkan pendampingan intensif di sekolah pada materi ${focusTitles}. Setiap anak memiliki ritme belajar yang unik; kami mohon kerja sama Bapak/Ibu untuk mendampingi ${firstName} mengulang konsep dasar secara perlahan dan penuh semangat di rumah.`
  }

  return {
    tpEvaluations,
    progressPercent,
    counts: { tuntas, penguatan, remedial },
    group,
    avgSumatif,
    aiRecommendation,
    parentSummary,
  }
}

/**
 * Menghasilkan Pertanyaan Refleksi Guru otomatis jika ada siswa yang belum tuntas
 */
export function generateTeacherReflections(evaluatedStudents, tps) {
  const incompleteStudents = evaluatedStudents.filter((s) => s.eval.group !== 'Pengayaan')
  if (incompleteStudents.length === 0 || tps.length === 0) return []

  const questions = []

  // Cari TP dengan angka belum tuntas terbanyak
  const tpDifficulty = tps.map((tp) => {
    const belumTuntas = evaluatedStudents.filter((s) => {
      const ev = s.eval.tpEvaluations.find((e) => e.tpId === tp.id)
      return ev && ev.status !== 'Tuntas'
    }).length
    return { tp, belumTuntas }
  })
  tpDifficulty.sort((a, b) => b.belumTuntas - a.belumTuntas)

  if (tpDifficulty[0] && tpDifficulty[0].belumTuntas > 0) {
    const top = tpDifficulty[0]
    questions.push(
      `Pada ${top.tp.code} (${top.tp.title}), terdapat ${top.belumTuntas} dari ${evaluatedStudents.length} siswa yang belum tuntas. Apakah media konkret atau alokasi waktu latihan pada materi ini perlu disesuaikan pada pertemuan berikutnya?`,
    )
  }

  // Cek apakah ada siswa dengan formatif baik tapi sumatif < 75
  const mismatchFormativeHigh = evaluatedStudents.some((s) =>
    s.eval.tpEvaluations.some((e) => e.formatifPass && !e.sumatifPass),
  )
  if (mismatchFormativeHigh) {
    questions.push(
      'Ditemukan siswa dengan performa formatif baik namun skor sumatif belum mencapai KKTP 75. Apakah redaksi soal evaluasi tertulis terlalu kompleks atau siswa membutuhkan pendampingan literasi soal?',
    )
  }

  // Cek apakah ada siswa yang masuk Remedial
  const remedialCount = evaluatedStudents.filter((s) => s.eval.group === 'Remedial').length
  if (remedialCount > 0) {
    questions.push(
      `Bagaimana strategi diferensiasi kelompok kecil selama 15 menit di awal/akhir jam pelajaran agar ${remedialCount} siswa kelompok Remedial tetap merasa aman, termotivasi, dan tidak tertinggal dari teman lainnya?`,
    )
  }

  return questions
}

/**
 * Menghitung Ringkasan Progres Kelas (Sidebar + Modal Kepala Sekolah)
 */
export function calculateClassSummary(students, tps) {
  const evaluatedStudents = students.map((student) => ({
    student,
    eval: evaluateStudent(student, tps),
  }))

  const totalStudents = evaluatedStudents.length
  const classProgressPercent =
    totalStudents === 0
      ? 0
      : Math.round(
          evaluatedStudents.reduce((acc, s) => acc + s.eval.progressPercent, 0) /
            totalStudents,
        )

  const groups = {
    Remedial: evaluatedStudents.filter((s) => s.eval.group === 'Remedial'),
    Penguatan: evaluatedStudents.filter((s) => s.eval.group === 'Penguatan'),
    Pengayaan: evaluatedStudents.filter((s) => s.eval.group === 'Pengayaan'),
  }

  const tpBreakdown = tps.map((tp) => {
    const items = evaluatedStudents
      .map((s) => s.eval.tpEvaluations.find((e) => e.tpId === tp.id))
      .filter(Boolean)
    const tuntas = items.filter((i) => i.status === 'Tuntas').length
    const penguatan = items.filter((i) => i.status === 'Perlu Penguatan').length
    const remedial = items.filter((i) => i.status === 'Perlu Remedial').length
    const avgSumatif =
      items.length === 0
        ? 0
        : Math.round(items.reduce((a, b) => a + b.sumatif, 0) / items.length)
    const masteryPercent =
      items.length === 0
        ? 0
        : Math.round(((tuntas * 1 + penguatan * 0.5) / items.length) * 100)

    return {
      tp,
      tuntas,
      penguatan,
      remedial,
      avgSumatif,
      masteryPercent,
      totalAssessed: items.length,
    }
  })

  const verifiedTpCount = tps.filter((t) => t.verified).length
  const approvedDecisionCount = students.filter(
    (s) => s.aiDecision?.status === 'approved' || s.aiDecision?.status === 'edited',
  ).length

  return {
    evaluatedStudents,
    totalStudents,
    classProgressPercent,
    groups,
    tpBreakdown,
    verifiedTpCount,
    approvedDecisionCount,
  }
}
