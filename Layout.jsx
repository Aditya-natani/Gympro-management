.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  font-weight: 600;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s;
  border: 1px solid transparent;
  white-space: nowrap;
  font-family: var(--font-body);
  /* Minimum touch target */
  min-height: 40px;
  -webkit-tap-highlight-color: transparent;
}

.btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Sizes */
.sm { font-size: 13px; padding: 6px 12px; min-height: 34px; }
.md { font-size: 14px; padding: 9px 18px; }
.lg { font-size: 15px; padding: 12px 24px; min-height: 48px; }

/* Variants */
.primary {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}
.primary:hover:not(:disabled) {
  background: var(--accent-dark);
  border-color: var(--accent-dark);
}

.secondary {
  background: var(--bg);
  color: var(--text-primary);
  border-color: var(--border);
}
.secondary:hover:not(:disabled) {
  background: var(--surface);
  border-color: #c1c5cc;
}

.danger {
  background: var(--danger);
  color: #fff;
  border-color: var(--danger);
}
.danger:hover:not(:disabled) {
  background: #b83a3a;
  border-color: #b83a3a;
}

.ghost {
  background: transparent;
  color: var(--text-secondary);
  border-color: transparent;
}
.ghost:hover:not(:disabled) {
  background: var(--surface);
  color: var(--text-primary);
}

/* Spinner */
.spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  flex-shrink: 0;
}

.secondary .spinner, .ghost .spinner {
  border-color: rgba(0,0,0,0.15);
  border-top-color: var(--text-primary);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
