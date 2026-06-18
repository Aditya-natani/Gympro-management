.page {
  display: flex;
  flex-direction: column;
  gap: 18px;
  animation: fadeIn 0.3s ease;
  min-width: 0;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.pageHeader {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.title {
  font-size: clamp(22px, 5vw, 32px);
  font-weight: 800;
  color: var(--text-primary);
  line-height: 1.1;
}

.subtitle { font-size: 14px; color: var(--text-secondary); margin-top: 4px; }

/* Stats */
.statsGrid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

/* Due section */
.dueSection {
  background: var(--warning-light);
  border: 1px solid #fde68a;
  border-radius: var(--radius-lg);
  padding: 14px 16px;
}

.dueSectionHeader {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.dueSectionTitle {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
}

.dueGrid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.dueMemberCard {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 8px 12px;
  flex: 1;
  min-width: 160px;
  max-width: 260px;
}

.dueAvatar {
  width: 30px;
  height: 30px;
  background: var(--accent-light);
  color: var(--accent-dark);
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  flex-shrink: 0;
}

.dueInfo { flex: 1; display: flex; flex-direction: column; min-width: 0; }

.dueName {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dueId { font-size: 11px; color: var(--text-secondary); }

/* Toolbar */
.toolbar {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.searchWrap {
  position: relative;
  flex: 1;
  min-width: 200px;
}

.searchIcon {
  position: absolute;
  left: 11px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-secondary);
  pointer-events: none;
}

.searchInput {
  width: 100%;
  padding: 9px 12px 9px 34px;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  font-size: 16px;
  color: var(--text-primary);
  font-family: var(--font-body);
  transition: border-color 0.15s, box-shadow 0.15s;
}

.searchInput:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.12);
}

.filterSelect {
  padding: 9px 28px 9px 10px;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  font-size: 14px;
  font-family: var(--font-body);
  color: var(--text-primary);
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%235A5F66' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
  min-height: 40px;
}

.filterSelect:focus { border-color: var(--accent); }

/* Table */
.tableWrap {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.table {
  width: 100%;
  border-collapse: collapse;
  min-width: 560px;
}

.table thead tr {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.table th {
  padding: 11px 14px;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  text-align: left;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
}

.table td {
  padding: 13px 14px;
  font-size: 14px;
  color: var(--text-primary);
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
}

.tableRow:last-child td { border-bottom: none; }
.tableRow:hover { background: var(--surface); }

.memberCell { display: flex; align-items: center; gap: 10px; }

.avatar {
  width: 32px;
  height: 32px;
  background: var(--accent-light);
  color: var(--accent-dark);
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  flex-shrink: 0;
}

.memberName { font-weight: 600; font-size: 13px; }
.memberId   { font-size: 11px; color: var(--text-secondary); }
.periodCell { color: var(--text-secondary); font-size: 13px; }
.amtCell    { font-weight: 700; }
.dateCell   { color: var(--text-secondary); font-size: 13px; white-space: nowrap; }

/* Mobile payment cards */
.mobilePayCards {
  display: none;
  flex-direction: column;
  gap: 8px;
}

.mobilePayCard {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 14px;
}

.mobilePayTop {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.mobilePayMember { display: flex; align-items: center; gap: 8px; }
.mobilePayAmt { font-size: 16px; font-weight: 800; color: var(--text-primary); }

.mobilePayMeta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--text-secondary);
}

.emptyRow {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 56px 20px;
  color: var(--text-secondary);
  text-align: center;
}

.emptyTitle { font-size: 16px; font-weight: 600; color: var(--text-primary); }
.emptySub   { font-size: 14px; }

.tableFooter {
  font-size: 13px;
  color: var(--text-secondary);
  text-align: right;
}

/* Payment modal */
.payModalBody { display: flex; flex-direction: column; gap: 14px; }

.memberSelectGroup { display: flex; flex-direction: column; gap: 6px; }

.selectLabel { font-size: 13px; font-weight: 600; color: var(--text-primary); }

.memberSelect {
  width: 100%;
  padding: 9px 12px;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  font-size: 16px;
  font-family: var(--font-body);
  color: var(--text-primary);
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%235A5F66' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
}

.memberSelect:focus { border-color: var(--accent); }

.errText { font-size: 12px; color: var(--danger); font-weight: 500; }

.payFormGrid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.payActions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  flex-wrap: wrap;
}

/* ── RESPONSIVE ─────────────────────────────── */
@media (max-width: 1100px) {
  .statsGrid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .statsGrid { grid-template-columns: 1fr 1fr; }
  .payFormGrid { grid-template-columns: 1fr; }
  .toolbar { flex-direction: column; align-items: stretch; }
  .searchWrap { min-width: unset; }
  .dueMemberCard { max-width: 100%; }
}

@media (max-width: 520px) {
  .tableWrap { display: none; }
  .mobilePayCards { display: flex; }
}
