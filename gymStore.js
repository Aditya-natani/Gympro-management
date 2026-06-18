import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { CreditCard, Search, CheckCircle, AlertCircle, TrendingUp, Plus } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { useGymStore } from '../store/gymStore'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Modal from '../components/Modal'
import Input, { Select } from '../components/Input'
import StatCard from '../components/StatCard'
import styles from './Payments.module.css'
import toast from 'react-hot-toast'

function formatRupee(val) {
  return `₹${Number(val).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`
}

export default function Payments() {
  const { members, recordPayment } = useGymStore()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [quickPayModal, setQuickPayModal] = useState(false)
  const [selectedMemberId, setSelectedMemberId] = useState('')
  const [payForm, setPayForm] = useState({ amount: '', date: new Date().toISOString().split('T')[0], month: '', method: 'Cash' })
  const [payErrors, setPayErrors] = useState({})
  const [paying, setPaying] = useState(false)

  const allPayments = useMemo(() => {
    return members.flatMap(m =>
      m.payments.map(p => ({ ...p, memberName: m.name, memberId: m.id, memberFee: m.fee }))
    ).sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [members])

  const dueMembers = useMemo(() => {
    return members.filter(m => {
      const lastPay = m.payments.filter(p => p.status === 'Paid').slice(-1)[0]
      if (!lastPay) return m.status === 'Active'
      const daysSince = Math.floor((Date.now() - new Date(lastPay.date)) / 86400000)
      return daysSince > 28 && m.status === 'Active'
    })
  }, [members])

  const filtered = useMemo(() => {
    let list = [...allPayments]
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(p =>
        p.memberName.toLowerCase().includes(q) ||
        p.memberId.toLowerCase().includes(q) ||
        p.month.toLowerCase().includes(q)
      )
    }
    if (statusFilter !== 'All') list = list.filter(p => p.status === statusFilter)
    return list
  }, [allPayments, search, statusFilter])

  const totalRevenue = allPayments.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0)
  const thisMonthRevenue = allPayments.filter(p => {
    try {
      const d = parseISO(p.date)
      const now = new Date()
      return p.status === 'Paid' && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
    } catch { return false }
  }).reduce((s, p) => s + p.amount, 0)

  const handleQuickPay = async () => {
    const errs = {}
    if (!selectedMemberId) errs.member = 'Select a member'
    if (!payForm.amount || Number(payForm.amount) <= 0) errs.amount = 'Enter a valid amount'
    if (!payForm.month.trim()) errs.month = 'Enter the payment period'
    if (Object.keys(errs).length) { setPayErrors(errs); return }
    setPaying(true)
    await new Promise(r => setTimeout(r, 500))
    recordPayment(selectedMemberId, { ...payForm, amount: Number(payForm.amount) })
    const m = members.find(m => m.id === selectedMemberId)
    toast.success(`Payment recorded for ${m?.name}`)
    setQuickPayModal(false)
    setSelectedMemberId('')
    setPayForm({ amount: '', date: new Date().toISOString().split('T')[0], month: '', method: 'Cash' })
    setPayErrors({})
    setPaying(false)
  }

  const selectMember = (id) => {
    setSelectedMemberId(id)
    const m = members.find(m => m.id === id)
    if (m) setPayForm(f => ({ ...f, amount: m.fee }))
    setPayErrors(e => ({ ...e, member: '' }))
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Payments</h1>
          <p className={styles.subtitle}>Track all fee collections and due payments</p>
        </div>
        <Button icon={Plus} onClick={() => setQuickPayModal(true)}>
          Record Payment
        </Button>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        <StatCard icon={TrendingUp} label="Total Revenue" value={formatRupee(totalRevenue)} sub="All time" color="accent" />
        <StatCard icon={CreditCard} label="This Month" value={formatRupee(thisMonthRevenue)} sub="Current month" color="accent" />
        <StatCard icon={AlertCircle} label="Fees Due" value={dueMembers.length} sub="Active members" color="warning" />
        <StatCard icon={CheckCircle} label="Transactions" value={allPayments.filter(p => p.status === 'Paid').length} sub="Total paid" color="neutral" />
      </div>

      {/* Due Members Alert */}
      {dueMembers.length > 0 && (
        <div className={styles.dueSection}>
          <div className={styles.dueSectionHeader}>
            <AlertCircle size={16} color="var(--warning)" />
            <h3 className={styles.dueSectionTitle}>Members with Overdue Fees</h3>
          </div>
          <div className={styles.dueGrid}>
            {dueMembers.map(m => (
              <div key={m.id} className={styles.dueMemberCard}>
                <div className={styles.dueAvatar}>
                  {m.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </div>
                <div className={styles.dueInfo}>
                  <span className={styles.dueName}>{m.name}</span>
                  <span className={styles.dueId}>{m.id} · ₹{m.fee}/mo</span>
                </div>
                <Button
                  size="sm"
                  icon={Plus}
                  onClick={() => {
                    setSelectedMemberId(m.id)
                    setPayForm(f => ({ ...f, amount: m.fee }))
                    setQuickPayModal(true)
                  }}
                >
                  Pay
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Search size={16} className={styles.searchIcon} />
          <input
            type="search"
            placeholder="Search by member or period..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className={styles.searchInput}
            aria-label="Search payments"
          />
        </div>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className={styles.filterSelect}
          aria-label="Filter by status"
        >
          <option value="All">All Status</option>
          <option value="Paid">Paid</option>
          <option value="Due">Due</option>
        </select>
      </div>

      {/* Desktop Table */}
      <div className={styles.tableWrap}>
        <table className={styles.table} aria-label="Payment history">
          <thead>
            <tr>
              <th>Member</th>
              <th>Period</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Method</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7}>
                  <div className={styles.emptyRow}>
                    <CreditCard size={36} color="var(--border)" />
                    <p className={styles.emptyTitle}>No payments found</p>
                    <p className={styles.emptySub}>
                      {search || statusFilter !== 'All' ? 'Try adjusting your filters' : 'Record your first payment'}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map(p => (
                <tr key={p.id} className={styles.tableRow}>
                  <td>
                    <div className={styles.memberCell}>
                      <div className={styles.avatar}>
                        {p.memberName.split(' ').map(w => w[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div className={styles.memberName}>{p.memberName}</div>
                        <div className={styles.memberId}>{p.memberId}</div>
                      </div>
                    </div>
                  </td>
                  <td className={styles.periodCell}>{p.month}</td>
                  <td className={styles.amtCell}>{formatRupee(p.amount)}</td>
                  <td className={styles.dateCell}>
                    {p.date ? format(parseISO(p.date), 'MMM d, yyyy') : '—'}
                  </td>
                  <td>{p.method || '—'}</td>
                  <td>
                    <Badge variant={p.status === 'Paid' ? 'accent' : 'warning'}>
                      {p.status}
                    </Badge>
                  </td>
                  <td>
                    <Button size="sm" variant="ghost" onClick={() => navigate(`/members/${p.memberId}`)}>
                      View
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Payment Cards */}
      <div className={styles.mobilePayCards}>
        {filtered.length === 0 ? (
          <div className={styles.emptyRow}>
            <CreditCard size={36} color="var(--border)" />
            <p className={styles.emptyTitle}>No payments found</p>
            <p className={styles.emptySub}>
              {search || statusFilter !== 'All' ? 'Try adjusting your filters' : 'Record your first payment'}
            </p>
          </div>
        ) : (
          filtered.map(p => (
            <div key={p.id} className={styles.mobilePayCard}>
              <div className={styles.mobilePayTop}>
                <div className={styles.mobilePayMember}>
                  <div className={styles.avatar}>
                    {p.memberName.split(' ').map(w => w[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <div className={styles.memberName}>{p.memberName}</div>
                    <div className={styles.memberId}>{p.memberId}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                  <span className={styles.mobilePayAmt}>{formatRupee(p.amount)}</span>
                  <Badge variant={p.status === 'Paid' ? 'accent' : 'warning'}>{p.status}</Badge>
                </div>
              </div>
              <div className={styles.mobilePayMeta}>
                <span>📅 {p.date ? format(parseISO(p.date), 'MMM d, yyyy') : '—'}</span>
                <span>📆 {p.month}</span>
                <span>💳 {p.method || '—'}</span>
              </div>
            </div>
          ))
        )}
      </div>

      <div className={styles.tableFooter}>
        Showing {filtered.length} of {allPayments.length} transactions
      </div>

      {/* Quick Pay Modal */}
      <Modal open={quickPayModal} onClose={() => setQuickPayModal(false)} title="Record Payment" size="sm">
        <div className={styles.payModalBody}>
          <div className={styles.memberSelectGroup}>
            <label className={styles.selectLabel}>Select Member <span style={{ color: 'var(--danger)' }}>*</span></label>
            <select
              className={styles.memberSelect}
              value={selectedMemberId}
              onChange={e => selectMember(e.target.value)}
              aria-label="Select member"
            >
              <option value="">Choose a member...</option>
              {members.filter(m => m.status === 'Active').map(m => (
                <option key={m.id} value={m.id}>{m.name} ({m.id})</option>
              ))}
            </select>
            {payErrors.member && <span className={styles.errText}>{payErrors.member}</span>}
          </div>
          <div className={styles.payFormGrid}>
            <Input
              label="Amount (₹)"
              type="number"
              value={payForm.amount}
              onChange={e => { setPayForm(f => ({...f, amount: e.target.value})); setPayErrors(e => ({...e, amount: ''})) }}
              error={payErrors.amount}
              min="0"
              step="1"
              required
            />
            <Input
              label="Payment Date"
              type="date"
              value={payForm.date}
              onChange={e => setPayForm(f => ({...f, date: e.target.value}))}
              required
            />
            <Input
              label="Period (e.g. June 2025)"
              placeholder="e.g. June 2025"
              value={payForm.month}
              onChange={e => { setPayForm(f => ({...f, month: e.target.value})); setPayErrors(e => ({...e, month: ''})) }}
              error={payErrors.month}
              required
            />
            <Select
              label="Payment Method"
              value={payForm.method}
              onChange={e => setPayForm(f => ({...f, method: e.target.value}))}
            >
              <option value="Cash">Cash</option>
              <option value="Card">Card</option>
              <option value="UPI">UPI</option>
              <option value="Online">Online Transfer</option>
              <option value="Cheque">Cheque</option>
            </Select>
          </div>
          <div className={styles.payActions}>
            <Button variant="secondary" onClick={() => setQuickPayModal(false)}>Cancel</Button>
            <Button icon={CheckCircle} loading={paying} onClick={handleQuickPay}>
              {paying ? 'Recording...' : 'Record Payment'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
