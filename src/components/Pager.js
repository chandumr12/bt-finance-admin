// src/components/Pager.js
import React from 'react';
import '../pages/styles.css'; // uses your existing .btn, .btn--ghost, .btn--primary, .muted

/**
 * Numbered pager with ellipses (1 … 4 5 6 … 12)
 * Props:
 *  - page: number (current page, 1-based)
 *  - setPage: fn(newPage)
 *  - totalPages: number
 *  - maxLen?: number (optional; default 7)
 */
export default function Pager({ page, setPage, totalPages, maxLen = 7 }) {
  const getPageList = (total, current, maxLength) => {
    if (maxLength < 5) maxLength = 5;
    const range = (s, e) => Array.from({ length: e - s + 1 }, (_, i) => s + i);

    if (total <= maxLength) return range(1, total);

    const side = 2; // pages to force show at start/end
    const window = maxLength - side * 2 - 2; // middle window when both ellipses present
    const left = Math.max(3, current - Math.floor(window / 2));
    const right = Math.min(total - 2, left + window - 1);
    const newLeft = Math.max(3, Math.min(left, right - window + 1));

    const pages = [1, 2];
    if (newLeft > 3) pages.push('…');
    pages.push(...range(newLeft, right));
    if (right < total - 2) pages.push('…');
    pages.push(total - 1, total);
    return pages;
  };

  const list = getPageList(totalPages, page, maxLen);
  const goTo = (p) => setPage(Math.min(Math.max(1, p), totalPages));

  return (
    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', alignItems: 'center', padding: '8px 0' }}>
      <button className="btn btn--ghost" disabled={page <= 1} onClick={() => goTo(1)}>« First</button>
      <button className="btn btn--ghost" disabled={page <= 1} onClick={() => goTo(page - 1)}>‹ Prev</button>

      {list.map((p, i) =>
        p === '…' ? (
          <span key={`dots-${i}`} className="muted" style={{ padding: '6px 8px' }}>…</span>
        ) : (
          <button
            key={p}
            className={`btn ${p === page ? 'btn--primary' : 'btn--ghost'}`}
            onClick={() => goTo(p)}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        )
      )}

      <button className="btn btn--ghost" disabled={page >= totalPages} onClick={() => goTo(page + 1)}>Next ›</button>
      <button className="btn btn--ghost" disabled={page >= totalPages} onClick={() => goTo(totalPages)}>Last »</button>
    </div>
  );
}
