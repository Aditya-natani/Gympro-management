.group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.req { color: var(--danger); }

.inputWrap {
  position: relative;
  display: flex;
  align-items: center;
}

.icon {
  position: absolute;
  left: 10px;
  color: var(--text-secondary);
  pointer-events: none;
  z-index: 1;
}

.input {
  width: 100%;
  padding: 10px 12px;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  /* 16px prevents iOS zoom-on-focus */
  font-size: 16px;
  color: var(--text-primary);
  transition: border-color 0.15s, box-shadow 0.15s;
  appearance: none;
  -webkit-appearance: none;
  /* Ensure full width on mobile */
  min-width: 0;
}

.input::placeholder { color: #9ca3af; }

.input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.12);
}

.input:disabled {
  background: var(--surface);
  color: var(--text-secondary);
  cursor: not-allowed;
}

.inputError { border-color: var(--danger) !important; }
.inputError:focus { box-shadow: 0 0 0 3px rgba(214, 69, 69, 0.12) !important; }

.withIcon { padding-left: 34px; }

.select {
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%235A5F66' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 32px;
}

.textarea {
  resize: vertical;
  min-height: 80px;
}

.error {
  font-size: 12px;
  color: var(--danger);
  font-weight: 500;
}

.hint {
  font-size: 12px;
  color: var(--text-secondary);
}
