import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Bell, CheckCircle, Clock, AlertCircle, UserPlus,
  XCircle, Trash2, CheckCheck, ExternalLink
} from 'lucide-react'
import { format } from 'date-fns'
import { useGymStore } from '../store/gymStore'
import Button from '../components/Button'
import styles from './Notifications.module.css'

const ICONS = {
  fee_paid: { Icon: CheckCircle, color: 'paid' },
  fee_due: { Icon: Clock, color: 'due' },
  fee_overdue: { Icon: AlertCircle, color: 'overdue' },
  new_member: { Icon: UserPlus, color: 'new' },
  member_removed: { Icon: XCircle, color: 'removed' },
}

export default function Notifications() {
  const { notifications, markNotificationRead, markAllRead, clearNotification } = useGymStore()
  const navigate = useNavigate()
  const unread = notifications.filter(n => !n.read).length

  const handleClick = (n) => {
    markNotificationRead(n.id)
    if (n.memberId && (n.type !== 'member_removed')) {
      navigate(`/members/${n.memberId}`)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Notifications</h1>
          <p className={styles.subtitle}>
            {unread > 0 ? `${unread} unread notification${unread > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        {unread > 0 && (
          <Button variant="secondary" icon={CheckCheck} onClick={markAllRead}>
            Mark all read
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <Bell size={40} color="var(--border)" />
          </div>
          <h3 className={styles.emptyTitle}>No notifications yet</h3>
          <p className={styles.emptySub}>
            {"You'll be notified about fee payments, due dates, and member activity here."}
          </p>
        </div>
      ) : (
        <div className={styles.list}>
          {notifications.map(n => {
            const { Icon, color } = ICONS[n.type] || { Icon: Bell, color: 'new' }
            return (
              <div
                key={n.id}
                className={`${styles.item} ${!n.read ? styles.unread : ''}`}
                onClick={() => handleClick(n)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && handleClick(n)}
                aria-label={n.message}
              >
                <div className={`${styles.icon} ${styles[color]}`}>
                  <Icon size={18} />
                </div>
                <div className={styles.content}>
                  <p className={styles.message}>{n.message}</p>
                  <span className={styles.time}>
                    {format(new Date(n.date), 'MMM d, yyyy · h:mm a')}
                  </span>
                </div>
                <div className={styles.actions}>
                  {!n.read && <div className={styles.unreadDot} aria-label="Unread" />}
                  {n.memberId && n.type !== 'member_removed' && (
                    <button
                      className={styles.actionBtn}
                      onClick={e => { e.stopPropagation(); markNotificationRead(n.id); navigate(`/members/${n.memberId}`) }}
                      aria-label="View member"
                      title="View member"
                    >
                      <ExternalLink size={14} />
                    </button>
                  )}
                  <button
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    onClick={e => { e.stopPropagation(); clearNotification(n.id) }}
                    aria-label="Delete notification"
                    title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
