.shell {
  display: flex;
  min-height: 100vh;
  background: var(--surface);
}

.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 40;
  backdrop-filter: blur(2px);
}

/* ── SIDEBAR ─────────────────────────────────── */
.sidebar {
  width: 260px;
  min-height: 100vh;
  background: var(--bg);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 50;
  transition: transform 0.28s cubic-bezier(0.4,0,0.2,1);
  overflow-y: auto;
  overflow-x: hidden;
}

.sidebarHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 16px 16px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brandIcon {
  width: 36px;
  height: 36px;
  background: var(--accent);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brandText {
  display: flex;
  flex-direction: column;
}

.brandName {
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 800;
  color: var(--text-primary);
  line-height: 1;
}

.brandSub {
  font-size: 11px;
  color: var(--text-secondary);
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.closeSidebar {
  display: none;
  background: none;
  border: none;
  color: var(--text-secondary);
  padding: 6px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: color 0.15s, background 0.15s;
  -webkit-tap-highlight-color: transparent;
}

.closeSidebar:hover { color: var(--text-primary); background: var(--surface); }

.gymCard {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 12px 12px 4px;
  padding: 12px;
  background: var(--surface);
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  flex-shrink: 0;
}

.gymAvatar {
  width: 36px;
  height: 36px;
  background: var(--accent-light);
  color: var(--accent-dark);
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 16px;
  flex-shrink: 0;
}

.gymInfo {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.gymName {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gymOwner {
  font-size: 12px;
  color: var(--text-secondary);
}

.nav {
  flex: 1;
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.navItem {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 12px;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  transition: background 0.15s, color 0.15s;
  position: relative;
  -webkit-tap-highlight-color: transparent;
  min-height: 44px;
}

.navItem:hover { background: var(--surface); color: var(--text-primary); }

.navItemActive {
  background: var(--accent-light);
  color: var(--accent-dark);
}

.navItemActive svg { color: var(--accent); }

.navChevron {
  margin-left: auto;
  opacity: 0;
  transition: opacity 0.15s;
}

.navItem:hover .navChevron,
.navItemActive .navChevron { opacity: 1; }

.badge {
  margin-left: auto;
  background: var(--accent);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  min-width: 20px;
  height: 20px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 5px;
}

.sidebarFooter {
  padding: 12px;
  border-top: 1px solid var(--border);
  flex-shrink: 0;
}

.logoutBtn {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  background: none;
  border: none;
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
  min-height: 44px;
  -webkit-tap-highlight-color: transparent;
}

.logoutBtn:hover { background: var(--surface); color: var(--text-primary); }

/* ── MAIN ─────────────────────────────────────── */
.main {
  flex: 1;
  margin-left: 260px;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-width: 0;
}

.topbar {
  height: 60px;
  background: var(--bg);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  padding: 0 20px;
  gap: 12px;
  position: sticky;
  top: 0;
  z-index: 30;
}

.menuBtn {
  display: none;
  background: none;
  border: none;
  color: var(--text-secondary);
  padding: 8px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: color 0.15s, background 0.15s;
  min-width: 40px;
  min-height: 40px;
  align-items: center;
  justify-content: center;
  -webkit-tap-highlight-color: transparent;
  flex-shrink: 0;
}

.menuBtn:hover { color: var(--text-primary); background: var(--surface); }

.topbarLeft { flex: 1; min-width: 0; }

.topbarBrand {
  display: none;
  align-items: center;
  gap: 8px;
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 800;
  color: var(--text-primary);
}

.topbarRight {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.notifBtn {
  position: relative;
  background: none;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.15s;
  -webkit-tap-highlight-color: transparent;
  flex-shrink: 0;
}

.notifBtn:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-light);
}

.notifDot {
  position: absolute;
  top: -4px;
  right: -4px;
  background: var(--danger);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  min-width: 18px;
  height: 18px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  border: 2px solid var(--bg);
}

.avatarBtn {
  width: 40px;
  height: 40px;
  background: var(--accent);
  color: #fff;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s;
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
}

.avatarBtn:hover { background: var(--accent-dark); }

.content {
  flex: 1;
  padding: 28px 28px;
  min-width: 0;
}

/* ── RESPONSIVE ───────────────────────────────── */
@media (max-width: 1023px) {
  .sidebar {
    transform: translateX(-100%);
    box-shadow: none;
  }

  .sidebarOpen {
    transform: translateX(0);
    box-shadow: 4px 0 24px rgba(0,0,0,0.15);
  }

  .closeSidebar { display: flex; }

  .main { margin-left: 0; }

  .menuBtn { display: flex; }

  .topbarBrand { display: flex; }

  .content { padding: 20px 16px; }
}

@media (max-width: 640px) {
  .topbar { padding: 0 12px; gap: 8px; }
  .content { padding: 16px 12px 24px; }
  .topbarBrand { font-size: 16px; }
}

@media (max-width: 380px) {
  .content { padding: 12px 10px 24px; }
}
