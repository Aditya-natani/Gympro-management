import React, { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Users, CreditCard, AlertCircle, TrendingUp,
  UserPlus, Clock, CheckCircle, XCircle, Bell
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts'
import { format, parseISO, isThisMonth, subMonths } from 'date-fns'
import { useGymStore } from '../store/gymStore'
import StatCard from '../components/StatCard'
import Badge from '../components/Badge'
import Button from '../components/Button'
import styles from './Dashboard.module.css'

function formatRupee(val) {
  return `₹${Number(val).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`
}

export default function Dashboard() {
  const { members, notifications, gym } = useGymStore()
  const navigate = useNavigate()

  const stats = useMemo(() => {
    const active = members.filter(m => m.status === 'Active').length
    const inactive = members.filter(m => m.status === 'Inactive').length
    const totalRevenue = members.flatMap(m => m.payments).filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0)
    const monthRevenue = members.flatMap(m => m.payments).filter(p => {
      try { return p.status === 'Paid' && isThisMonth(parseISO(p.date)) } catch { return false }
    }).reduce((s, p) => s + p.amount, 0)
    const dueMembers = members.filter(m => {
      const lastPay = m.payments.filter(p => p.status === 'Paid').slice(-1)[0]
      if (!lastPay) return true
      const daysSince = Math.floor((Date.now() - new Date(lastPay.date)) / 86400000)
      return daysSince > 28
    }).filter(m => m.status === 'Active')
    return { active, inactive, totalRevenue, monthRevenue, dueMembers }
  }, [members])

  const revenueData = useMemo(() => {
    const months = []
    for (let i = 5; i >= 0; i--) {
      const d = subMonths(new Date(), i)
      const label = format(d, 'MMM')
      const revenue = members.flatMap(m => m.payments).filter(p => {
        try {
          const pd = parseISO(p.date)
          return p.status === 'Paid' &&
            pd.getMonth() === d.getMonth() &&
            pd.getFullYear() === d.getFullYear()
        } catch { return false }
      }).reduce((s, p) => s + p.amount, 0)
      months.push({ month: label, revenue: Math.round(revenue) })
    }
    return months
  }, [members])

  const membershipData = useMemo(() => {
    const types = {}
    members.forEach(m => {
      types[m.membershipType] = (types[m.membershipType] || 0) + 1
    })
    return Object.entries(types).map(([name, count]) => ({ name, count }))
  }, [members])

  const recentMembers = useMemo(() =>
    [...members].sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate)).slice(0, 5),
    [members]
  )

  const unreadNotifs = notifications.filter(n => !n.read).slice(0, 4)

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>
            Welcome back{gym.owner ? `, ${gym.owner}` : ''}. Here's what's happening at {gym.name}.
          </p>
        </div>
        <Button icon={UserPlus} onClick={() => navigate('/members/add')}>
          Add Member
        </Button>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        <StatCard
          icon={Users}
          label="Total Members"
          value={members.length}
          sub={`${stats.active} active`}
          color="accent"
          trend={8}
        />
        <StatCard
          icon={TrendingUp}
          label="Monthly Revenue"
          value={formatRupee(stats.monthRevenue)}
          sub="This month"
          color="accent"
          trend={12}
        />
        <StatCard
          icon={AlertCircle}
          label="Fees Due"
          value={stats.dueMembers.length}
          sub="Members pending payment"
          color="warning"
        />
        <StatCard
          icon={CreditCard}
          label="Total Revenue"
          value={formatRupee(stats.totalRevenue)}
          sub="All time"
          color="neutral"
        />
      </div>

      {/* Charts */}
      <div className={styles.chartsRow}>
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Revenue Trend</h3>
          <p className={styles.chartSub}>Last 6 months</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6E8EC" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#5A5F66' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#5A5F66' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}`} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #E6E8EC', fontSize: 13 }}
                formatter={(v) => [`₹${Number(v).toLocaleString('en-IN')}`, 'Revenue']}
              />
              <Area type="monotone" dataKey="revenue" stroke="#22C55E" strokeWidth={2} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Membership Types</h3>
          <p className={styles.chartSub}>Distribution</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={membershipData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6E8EC" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#5A5F66' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#5A5F66' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E6E8EC', fontSize: 13 }} />
              <Bar dataKey="count" fill="#22C55E" radius={[4, 4, 0, 0]} name="Members" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom row */}
      <div className={styles.bottomRow}>
        {/* Recent Members */}
        <div className={styles.tableCard}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Recent Members</h3>
            <Button variant="ghost" size="sm" onClick={() => navigate('/members')}>View all</Button>
          </div>
          {recentMembers.length === 0 ? (
            <div className={styles.emptyState}>
              <Users size={32} color="var(--border)" />
              <p>No members yet</p>
              <Button size="sm" icon={UserPlus} onClick={() => navigate('/members/add')}>Add first member</Button>
            </div>
          ) : (
            <div className={styles.memberList}>
              {recentMembers.map(m => (
                <div
                  key={m.id}
                  className={styles.memberRow}
                  onClick={() => navigate(`/members/${m.id}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && navigate(`/members/${m.id}`)}
                >
                  <div className={styles.memberAvatar}>
                    {m.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                  </div>
                  <div className={styles.memberInfo}>
                    <span className={styles.memberName}>{m.name}</span>
                    <span className={styles.memberId}>{m.id} · {m.membershipType}</span>
                  </div>
                  <Badge variant={m.status === 'Active' ? 'accent' : 'neutral'}>
                    {m.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className={styles.tableCard}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Recent Alerts</h3>
            <Button variant="ghost" size="sm" onClick={() => navigate('/notifications')}>View all</Button>
          </div>
          {unreadNotifs.length === 0 ? (
            <div className={styles.emptyState}>
              <Bell size={32} color="var(--border)" />
              <p>No new notifications</p>
            </div>
          ) : (
            <div className={styles.notifList}>
              {unreadNotifs.map(n => (
                <div key={n.id} className={styles.notifRow}>
                  <div className={`${styles.notifIcon} ${styles[n.type]}`}>
                    {n.type === 'fee_paid' && <CheckCircle size={16} />}
                    {n.type === 'fee_due' && <Clock size={16} />}
                    {n.type === 'fee_overdue' && <AlertCircle size={16} />}
                    {n.type === 'new_member' && <UserPlus size={16} />}
                    {n.type === 'member_removed' && <XCircle size={16} />}
                  </div>
                  <div className={styles.notifContent}>
                    <p className={styles.notifMsg}>{n.message}</p>
                    <span className={styles.notifTime}>
                      {format(new Date(n.date), 'MMM d, h:mm a')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Fee due members */}
      {stats.dueMembers.length > 0 && (
        <div className={styles.dueBanner}>
          <AlertCircle size={18} color="var(--warning)" />
          <span>
            <strong>{stats.dueMembers.length} member{stats.dueMembers.length > 1 ? 's have' : ' has'} fees due:</strong>{' '}
            {stats.dueMembers.map(m => m.name).join(', ')}
          </span>
          <Button size="sm" variant="secondary" onClick={() => navigate('/payments')}>
            Manage Payments
          </Button>
        </div>
      )}
    </div>
  )
}
