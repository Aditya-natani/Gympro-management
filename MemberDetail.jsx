import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, UserPlus, User, Phone, Mail, MapPin, Heart, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { useGymStore } from '../store/gymStore'
import Input, { Select, Textarea } from '../components/Input'
import Button from '../components/Button'
import styles from './AddMember.module.css'

const INITIAL = {
  name: '', email: '', phone: '', age: '', gender: '',
  address: '', bloodGroup: '', emergencyContact: '', emergencyPhone: '',
  membershipType: 'Monthly', fee: '', feeDay: '1',
  joinDate: new Date().toISOString().split('T')[0],
  notes: '',
}

export default function AddMember() {
  const navigate = useNavigate()
  const { addMember, gym } = useGymStore()
  const [form, setForm] = useState({ ...INITIAL, fee: gym.defaultFee || '', feeDay: gym.feeDay || '1' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const set = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Full name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address'
    if (!form.phone.trim()) e.phone = 'Phone number is required'
    if (!form.age || Number(form.age) < 10 || Number(form.age) > 100) e.age = 'Enter a valid age (10–100)'
    if (!form.gender) e.gender = 'Please select a gender'
    if (!form.fee || Number(form.fee) <= 0) e.fee = 'Enter a valid fee amount'
    if (!form.feeDay || Number(form.feeDay) < 1 || Number(form.feeDay) > 28) e.feeDay = 'Day must be between 1 and 28'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    addMember({
      ...form,
      age: Number(form.age),
      fee: Number(form.fee),
      feeDay: Number(form.feeDay),
    })
    toast.success(`Member ${form.name} added successfully!`)
    navigate('/members')
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <button className={styles.backBtn} onClick={() => navigate('/members')}>
          <ArrowLeft size={16} />
          Back to Members
        </button>
      </div>

      <div className={styles.formCard}>
        <div className={styles.formHeader}>
          <div className={styles.formIcon}>
            <UserPlus size={22} color="var(--accent)" />
          </div>
          <div>
            <h1 className={styles.title}>Add New Member</h1>
            <p className={styles.subtitle}>Fill in the details below to register a new gym member.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Personal Info */}
          <fieldset className={styles.section}>
            <legend className={styles.sectionTitle}>
              <User size={16} />
              Personal Information
            </legend>
            <div className={styles.grid2}>
              <Input
                label="Full Name"
                placeholder="e.g. Rahul Sharma"
                value={form.name}
                onChange={set('name')}
                error={errors.name}
                required
              />
              <Input
                label="Age"
                type="number"
                placeholder="e.g. 25"
                value={form.age}
                onChange={set('age')}
                error={errors.age}
                min="10"
                max="100"
                required
              />
              <Select
                label="Gender"
                value={form.gender}
                onChange={set('gender')}
                error={errors.gender}
                required
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </Select>
              <Select
                label="Blood Group"
                value={form.bloodGroup}
                onChange={set('bloodGroup')}
              >
                <option value="">Select blood group</option>
                {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </Select>
            </div>
            <Textarea
              label="Address"
              placeholder="Street, City, State, PIN Code"
              value={form.address}
              onChange={set('address')}
              rows={2}
            />
          </fieldset>

          {/* Contact Info */}
          <fieldset className={styles.section}>
            <legend className={styles.sectionTitle}>
              <Phone size={16} />
              Contact Information
            </legend>
            <div className={styles.grid2}>
              <Input
                label="Email Address"
                type="email"
                placeholder="rahul@example.com"
                value={form.email}
                onChange={set('email')}
                error={errors.email}
                required
              />
              <Input
                label="Phone Number"
                type="tel"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={set('phone')}
                error={errors.phone}
                required
              />
            </div>
          </fieldset>

          {/* Emergency Contact */}
          <fieldset className={styles.section}>
            <legend className={styles.sectionTitle}>
              <AlertCircle size={16} />
              Emergency Contact
            </legend>
            <div className={styles.grid2}>
              <Input
                label="Emergency Contact Name"
                placeholder="Contact person name"
                value={form.emergencyContact}
                onChange={set('emergencyContact')}
              />
              <Input
                label="Emergency Contact Phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={form.emergencyPhone}
                onChange={set('emergencyPhone')}
              />
            </div>
          </fieldset>

          {/* Membership */}
          <fieldset className={styles.section}>
            <legend className={styles.sectionTitle}>
              <Heart size={16} />
              Membership &amp; Fee
            </legend>
            <div className={styles.grid2}>
              <Select
                label="Membership Type"
                value={form.membershipType}
                onChange={set('membershipType')}
                required
              >
                <option value="Monthly">Monthly</option>
                <option value="Quarterly">Quarterly</option>
                <option value="Half-Yearly">Half-Yearly</option>
                <option value="Annual">Annual</option>
              </Select>
              <Input
                label="Fee Amount (₹)"
                type="number"
                placeholder="e.g. 1500"
                value={form.fee}
                onChange={set('fee')}
                error={errors.fee}
                min="0"
                step="1"
                required
              />
              <Input
                label="Fee Due Day (of month)"
                type="number"
                placeholder="1"
                value={form.feeDay}
                onChange={set('feeDay')}
                error={errors.feeDay}
                min="1"
                max="28"
                hint="Day of the month when fee is due (1–28)"
                required
              />
              <Input
                label="Join Date"
                type="date"
                value={form.joinDate}
                onChange={set('joinDate')}
                required
              />
            </div>
          </fieldset>

          {/* Notes */}
          <fieldset className={styles.section}>
            <legend className={styles.sectionTitle}>
              <Mail size={16} />
              Additional Notes
            </legend>
            <Textarea
              label="Notes"
              placeholder="Any special requirements, health conditions, trainer preferences..."
              value={form.notes}
              onChange={set('notes')}
              rows={3}
            />
          </fieldset>

          <div className={styles.actions}>
            <Button type="button" variant="secondary" onClick={() => navigate('/members')}>
              Cancel
            </Button>
            <Button type="submit" loading={loading} icon={UserPlus}>
              {loading ? 'Adding Member...' : 'Add Member'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
