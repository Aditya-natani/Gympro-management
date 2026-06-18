.card {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 16px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  transition: box-shadow 0.2s, transform 0.2s;
  min-width: 0;
}

.card:hover {
  box-shadow: var(--shadow-medium);
  transform: translateY(-1px);
}

.iconWrap {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.accent  { background: var(--accent-light);  color: var(--accent-dark); }
.danger  { background: var(--danger-light);  color: var(--danger); }
.warning { background: var(--warning-light); color: var(--warning); }
.neutral { background: var(--surface);       color: var(--text-secondary); }

.body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.label {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.value {
  font-family: var(--font-display);
  font-size: clamp(20px, 4vw, 28px);
  font-weight: 800;
  color: var(--text-primary);
  line-height: 1.1;
  word-break: break-all;
}

.sub {
  font-size: 11px;
  color: var(--text-secondary);
}

.trend {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 20px;
  flex-shrink: 0;
  white-space: nowrap;
}

.trendUp   { background: var(--accent-light); color: var(--accent-dark); }
.trendDown { background: var(--danger-light);  color: var(--danger); }

/* Compact on small screens */
@media (max-width: 400px) {
  .card { padding: 12px 10px; gap: 8px; }
  .iconWrap { width: 34px; height: 34px; }
}
