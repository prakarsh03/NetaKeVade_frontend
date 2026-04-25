import { useMemo, useState } from 'react'
import './App.css'
import { records, recordTags } from './data/mockRecords'
import { formatDisplayDate, getRelativeDayLabel } from './utils/date'

function App() {
  const [activeTag, setActiveTag] = useState('all')
  const [activeSource, setActiveSource] = useState('all')
  const [activeNav, setActiveNav] = useState('Feed Overview')
  const [query, setQuery] = useState('')
  const navItems = [
    'Feed Overview',
    'Promises & Vows',
    'Statements',
    'POV Records',
    'Saved Filters',
  ]

  const uniqueSources = useMemo(() => {
    const sourceNames = records.map((item) => item.source.name)
    return [...new Set(sourceNames)].sort((a, b) => a.localeCompare(b))
  }, [])

  const visibleRecords = useMemo(() => {
    return records.filter((item) => {
      const matchesTag = activeTag === 'all' || item.tag === activeTag
      const matchesSource =
        activeSource === 'all' || item.source.name === activeSource
      const normalizedQuery = query.trim().toLowerCase()
      const searchText = [
        item.statement,
        item.politician,
        item.location,
        item.topic,
        item.source.name,
        item.tag,
        item.date,
      ]
        .join(' ')
        .toLowerCase()
      const matchesQuery =
        normalizedQuery.length === 0 || searchText.includes(normalizedQuery)

      return matchesTag && matchesSource && matchesQuery
    })
  }, [activeTag, activeSource, query])

  const totalVows = records.filter((item) => item.tag === 'vow').length
  const totalStatements = records.filter((item) => item.tag === 'statement').length
  const totalPov = records.filter((item) => item.tag === 'pov').length

  return (
    <main className="app-shell">
      <header className="top-header neumo-panel">
        <div>
          <p className="hero-kicker">Public accountability feed</p>
          <h1>NetaKeVade</h1>
        </div>
        <p className="header-copy">
          Track promises and statements from public leaders in one place.
        </p>
      </header>

      <div className="layout-grid">
        <aside className="sidebar neumo-panel">
          <h2>Navigation</h2>
          <ul className="sidebar-list">
            {navItems.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className={`sidebar-btn ${activeNav === item ? 'active' : ''}`}
                  onClick={() => setActiveNav(item)}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <section className="content-area">
          <section className="dashboard neumo-panel">
            <p className="hero-kicker">Dashboard</p>
            <h2>Citizen-first transparency board</h2>
            <p className="hero-copy">
              Monitor what leaders said, where they said it, and how often they are
              repeating key commitments.
            </p>

            <div className="stats-grid" aria-label="Overview statistics">
              <article className="stat-card">
                <p className="stat-label">Total entries</p>
                <p className="stat-value">{records.length}</p>
              </article>
              <article className="stat-card">
                <p className="stat-label">Vows tracked</p>
                <p className="stat-value">{totalVows}</p>
              </article>
              <article className="stat-card">
                <p className="stat-label">Statements tracked</p>
                <p className="stat-value">{totalStatements}</p>
              </article>
              <article className="stat-card">
                <p className="stat-label">POV tracked</p>
                <p className="stat-value">{totalPov}</p>
              </article>
            </div>
          </section>

          <section className="toolbar neumo-panel" aria-label="Feed filters">
            <div className="chip-list" role="tablist" aria-label="Filter by tag">
              <button
                type="button"
                className={`chip ${activeTag === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTag('all')}
              >
                All
              </button>
              {recordTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`chip ${activeTag === tag ? 'active' : ''}`}
                  onClick={() => setActiveTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="filters-row">
              <label className="source-filter" htmlFor="source-filter">
                <span>Source</span>
                <select
                  id="source-filter"
                  value={activeSource}
                  onChange={(event) => setActiveSource(event.target.value)}
                >
                  <option value="all">All sources</option>
                  {uniqueSources.map((sourceName) => (
                    <option key={sourceName} value={sourceName}>
                      {sourceName}
                    </option>
                  ))}
                </select>
              </label>

              <label className="search-wrap" htmlFor="record-search">
                <span className="sr-only">Search in feed</span>
                <div className="search-input-row">
                  <input
                    id="record-search"
                    type="search"
                    placeholder="Search statement, politician, location, topic"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                  {query.trim().length > 0 && (
                    <button
                      type="button"
                      className="clear-search"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </label>
            </div>

            <p className="results-summary">
              Showing <strong>{visibleRecords.length}</strong> of{' '}
              <strong>{records.length}</strong> records
              {query.trim() ? ` for "${query.trim()}"` : ''}
              {activeTag !== 'all' ? ` in ${activeTag}` : ''}
              {activeSource !== 'all' ? ` from ${activeSource}` : ''}
            </p>
          </section>

          <section className="feed" aria-live="polite">
            {visibleRecords.length === 0 ? (
              <article className="empty-state neumo-panel">
                <h2>No records found</h2>
                <p>Try a different tag, source, or search term.</p>
              </article>
            ) : (
              visibleRecords.map((item) => (
                <article key={item.id} className="feed-card neumo-panel">
                  <div className="card-meta">
                    <span className={`tag tag-${item.tag}`}>{item.tag}</span>
                    <p className="meta-date">
                      {formatDisplayDate(item.date)} · {getRelativeDayLabel(item.date)}
                    </p>
                  </div>

                  <h2>{item.politician}</h2>
                  <p className="meta-location">{item.location}</p>
                  <p className="statement-text">{item.statement}</p>

                  <footer className="card-footer">
                    <p>Source: {item.source.name}</p>
                    <p>Topic: {item.topic}</p>
                  </footer>
                </article>
              ))
            )}
          </section>
        </section>
      </div>

      <footer className="page-footer neumo-panel">
        <p>NetaKeVade • Built for public accountability and informed citizens.</p>
      </footer>
    </main>
  )
}

export default App
