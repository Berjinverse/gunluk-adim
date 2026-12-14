// Tarih ve veri yardımcı fonksiyonları

export const STORAGE_KEY = 'gunluk-adim-aliskanliklar'

const GUN_ADLARI = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt']

// Yerel saate göre "YYYY-AA-GG" biçiminde anahtar üretir
export function dateKey(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// Bugünden n gün öncesinin tarihini döndürür
export function daysAgo(n) {
  const date = new Date()
  date.setDate(date.getDate() - n)
  return date
}

// Son 7 günü (eskiden yeniye) döndürür
export function lastSevenDays() {
  return [6, 5, 4, 3, 2, 1, 0].map((n) => {
    const date = daysAgo(n)
    return {
      key: dateKey(date),
      label: n === 0 ? 'Bugün' : GUN_ADLARI[date.getDay()],
      isToday: n === 0,
    }
  })
}

// Üst üste kaç gün yapıldığını hesaplar (bugün yapılmadıysa dünden sayar)
export function calculateStreak(doneDates) {
  const set = new Set(doneDates)
  let i = set.has(dateKey(daysAgo(0))) ? 0 : 1
  let count = 0
  while (set.has(dateKey(daysAgo(i)))) {
    count++
    i++
  }
  return count
}

// LocalStorage'dan güvenli okuma
export function loadHabits() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const data = raw ? JSON.parse(raw) : []
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

// LocalStorage'a güvenli yazma
export function saveHabits(habits) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
  } catch {
    // Depolama dolu veya kapalıysa uygulama yine de çalışmaya devam eder
  }
}

export function formatToday() {
  return new Date().toLocaleDateString('tr-TR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}
