import { calculateStreak, lastSevenDays } from '../utils.js'

export default function HabitCard({ habit, onToggleDay, onDelete }) {
  const days = lastSevenDays()
  const streak = calculateStreak(habit.doneDates)

  return (
    <li className="card">
      <div className="card-top">
        <div>
          <h3 className="card-title">{habit.name}</h3>
          <p className="card-streak">
            {streak > 0 ? `${streak} gün üst üste` : 'Seri henüz başlamadı'}
          </p>
        </div>
        <button
          type="button"
          className="btn-delete"
          onClick={() => onDelete(habit.id)}
          aria-label={`${habit.name} alışkanlığını sil`}
        >
          Sil
        </button>
      </div>

      <div className="week">
        {days.map((day) => {
          const done = habit.doneDates.includes(day.key)
          return (
            <button
              key={day.key}
              type="button"
              className={`day${done ? ' done' : ''}${day.isToday ? ' today' : ''}`}
              onClick={() => onToggleDay(habit.id, day.key)}
              aria-pressed={done}
              aria-label={`${habit.name}, ${day.label}: ${done ? 'yapıldı' : 'yapılmadı'}`}
            >
              <span className="day-mark">{done ? '✓' : ''}</span>
              <span className="day-label">{day.label}</span>
            </button>
          )
        })}
      </div>
    </li>
  )
}
