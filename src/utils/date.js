const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

export function formatDisplayDate(dateValue) {
  return dateFormatter.format(new Date(dateValue))
}

export function getRelativeDayLabel(dateValue) {
  const target = new Date(dateValue)
  const now = new Date()
  const diffMs = now.setHours(0, 0, 0, 0) - target.setHours(0, 0, 0, 0)
  const dayDiff = Math.round(diffMs / 86400000)

  if (dayDiff === 0) {
    return 'Today'
  }

  if (dayDiff === 1) {
    return 'Yesterday'
  }

  if (dayDiff > 1) {
    return `${dayDiff} days ago`
  }

  return 'Upcoming'
}
