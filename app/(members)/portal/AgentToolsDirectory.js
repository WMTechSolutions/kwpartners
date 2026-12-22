'use client'
import { useState } from 'react'
import { AGENT_TOOLS, AGENT_TOOL_CATEGORIES } from '../../lib/toolsCatalog'

export default function AgentToolsDirectory() {
  const [category, setCategory] = useState('All')

  const visible =
    category === 'All'
      ? AGENT_TOOLS
      : AGENT_TOOLS.filter((t) => t.category === category)

  return (
    <div>
      <div className="tools-filter-bar">
        <div className="tools-tabs" role="tablist" aria-label="Tool categories">
          {AGENT_TOOL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={`tools-tab${category === cat ? ' tools-tab-active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          {visible.length} of {AGENT_TOOLS.length} tools
        </span>
      </div>

      <div className="tools-grid">
        {visible.map((tool) => (
          <a key={tool.slug} href={`/portal/tools/${tool.slug}`} className="tool-card">
            <div className="tool-card-top">
              <span className="tool-cat-tag">{tool.category}</span>
              <span
                className={`tool-status ${
                  tool.status === 'live' ? 'tool-status-live' : 'tool-status-queued'
                }`}
              >
                {tool.status === 'live' ? 'Live' : `Batch ${tool.batch}`}
              </span>
            </div>
            <h3>{tool.name}</h3>
            <p>{tool.summary}</p>
            <div className="tool-card-foot">
              <span>{tool.status === 'live' ? 'Open Tool' : 'Preview Slot'}</span>
              <span style={{ color: 'var(--red-bright)' }}>→</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
