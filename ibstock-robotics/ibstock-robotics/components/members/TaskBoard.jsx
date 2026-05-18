'use client';

import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'ibr-tasks-v1';

const CATEGORIES = [
  { id: 'mechanical', label: 'Mechanical', accent: 'var(--accent-bright)' },
  { id: 'programming', label: 'Programming', accent: '#06b6d4' },
  { id: 'outreach', label: 'Outreach', accent: '#e11d48' },
];

const PRIORITIES = [
  { id: 'low', label: 'Low' },
  { id: 'med', label: 'Medium' },
  { id: 'high', label: 'High' },
  { id: 'crit', label: 'Critical' },
];

const STATUSES = [
  { id: 'todo', label: 'To Do' },
  { id: 'doing', label: 'Doing' },
  { id: 'done', label: 'Done' },
];

const PRIORITY_CLASS = {
  low: 'border-graphite text-graphite',
  med: 'border-[var(--warn)] text-[var(--warn)]',
  high: 'border-[var(--danger)] text-[var(--danger)]',
  crit: 'bg-[var(--danger)] border-[var(--danger)] text-white',
};

const STATUS_CLASS = {
  todo: 'border-[var(--border-strong)] text-steel',
  doing: 'border-[var(--accent)] text-[var(--accent-bright)]',
  done: 'border-[var(--success)] text-[var(--success)]',
};

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function initials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function fmtDate(d) {
  if (!d) return '';
  const date = new Date(d);
  if (isNaN(date)) return '';
  const opts = { month: 'short', day: 'numeric' };
  if (date.getFullYear() !== new Date().getFullYear()) opts.year = '2-digit';
  return date.toLocaleDateString('en-GB', opts);
}

function dueStatus(d) {
  if (!d) return '';
  const due = new Date(d);
  due.setHours(23, 59, 59, 999);
  const ms = due - Date.now();
  if (ms < 0) return 'overdue';
  if (ms < 3 * 24 * 60 * 60 * 1000) return 'soon';
  return '';
}

const SEED = [
  {
    id: uid(),
    title: 'Redesign intake roller assembly',
    description: 'Polyurethane rollers slipping on game elements. Test alternatives and log grip data.',
    category: 'mechanical',
    priority: 'high',
    assignee: 'Reuben',
    due: '',
    status: 'doing',
    createdAt: Date.now(),
  },
  {
    id: uid(),
    title: 'Wire motor controllers to Control Hub',
    description: 'Map ports, label cables both ends, update wiring diagram.',
    category: 'mechanical',
    priority: 'med',
    assignee: 'Deniz',
    due: '',
    status: 'todo',
    createdAt: Date.now(),
  },
  {
    id: uid(),
    title: 'Tune autonomous PID for strafing',
    description: 'Reduce overshoot on lateral movements. Log telemetry to CSV.',
    category: 'programming',
    priority: 'high',
    assignee: 'Jensen',
    due: '',
    status: 'doing',
    createdAt: Date.now(),
  },
  {
    id: uid(),
    title: 'OpenCV pipeline for sample detection',
    description: 'HSV threshold then contour filter. Test under venue lighting.',
    category: 'programming',
    priority: 'med',
    assignee: 'Gus',
    due: '',
    status: 'todo',
    createdAt: Date.now(),
  },
  {
    id: uid(),
    title: 'Draft sponsor outreach letter',
    description: 'Target 5 local engineering firms before end of month.',
    category: 'outreach',
    priority: 'med',
    assignee: 'Peace',
    due: '',
    status: 'todo',
    createdAt: Date.now(),
  },
  {
    id: uid(),
    title: 'Update portfolio with CAD renders',
    category: 'outreach',
    priority: 'low',
    assignee: '',
    due: '',
    status: 'todo',
    createdAt: Date.now(),
  },
];

export default function TaskBoard() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState(null); // null | 'new' | {id}
  const [hydrated, setHydrated] = useState(false);

  // Load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setTasks(JSON.parse(raw));
      } else {
        setTasks(SEED);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED));
      }
    } catch (_) {
      setTasks(SEED);
    }
    setHydrated(true);
  }, []);

  // Persist
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (_) {}
  }, [tasks, hydrated]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const doing = tasks.filter((t) => t.status === 'doing').length;
    const done = tasks.filter((t) => t.status === 'done').length;
    const overdue = tasks.filter(
      (t) => t.due && t.status !== 'done' && dueStatus(t.due) === 'overdue',
    ).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { total, doing, done, overdue, pct };
  }, [tasks]);

  function filtered(cat) {
    return tasks
      .filter((t) => t.category === cat)
      .filter((t) => filter === 'all' || t.status === filter)
      .sort((a, b) => {
        const so = { todo: 0, doing: 1, done: 2 };
        if (so[a.status] !== so[b.status]) return so[a.status] - so[b.status];
        const po = { crit: 0, high: 1, med: 2, low: 3 };
        if (po[a.priority] !== po[b.priority])
          return po[a.priority] - po[b.priority];
        if (a.due && b.due) return new Date(a.due) - new Date(b.due);
        if (a.due) return -1;
        if (b.due) return 1;
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
  }

  function setStatus(id, status) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status, updatedAt: Date.now() } : t,
      ),
    );
  }

  function upsert(data) {
    if (modal && modal.id) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === modal.id ? { ...t, ...data, updatedAt: Date.now() } : t,
        ),
      );
    } else {
      setTasks((prev) => [
        ...prev,
        { id: uid(), createdAt: Date.now(), ...data },
      ]);
    }
    setModal(null);
  }

  function remove(id) {
    if (!confirm('Delete this task? This cannot be undone.')) return;
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setModal(null);
  }

  return (
    <div>
      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--border)] border border-[var(--border)] mb-6">
        {[
          { label: 'Total tasks', value: stats.total, sub: 'all categories' },
          {
            label: 'In progress',
            value: stats.doing,
            sub: 'active assignments',
          },
          {
            label: 'Completed',
            value: stats.done,
            sub: `${stats.pct}% completion`,
          },
          { label: 'Overdue', value: stats.overdue, sub: 'past due date' },
        ].map((s) => (
          <div key={s.label} className="bg-obsidian-elev px-5 py-4 relative">
            <span className="absolute top-0 left-0 w-[3px] h-full bg-[var(--accent)]" />
            <div className="mono text-[9px] uppercase tracking-[0.18em] text-steel">
              {s.label}
            </div>
            <div className="mono text-3xl font-bold text-titanium mt-1 leading-none">
              {s.value}
            </div>
            <div className="mono text-[10px] uppercase tracking-[0.18em] text-graphite mt-2">
              {s.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Filter + new */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="mono text-[10px] uppercase tracking-[0.18em] text-steel mr-1">
            Filter
          </span>
          {[
            { id: 'all', label: 'All' },
            { id: 'todo', label: 'To Do' },
            { id: 'doing', label: 'In Progress' },
            { id: 'done', label: 'Done' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`mono text-[11px] uppercase tracking-[0.1em] px-3 py-1.5 border transition-colors ${
                filter === f.id
                  ? 'bg-titanium text-obsidian border-titanium'
                  : 'bg-obsidian-elev border-[var(--border)] text-steel hover:text-titanium hover:border-[var(--border-strong)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <button onClick={() => setModal({})} className="btn-primary">
          + New Task
        </button>
      </div>

      {/* Columns */}
      <div className="grid lg:grid-cols-3 gap-5">
        {CATEGORIES.map((cat) => {
          const list = filtered(cat.id);
          const totalInCat = tasks.filter((t) => t.category === cat.id).length;
          return (
            <div
              key={cat.id}
              className="bg-obsidian-elev border border-[var(--border)] flex flex-col min-h-[280px]"
            >
              <div className="px-5 py-3 border-b border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: cat.accent }}
                  />
                  <span className="mono text-[11px] uppercase tracking-[0.18em] text-titanium font-semibold">
                    {cat.label}
                  </span>
                </div>
                <span className="mono text-[10px] text-steel border border-[var(--border)] px-2 py-0.5 bg-[var(--bg)]">
                  {filter === 'all' ? totalInCat : `${list.length} / ${totalInCat}`}
                </span>
              </div>
              <div className="p-3 flex flex-col gap-2.5 flex-1">
                {list.length === 0 ? (
                  <div className="text-center py-12 mono text-[10px] uppercase tracking-[0.18em] text-graphite">
                    — No tasks —
                  </div>
                ) : (
                  list.map((t) => {
                    const due = dueStatus(t.due);
                    return (
                      <div
                        key={t.id}
                        onClick={() => setModal({ id: t.id })}
                        className={`group cursor-pointer bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--border-strong)] hover:translate-x-[2px] transition-all p-3.5 ${
                          t.status === 'done' ? 'opacity-55' : ''
                        }`}
                      >
                        <div className="flex justify-between items-start gap-3 mb-1.5">
                          <div
                            className={`text-titanium font-semibold text-sm leading-snug ${
                              t.status === 'done' ? 'line-through' : ''
                            }`}
                          >
                            {t.title}
                          </div>
                          <span
                            className={`mono text-[9px] uppercase tracking-[0.14em] px-1.5 py-0.5 border whitespace-nowrap ${PRIORITY_CLASS[t.priority]}`}
                          >
                            {
                              PRIORITIES.find((p) => p.id === t.priority)
                                ?.label
                            }
                          </span>
                        </div>
                        {t.description && (
                          <div className="text-steel text-[12px] leading-[1.45] mb-2 line-clamp-2">
                            {t.description}
                          </div>
                        )}
                        <div className="flex items-center justify-between gap-3 mono text-[10px]">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`w-[18px] h-[18px] grid place-items-center text-[9px] font-bold flex-shrink-0 ${
                                t.assignee
                                  ? 'bg-[var(--accent)] text-white'
                                  : 'bg-[var(--bg)] text-graphite border border-dashed border-[var(--border-strong)]'
                              }`}
                            >
                              {t.assignee ? initials(t.assignee) : '?'}
                            </span>
                            <span className="text-titanium truncate">
                              {t.assignee || 'Unassigned'}
                            </span>
                          </div>
                          {t.due && (
                            <span
                              className={`whitespace-nowrap ${
                                due === 'overdue'
                                  ? 'text-[var(--danger)] font-semibold'
                                  : due === 'soon'
                                  ? 'text-[var(--warn)] font-semibold'
                                  : 'text-steel'
                              }`}
                            >
                              {fmtDate(t.due)}
                            </span>
                          )}
                        </div>
                        {/* Status pills */}
                        <div className="flex gap-1.5 mt-3 pt-3 border-t border-[var(--border)]">
                          {STATUSES.map((s) => {
                            const active = t.status === s.id;
                            return (
                              <button
                                key={s.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setStatus(t.id, s.id);
                                }}
                                className={`flex-1 mono text-[9px] uppercase tracking-[0.14em] py-1 border transition-colors ${
                                  active
                                    ? STATUS_CLASS[s.id] + ' bg-[var(--bg)]'
                                    : 'border-[var(--border)] text-graphite hover:text-steel hover:border-[var(--border-strong)]'
                                }`}
                              >
                                {s.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {modal && (
        <TaskModal
          task={modal.id ? tasks.find((t) => t.id === modal.id) : null}
          onClose={() => setModal(null)}
          onSave={upsert}
          onDelete={modal.id ? () => remove(modal.id) : null}
        />
      )}
    </div>
  );
}

function TaskModal({ task, onClose, onSave, onDelete }) {
  const [form, setForm] = useState({
    title: task?.title || '',
    description: task?.description || '',
    category: task?.category || 'mechanical',
    priority: task?.priority || 'med',
    assignee: task?.assignee || '',
    due: task?.due || '',
    status: task?.status || 'todo',
  });

  function onSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSave({ ...form, title: form.title.trim(), assignee: form.assignee.trim() });
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm grid place-items-center p-4"
      onClick={onClose}
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={onSubmit}
        className="bg-[var(--bg-card)] border border-[var(--border-strong)] w-full max-w-lg"
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
          <span className="mono text-[11px] uppercase tracking-[0.18em] text-titanium">
            {task ? 'Edit task' : 'New task'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-graphite hover:text-titanium text-xl leading-none"
          >
            ×
          </button>
        </div>
        <div className="p-5 flex flex-col gap-4 max-h-[70vh] overflow-y-auto">
          <Field label="Title">
            <input
              autoFocus
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="What needs doing?"
              maxLength={120}
              className="w-full bg-[var(--bg)] border border-[var(--border-strong)] focus:border-[var(--accent)] outline-none text-titanium mono text-sm px-3 py-2.5 transition-colors"
            />
          </Field>
          <Field label="Description">
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Details, specs, links, acceptance criteria…"
              rows={3}
              maxLength={1000}
              className="w-full bg-[var(--bg)] border border-[var(--border-strong)] focus:border-[var(--accent)] outline-none text-titanium mono text-sm px-3 py-2.5 transition-colors resize-none"
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Category">
              <Select
                value={form.category}
                onChange={(v) => setForm({ ...form, category: v })}
                options={CATEGORIES.map((c) => ({ value: c.id, label: c.label }))}
              />
            </Field>
            <Field label="Priority">
              <Select
                value={form.priority}
                onChange={(v) => setForm({ ...form, priority: v })}
                options={PRIORITIES.map((p) => ({ value: p.id, label: p.label }))}
              />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Assignee">
              <input
                value={form.assignee}
                onChange={(e) => setForm({ ...form, assignee: e.target.value })}
                placeholder="Team member"
                maxLength={60}
                className="w-full bg-[var(--bg)] border border-[var(--border-strong)] focus:border-[var(--accent)] outline-none text-titanium mono text-sm px-3 py-2.5 transition-colors"
              />
            </Field>
            <Field label="Due date">
              <input
                type="date"
                value={form.due}
                onChange={(e) => setForm({ ...form, due: e.target.value })}
                className="w-full bg-[var(--bg)] border border-[var(--border-strong)] focus:border-[var(--accent)] outline-none text-titanium mono text-sm px-3 py-2.5 transition-colors"
              />
            </Field>
          </div>
          <Field label="Status">
            <Select
              value={form.status}
              onChange={(v) => setForm({ ...form, status: v })}
              options={STATUSES.map((s) => ({ value: s.id, label: s.label }))}
            />
          </Field>
        </div>
        <div className="border-t border-[var(--border)] px-5 py-3 flex items-center justify-between gap-3">
          {onDelete ? (
            <button
              type="button"
              onClick={onDelete}
              className="btn-secondary btn-danger"
            >
              Delete
            </button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="mono text-[10px] uppercase tracking-[0.18em] text-steel">
        {label}
      </span>
      {children}
    </label>
  );
}

function Select({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-[var(--bg)] border border-[var(--border-strong)] focus:border-[var(--accent)] outline-none text-titanium mono text-sm px-3 py-2.5 transition-colors appearance-none cursor-pointer"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
