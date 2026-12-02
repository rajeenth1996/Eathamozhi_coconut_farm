'use client';

import { useState, useMemo } from 'react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export default function FaqClient({ faqs }: { faqs: FaqItem[] }) {
  const [openIds, setOpenIds] = useState<string[]>(faqs[0] ? [faqs[0].id] : []);
  const [search, setSearch] = useState('');

  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return faqs;
    return faqs.filter(
      f => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
    );
  }, [faqs, search]);

  const toggleItem = (id: string) => {
    setOpenIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const allExpanded = filteredFaqs.length > 0 && filteredFaqs.every(f => openIds.includes(f.id));

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(filteredFaqs.map(f => f.id));
    }
  };

  return (
    <div>
      {/* Search & Expand Controls */}
      <div className="card-botanical p-3 mb-4 bg-white">
        <div className="row g-2 align-items-center">
          <div className="col-sm-8">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 text-success">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0 ps-0"
                placeholder="Search questions (e.g., delivery, UPI, GI tag, spacing)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              )}
            </div>
          </div>
          <div className="col-sm-4 d-flex justify-content-sm-end">
            <button
              type="button"
              onClick={handleToggleAll}
              className="btn btn-outline-success btn-sm rounded-pill px-3 py-2 fw-semibold"
            >
              <i className={`bi ${allExpanded ? 'bi-arrows-collapse' : 'bi-arrows-expand'} me-1`}></i>
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          </div>
        </div>
      </div>

      {/* Accordion Items */}
      {filteredFaqs.length === 0 ? (
        <div className="card-botanical p-5 text-center bg-white">
          <i className="bi bi-question-circle text-muted fs-1 mb-2 d-block"></i>
          <h6 className="fw-bold text-dark">No matching questions found</h6>
          <p className="text-secondary small mb-3">Try a different keyword or reach out directly on WhatsApp.</p>
          <button type="button" className="btn btn-sm btn-outline-success rounded-pill px-3" onClick={() => setSearch('')}>
            Show All Questions
          </button>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {filteredFaqs.map((f, idx) => {
            const isOpen = openIds.includes(f.id);
            return (
              <div
                key={f.id}
                className="card-botanical overflow-hidden bg-white"
                style={isOpen ? { borderColor: 'rgba(10, 110, 78, 0.28)' } : undefined}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(f.id)}
                  aria-expanded={isOpen}
                  className="w-100 text-start bg-transparent border-0 p-4 d-flex align-items-center justify-content-between gap-3"
                >
                  <div className="d-flex align-items-center gap-3">
                    <span
                      className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0 fw-bold font-monospace extra-small"
                      style={{
                        width: '32px',
                        height: '32px',
                        background: isOpen ? 'linear-gradient(135deg, #0a6e4e, #10b981)' : '#f3f1ea',
                        color: isOpen ? '#ffffff' : '#0a6e4e'
                      }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="fw-bold text-dark font-heading fs-6">{f.question}</span>
                  </div>
                  <span
                    className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0 transition-all"
                    style={{
                      width: '30px',
                      height: '30px',
                      background: isOpen ? 'rgba(10, 110, 78, 0.12)' : '#f8f7f3',
                      color: '#0a6e4e',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                    }}
                  >
                    <i className="bi bi-chevron-down small"></i>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-0 animate-fade-in">
                    <div className="pt-3 border-top text-secondary lh-lg small" style={{ paddingLeft: '2.75rem' }}>
                      {f.answer}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
