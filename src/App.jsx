import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { records, recordTags } from './data/mockRecords'
import { formatDisplayDate, getRelativeDayLabel } from './utils/date'

function App() {
  const [activeTag, setActiveTag] = useState('all')
  const [activeSource, setActiveSource] = useState('all')
  const [expandedSourceRecordId, setExpandedSourceRecordId] = useState(null)
  const [expandedCommentRecordId, setExpandedCommentRecordId] = useState(null)
  const [reviewsByRecord, setReviewsByRecord] = useState({})
  const [query, setQuery] = useState('')

  const uniqueSources = useMemo(() => {
    const sourceNames = records.flatMap((item) =>
      item.sources.map((sourceItem) => sourceItem.name),
    )
    return [...new Set(sourceNames)].sort((a, b) => a.localeCompare(b))
  }, [])

  const visibleRecords = useMemo(() => {
    return records.filter((item) => {
      const matchesTag = activeTag === 'all' || item.tag === activeTag
      const matchesSource =
        activeSource === 'all' ||
        item.sources.some((sourceItem) => sourceItem.name === activeSource)
      const normalizedQuery = query.trim().toLowerCase()
      const searchText = [
        item.statement,
        item.politician,
        item.location,
        item.topic,
        item.sources.map((sourceItem) => sourceItem.name).join(' '),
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

  function getRecordReviews(recordId) {
    return (
      reviewsByRecord[recordId] ?? {
        likes: 0,
        dislikes: 0,
        draftComment: '',
        comments: [],
      }
    )
  }

  function handleReaction(recordId, reactionType) {
    setReviewsByRecord((currentReviews) => {
      const existingReview =
        currentReviews[recordId] ?? getRecordReviews(recordId)
      const nextReview = {
        ...existingReview,
        likes:
          reactionType === 'like' ? existingReview.likes + 1 : existingReview.likes,
        dislikes:
          reactionType === 'dislike'
            ? existingReview.dislikes + 1
            : existingReview.dislikes,
      }
      return { ...currentReviews, [recordId]: nextReview }
    })
  }

  function handleDraftComment(recordId, value) {
    setReviewsByRecord((currentReviews) => {
      const existingReview =
        currentReviews[recordId] ?? getRecordReviews(recordId)
      return {
        ...currentReviews,
        [recordId]: { ...existingReview, draftComment: value },
      }
    })
  }

  function handleAddComment(recordId) {
    setReviewsByRecord((currentReviews) => {
      const existingReview =
        currentReviews[recordId] ?? getRecordReviews(recordId)
      const trimmedComment = existingReview.draftComment.trim()

      if (!trimmedComment) {
        return currentReviews
      }

      return {
        ...currentReviews,
        [recordId]: {
          ...existingReview,
          comments: [...existingReview.comments, trimmedComment],
          draftComment: '',
        },
      }
    })
  }

  useEffect(() => {
    function handleOutsideSourceClick(event) {
      if (
        expandedSourceRecordId &&
        !event.target.closest('.card-source-wrap')
      ) {
        setExpandedSourceRecordId(null)
      }
    }

    document.addEventListener('mousedown', handleOutsideSourceClick)
    return () => {
      document.removeEventListener('mousedown', handleOutsideSourceClick)
    }
  }, [expandedSourceRecordId])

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

      <div className="body-region">
        <div className="layout-grid">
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
                visibleRecords.map((item) => {
                  const recordReview = getRecordReviews(item.id)

                  return (
                  <article key={item.id} className="feed-card neumo-panel">
                    <div className="card-meta">
                      <span className={`tag tag-${item.tag}`}>{item.tag}</span>
                      <div className="meta-right">
                        <div className="meta-reactions" aria-label="Statement reactions">
                          <button
                            type="button"
                            className="reaction-btn"
                            onClick={() => handleReaction(item.id, 'like')}
                            aria-label="Like statement"
                          >
                            👍 <span>{recordReview.likes}</span>
                          </button>
                          <button
                            type="button"
                            className="reaction-btn"
                            onClick={() => handleReaction(item.id, 'dislike')}
                            aria-label="Dislike statement"
                          >
                            👎 <span>{recordReview.dislikes}</span>
                          </button>
                        </div>
                        <p className="meta-date">
                          {formatDisplayDate(item.date)} · {getRelativeDayLabel(item.date)}
                        </p>
                      </div>
                    </div>

                    <h2>{item.politician}</h2>
                    <p className="meta-location">{item.location}</p>
                    <p className="statement-text">{item.statement}</p>

                    <footer className="card-footer">
                      <div className="card-source-wrap">
                        <p className="source-line">
                          <span>Source:</span>{' '}
                          <button
                            type="button"
                            className="source-trigger"
                            onClick={() =>
                              setExpandedSourceRecordId((currentId) =>
                                currentId === item.id ? null : item.id,
                              )
                            }
                          >
                            {item.sources.length === 1
                              ? `${item.sources[0].name} (view original link)`
                              : `${item.sources.length} sources available (view links)`}
                          </button>
                        </p>
                        {expandedSourceRecordId === item.id && (
                          <div className="source-modal">
                            <p>Original source links</p>
                            <ul>
                              {item.sources.map((sourceItem) => (
                                <li key={sourceItem.url}>
                                  <a href={sourceItem.url}>{sourceItem.name}</a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                      <p>Topic: {item.topic}</p>
                    </footer>

                    <div className="card-actions" aria-label="Statement engagement actions">
                      <button
                        type="button"
                        className="action-btn"
                        onClick={() =>
                          setExpandedCommentRecordId((currentId) =>
                            currentId === item.id ? null : item.id,
                          )
                        }
                      >
                        Comment ({recordReview.comments.length})
                      </button>
                    </div>

                    {expandedCommentRecordId === item.id && (
                      <div className="comment-panel">
                        <label htmlFor={`comment-${item.id}`} className="comment-label">
                          Add your review
                        </label>
                        <div className="comment-input-row">
                          <input
                            id={`comment-${item.id}`}
                            type="text"
                            placeholder="Write your thoughts about this statement"
                            value={recordReview.draftComment}
                            onChange={(event) =>
                              handleDraftComment(item.id, event.target.value)
                            }
                          />
                          <button
                            type="button"
                            className="post-comment-btn"
                            onClick={() => handleAddComment(item.id)}
                          >
                            Post
                          </button>
                        </div>
                        {recordReview.comments.length > 0 && (
                          <ul className="comment-list">
                            {recordReview.comments.map((comment, index) => (
                              <li key={`${item.id}-comment-${index}`}>{comment}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </article>
                  )
                })
              )}
            </section>
          </section>
        </div>

        <footer className="page-footer neumo-panel">
          <p>NetaKeVade • Built for public accountability and informed citizens.</p>
        </footer>
      </div>
    </main>
  )
}

export default App
