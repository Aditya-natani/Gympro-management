import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Edit2, Trash2, Phone, Mail, MapPin,
  Calendar, CreditCard, Heart, AlertCircle, CheckCircle,
  Clock, Plus, Save, X, User, Activity
} from 'lucide-react'
import toast from 'react-hot-toast'
import { format, parseISO } from 'date-fns'
import { useGymStore } from '../store/gymStore'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Modal from '../components/Modal'
import Input, { Select, Textarea } from '../components/Input'
import styles from './MemberDetail.module.css'

function formatRupee(val) {
  return `₹${Number(val).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`
}

export default function MemberDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { members, removeMember, updateMember, recordPayment, gym } = useGymStore()
  const member = members.find(m => m.id === id)

  const [editMode, setEditMode] = useState(false)
  const [editForm, setEditForm] = useState(null)
  const [deleteModal, setDeleteModal] = useState(false)
  const [payModal, setPayModal] = useState(false)
  const [payForm, setPayForm] = useState({ amount: '', date: new Date().toISOString().split('T')[0], month: '', method: 'Cash' })
  const [payErrors, setPayErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [paying, setPaying] = useState(false)
  const [feeModal, setFeeModal] = useState(false)
  const [newFee, setNewFee] = useState('')
  const [newFeeDay, setNewFeeDay] = useState('')

  if (!member) {
    return (
      <div className={styles.notFound}>
        <User size={48} color="var(--border)" />
        <h2>Member not found</h2>
        <p>This member may have been removed.</p>
        <Button onClick={() => navigate('/members')}>Back to Members</Button>
      </div>
    )
  }

  const startEdit = () => {
    setEditForm({ ...member })
    setEditMode(true)
  }

  const cancelEdit = () => {
    setEditMode(false)
    setEditForm(null)
  }

  const saveEdit = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 500))
    updateMember(id, editForm)
    toast.success('Member updated successfully')
    setEditMode(false)
    setEditForm(null)
    setSaving(false)
  }

  const handleDelete = () => {
    removeMember(id)
    toast.success(`${member.name} has been removed`)
    navigate('/members')
  }

  const handlePay = async () => {
    const errs = {}
    if (!payForm.amount || Number(payForm.amount) <= 0) errs.amount = 'Enter a valid amount'
    if (!payForm.month.trim()) errs.month = 'Enter the payment period'
    if (!payForm.date) errs.date = 'Select a date'
    if (Object.keys(errs).length) { setPayErrors(errs); return }
    setPaying(true)
    await new Promise(r => setTimeout(r, 500))
    recordPayment(id, { ...payForm, amount: Number(payForm.amount) })
    toast.success(`Payment of ₹${payForm.amount} recorded for ${member.name}`)
    setPayModal(false)
    setPayForm({ amount: member.fee, date: new Date().toISOString().split('T')[0], month: '', method: 'Cash' })
    setPayErrors({})
    setPaying(false)
  }

  const handleFeeUpdate = () => {
    if (!newFee || Number(newFee) <= 0) { toast.error('Enter a valid fee'); return }
    updateMember(id, {
      fee: Number(newFee),
      feeDay: newFeeDay ? Number(newFeeDay) : member.feeDay
    })
    toast.success('Fee updated successfully')
    setFeeModal(false)
  }

  const openFeeModal = () => {
    setNewFee(member.fee)
    setNewFeeDay(member.feeDay)
    setFeeModal(true)
  }

  const setEdit = (field) => (e) => setEditForm(f => ({ ...f, [field]: e.target.value }))

  const totalPaid = member.payments.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0)
  const lastPayment = member.payments.filter(p => p.status === 'Paid').slice(-1)[0]
  const daysSincePayment = lastPayment
    ? Math.floor((Date.now() - new Date(lastPayment.date)) / 86400000)
    : null

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <button className={styles.backBtn} onClick={() => navigate('/members')}>
          <ArrowLeft size={16} />
          Back to Members
        </button>
        <div className={styles.headerActions}>
          {!editMode ? (
            <>
              <Button variant="secondary" icon={Edit2} onClick={startEdit}>Edit</Button>
              <Button variant="secondary" icon={CreditCard} onClick={() => { setPayForm(f => ({...f, amount: member.fee})); setPayModal(true) }}>Record Payment</Button>
              <Button variant="secondary" icon={Activity} onClick={openFeeModal}>Set Fee</Button>
              <Button variant="danger" icon={Trash2} onClick={() => setDeleteModal(true)}>Remove</Button>
            </>
          ) : (
            <>
              <Button variant="secondary" icon={X} onClick={cancelEdit}>Cancel</Button>
              <Button icon={Save} loading={saving} onClick={saveEdit}>Save Changes</Button>
            </>
          )}
        </div>
      </div>

      {/* Profile Header */}
      <div className={styles.profileCard}>
        <div className={styles.profileAvatar}>
          {member.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
        </div>
        <div className={styles.profileInfo}>
          {editMode ? (
            <input
              className={styles.editName}
              value={editForm.name}
              onChange={setEdit('name')}
              aria-label="Member name"
            />
          ) : (
            <h1 className={styles.profileName}>{member.name}</h1>
          )}
          <div className={styles.profileMeta}>
            <span className={styles.memberId}>{member.id}</span>
            <Badge variant={member.status === 'Active' ? 'accent' : 'neutral'} size="md">
              {editMode ? (
                <select
                  value={editForm.status}
                  onChange={setEdit('status')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              ) : member.status}
            </Badge>
            <Badge variant="neutral">{member.membershipType}</Badge>
          </div>
        </div>
        <div className={styles.profileStats}>
          <div className={styles.pStat}>
            <span className={styles.pStatVal}>{formatRupee(totalPaid)}</span>
            <span className={styles.pStatLabel}>Total Paid</span>
          </div>
          <div className={styles.pStat}>
            <span className={styles.pStatVal}>{member.payments.length}</span>
            <span className={styles.pStatLabel}>Payments</span>
          </div>
          <div className={styles.pStat}>
            <span className={styles.pStatVal}>{formatRupee(member.fee)}</span>
            <span className={styles.pStatLabel}>Monthly Fee</span>
          </div>
        </div>
      </div>

      <div className={styles.contentGrid}>
        {/* Details */}
        <div className={styles.detailsCol}>
          <div className={styles.infoCard}>
            <h3 className={styles.cardTitle}>
              <User size={16} /> Personal Details
            </h3>
            <div className={styles.infoGrid}>
              <InfoRow label="Age" value={editMode
                ? <input className={styles.inlineInput} type="number" value={editForm.age} onChange={setEdit('age')} />
                : `${member.age} years`}
              />
              <InfoRow label="Gender" value={editMode
                ? <select className={styles.inlineInput} value={editForm.gender} onChange={setEdit('gender')}>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                : member.gender}
              />
              <InfoRow label="Blood Group" value={editMode
                ? <select className={styles.inlineInput} value={editForm.bloodGroup} onChange={setEdit('bloodGroup')}>
                    {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(bg => <option key={bg}>{bg}</option>)}
                  </select>
                : (member.bloodGroup || '—')}
              />
              <InfoRow label="Join Date" value={member.joinDate
                ? format(parseISO(member.joinDate), 'MMMM d, yyyy')
                : '—'}
              />
            </div>
          </div>

          <div className={styles.infoCard}>
            <h3 className={styles.cardTitle}>
              <Phone size={16} /> Contact
            </h3>
            <div className={styles.infoGrid}>
              <InfoRow label="Email" value={editMode
                ? <input className={styles.inlineInput} type="email" value={editForm.email} onChange={setEdit('email')} />
                : member.email}
              />
              <InfoRow label="Phone" value={editMode
                ? <input className={styles.inlineInput} type="tel" value={editForm.phone} onChange={setEdit('phone')} />
                : member.phone}
              />
              <InfoRow label="Address" value={editMode
                ? <input className={styles.inlineInput} value={editForm.address} onChange={setEdit('address')} />
                : (member.address || '—')}
              />
            </div>
          </div>

          <div className={styles.infoCard}>
            <h3 className={styles.cardTitle}>
              <AlertCircle size={16} /> Emergency Contact
            </h3>
            <div className={styles.infoGrid}>
              <InfoRow label="Name" value={editMode
                ? <input className={styles.inlineInput} value={editForm.emergencyContact} onChange={setEdit('emergencyContact')} />
                : (member.emergencyContact || '—')}
              />
              <InfoRow label="Phone" value={editMode
                ? <input className={styles.inlineInput} value={editForm.emergencyPhone} onChange={setEdit('emergencyPhone')} />
                : (member.emergencyPhone || '—')}
              />
            </div>
          </div>

          <div className={styles.infoCard}>
            <h3 className={styles.cardTitle}>
              <Heart size={16} /> Membership
            </h3>
            <div className={styles.infoGrid}>
              <InfoRow label="Type" value={editMode
                ? <select className={styles.inlineInput} value={editForm.membershipType} onChange={setEdit('membershipType')}>
                    <option>Monthly</option><option>Quarterly</option><option>Half-Yearly</option><option>Annual</option>
                  </select>
                : member.membershipType}
              />
              <InfoRow label="Fee" value={formatRupee(member.fee)} />
              <InfoRow label="Due Day" value={`${member.feeDay}${['st','nd','rd'][((member.feeDay % 10) - 1)] || 'th'} of month`} />
              <InfoRow
                label="Last Payment"
                value={lastPayment
                  ? `${format(parseISO(lastPayment.date), 'MMM d, yyyy')} (${daysSincePayment}d ago)`
                  : 'No payments yet'}
              />
            </div>
            {editMode && (
              <div className={styles.editFeeRow}>
                <input
                  className={styles.inlineInput}
                  type="number"
                  value={editForm.fee}
                  onChange={setEdit('fee')}
                  placeholder="Fee (₹)"
                  min="0"
                  step="1"
                />
                <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Fee amount (₹)</span>
              </div>
            )}
            {editMode && (
              <Textarea
                label="Notes"
                value={editForm.notes || ''}
                onChange={setEdit('notes')}
                rows={2}
              />
            )}
            {!editMode && member.notes && (
              <p className={styles.notes}>{member.notes}</p>
            )}
          </div>
        </div>

        {/* Payment History */}
        <div className={styles.paymentsCol}>
          <div className={styles.infoCard}>
            <div className={styles.cardHeaderRow}>
              <h3 className={styles.cardTitle}>
                <CreditCard size={16} /> Payment History
              </h3>
              <Button size="sm" icon={Plus} onClick={() => { setPayForm(f => ({...f, amount: member.fee})); setPayModal(true) }}>
                Record
              </Button>
            </div>

            {member.payments.length === 0 ? (
              <div className={styles.emptyPay}>
                <CreditCard size={28} color="var(--border)" />
                <p>No payments recorded yet</p>
                <Button size="sm" icon={Plus} onClick={() => setPayModal(true)}>Record First Payment</Button>
              </div>
            ) : (
              <div className={styles.payList}>
                {[...member.payments].reverse().map(p => (
                  <div key={p.id} className={styles.payRow}>
                    <div className={`${styles.payIcon} ${p.status === 'Paid' ? styles.payPaid : styles.payDue}`}>
                      {p.status === 'Paid' ? <CheckCircle size={16} /> : <Clock size={16} />}
                    </div>
                    <div className={styles.payInfo}>
                      <span className={styles.payMonth}>{p.month}</span>
                      <span className={styles.payDate}>
                        {p.date ? format(parseISO(p.date), 'MMM d, yyyy') : 'Pending'}
                        {p.method && ` · ${p.method}`}
                      </span>
                    </div>
                    <div className={styles.payAmount}>
                      <span className={styles.payAmt}>{formatRupee(p.amount)}</span>
                      <Badge variant={p.status === 'Paid' ? 'accent' : 'warning'} size="sm">{p.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      <Modal open={deleteModal} onClose={() => setDeleteModal(false)} title="Remove Member" size="sm">
        <div className={styles.deleteModal}>
          <div className={styles.deleteIcon}>
            <Trash2 size={24} color="var(--danger)" />
          </div>
          <p className={styles.deleteMsg}>
            Are you sure you want to remove <strong>{member.name}</strong>? This action cannot be undone and all their data will be permanently deleted.
          </p>
          <div className={styles.deleteActions}>
            <Button variant="secondary" onClick={() => setDeleteModal(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleDelete}>Yes, Remove Member</Button>
          </div>
        </div>
      </Modal>

      {/* Pay Modal */}
      <Modal open={payModal} onClose={() => setPayModal(false)} title="Record Payment" size="sm">
        <div className={styles.payModalBody}>
          <div className={styles.payMemberInfo}>
            <div className={styles.payAvatar}>
              {member.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
            </div>
            <div>
              <strong>{member.name}</strong>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{member.id} · Fee: {formatRupee(member.fee)}</div>
            </div>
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
              onChange={e => { setPayForm(f => ({...f, date: e.target.value})); setPayErrors(e => ({...e, date: ''})) }}
              error={payErrors.date}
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
            <Button variant="secondary" onClick={() => setPayModal(false)}>Cancel</Button>
            <Button icon={CheckCircle} loading={paying} onClick={handlePay}>
              {paying ? 'Recording...' : 'Record Payment'}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Fee Modal */}
      <Modal open={feeModal} onClose={() => setFeeModal(false)} title="Update Member Fee" size="sm">
        <div className={styles.payModalBody}>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16 }}>
            Update the fee and due date for <strong>{member.name}</strong>.
          </p>
          <div className={styles.payFormGrid}>
            <Input
              label="New Fee Amount (₹)"
              type="number"
              value={newFee}
              onChange={e => setNewFee(e.target.value)}
              min="0"
              step="1"
              required
            />
            <Input
              label="Fee Due Day (1–28)"
              type="number"
              value={newFeeDay}
              onChange={e => setNewFeeDay(e.target.value)}
              min="1"
              max="28"
              required
            />
          </div>
          <div className={styles.payActions}>
            <Button variant="secondary" onClick={() => setFeeModal(false)}>Cancel</Button>
            <Button icon={Save} onClick={handleFeeUpdate}>Update Fee</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

function InfoRow({ label, value }) {
  return (
    <div className={styles.infoRow}>
      <span className={styles.infoLabel}>{label}</span>
      <span className={styles.infoValue}>{value}</span>
    </div>
  )
}
