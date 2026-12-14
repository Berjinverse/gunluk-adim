import { useEffect, useState } from 'react'
import HabitCard from './components/HabitCard.jsx'
import { dateKey, formatToday, loadHabits, saveHabits } from './utils.js'

export default function App() {
  const [habits, setHabits] = useState(loadHabits)
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  // Alışkanlıklar her değiştiğinde LocalStorage'a kaydedilir
  useEffect(() => {
    saveHabits(habits)
  }, [habits])

  const todayKey = dateKey(new Date())
  const doneToday = habits.filter((h) => h.doneDates.includes(todayKey)).length
  const percent = habits.length ? Math.round((doneToday / habits.length) * 100) : 0

  function handleAdd(e) {
    e.preventDefault()
    const clean = name.trim()
    if (!clean) {
      setError('Lütfen bir alışkanlık adı yaz.')
      return
    }
    if (habits.some((h) => h.name.toLowerCase() === clean.toLowerCase())) {
      setError('Bu alışkanlık zaten listede.')
      return
    }
    setHabits([...habits, { id: Date.now(), name: clean, doneDates: [] }])
    setName('')
    setError('')
  }

  function handleToggleDay(id, key) {
    setHabits(
      habits.map((h) => {
        if (h.id !== id) return h
        const done = h.doneDates.includes(key)
        return {
          ...h,
          doneDates: done ? h.doneDates.filter((d) => d !== key) : [...h.doneDates, key],
        }
      }),
    )
  }

  function handleDelete(id) {
    const habit = habits.find((h) => h.id === id)
    if (window.confirm(`"${habit.name}" silinsin mi?`)) {
      setHabits(habits.filter((h) => h.id !== id))
    }
  }

  return (
    <main className="app">
      <header className="header">
        <p className="date">{formatToday()}</p>
        <h1>Günlük Adım</h1>
        <div className="summary">
          <p className="summary-text">
            {habits.length === 0
              ? 'Takip edilecek alışkanlık yok'
              : `Bugün ${doneToday} / ${habits.length} tamamlandı`}
          </p>
          <div
            className="bar"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-label="Bugünkü ilerleme"
          >
            <div className="bar-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </header>

      <form className="form" onSubmit={handleAdd}>
        <label htmlFor="habit-name" className="sr-only">
          Alışkanlık adı
        </label>
        <input
          id="habit-name"
          type="text"
          value={name}
          maxLength={40}
          placeholder="Örn: 20 dakika kitap oku"
          onChange={(e) => {
            setName(e.target.value)
            setError('')
          }}
        />
        <button type="submit" className="btn-add">
          Ekle
        </button>
      </form>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {habits.length === 0 ? (
        <p className="empty">Henüz alışkanlık yok. Yukarıdaki alana ilk alışkanlığını yazıp Ekle'ye bas.</p>
      ) : (
        <ul className="list">
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onToggleDay={handleToggleDay}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}

      <footer className="footer">Verilerin yalnızca bu tarayıcıda (LocalStorage) saklanır.</footer>
    </main>
  )
}
