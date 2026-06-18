import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserPlus, Search, Filter, Users, ChevronUp, ChevronDown } from 'lucide-react'
import { useGymStore } from '../store/gymStore'
import Badge from '../components/Badge'
import Button from '../components/Button'
import styles from './Members.module.css'

export default function Members() {
  const { members } = useGymStore()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All')
  const [sort, setSort] = useState({ field: 'joinDate', dir: 'desc' })

  const filtered = useMemo(() => {
    let list = [...members]
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.phone.includes(q)
      )
    }
    if (statusFilter !== 'All') list = list.filter(m => m.status === statusFilter)
    if (typeFilter !== 'All') list = list.filter(m => m.membershipType === typeFilter)
    list.sort((a, b) => {
      let va = a[sort.field], vb = b[sort.field]
      if (sort.field === 'joinDate') { va = new Date(va); vb = new Date(vb) }
      if (sort.field === 'fee') { va = Number(va); vb = Number(vb) }
      if (va < vb) return sort.dir === 'asc' ? -1 : 1
      if (va > vb) return sort.dir === 'asc' ? 1 : -1
      return 0
    })
    return list
  }, [members, search, statusFilter, typeFilter, sort])

  const toggleSort = (field) => {
    setSort(s => s.field === field
      ? { field, dir: s.dir === 'asc' ? 'desc' : 'asc' }
      : { field, dir: 'asc' }
    )
  }

  const SortIcon = ({ field }) => {
    if (sort.field !== field) return <ChevronUp size={14} style={{ opacity: 0.3 }} />
    return sort.dir === 'asc' ? <ChevronUp size={14} color="var(--accent)" /> : <ChevronDown size={14} color="var(--accent)" />
  }

  const membershipTypes = ['All', ...new Set(members.map(m => m.membershipType))]

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Members</h1>
          <p className={styles.subtitle}>{members.length} total · {members.filter(m => m.status === 'Active').length} active</p>
        </div>
        <Button icon={UserPlus} onClick={() => navigate('/members/add')}>
          Add Member
        </Button>
      </div>

      {/* Filters */}
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Search size={16} className={styles.searchIcon} />
          <input
            type="search"
            placeholder="Search name, ID, email or phone..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className={styles.searchInput}
            aria-label="Search members"
          />
        </div>
        <div className={styles.filters}>
          <Filter size={14} color="var(--text-secondary)" />
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className={styles.filterSelect}
            aria-label="Filter by status"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className={styles.filterSelect}
            aria-label="Filter by membership type"
          >
            {membershipTypes.map(t => (
              <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Desktop Table */}
      <div className={styles.tableWrap}>
        <table className={styles.table} aria-label="Members list">
          <thead>
            <tr>
              <th>
                <button className={styles.sortBtn} onClick={() => toggleSort('name')}>
                  Member <SortIcon field="name" />
                </button>
              </th>
              <th>Contact</th>
              <th>
                <button className={styles.sortBtn} onClick={() => toggleSort('membershipType')}>
                  Plan <SortIcon field="membershipType" />
                </button>
              </th>
              <th>
                <button className={styles.sortBtn} onClick={() => toggleSort('fee')}>
                  Fee <SortIcon field="fee" />
                </button>
              </th>
              <th>
                <button className={styles.sortBtn} onClick={() => toggleSort('joinDate')}>
                  Joined <SortIcon field="joinDate" />
                </button>
              </th>
              <th>
                <button className={styles.sortBtn} onClick={() => toggleSort('status')}>
                  Status <SortIcon field="status" />
                </button>
              </th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7}>
                  <div className={styles.emptyRow}>
                    <Users size={36} color="var(--border)" />
                    <p className={styles.emptyTitle}>No members found</p>
                    <p className={styles.emptySub}>
                      {search || statusFilter !== 'All' || typeFilter !== 'All'
                        ? "Try adjusting your filters"
                        : "Add your first member to get started"}
                    </p>
                    {!search && statusFilter === 'All' && typeFilter === 'All' && (
                      <Button size="sm" icon={UserPlus} onClick={() => navigate('/members/add')}>
                        Add Member
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map(m => (
                <tr
                  key={m.id}
                  className={styles.tableRow}
                  onClick={() => navigate(`/members/${m.id}`)}
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && navigate(`/members/${m.id}`)}
                  role="button"
                  aria-label={`View ${m.name} profile`}
                >
                  <td>
                    <div className={styles.memberCell}>
                      <div className={styles.avatar}>
                        {m.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div className={styles.memberName}>{m.name}</div>
                        <div className={styles.memberId}>{m.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className={styles.contactCell}>
                      <span>{m.phone}</span>
                      <span className={styles.email}>{m.email}</span>
                    </div>
                  </td>
                  <td>
                    <Badge variant="neutral">{m.membershipType}</Badge>
                  </td>
                  <td className={styles.feeCell}>
                    ₹{Number(m.fee).toLocaleString('en-IN')}
                  </td>
                  <td className={styles.dateCell}>
                    {new Date(m.joinDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td>
                    <Badge variant={m.status === 'Active' ? 'accent' : 'neutral'}>
                      {m.status}
                    </Badge>
                  </td>
                  <td onClick={e => e.stopPropagation()}>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => navigate(`/members/${m.id}`)}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className={styles.mobileCards}>
        {filtered.length === 0 ? (
          <div className={styles.emptyRow}>
            <Users size={36} color="var(--border)" />
            <p className={styles.emptyTitle}>No members found</p>
            <p className={styles.emptySub}>
              {search || statusFilter !== 'All' || typeFilter !== 'All'
                ? "Try adjusting your filters"
                : "Add your first member to get started"}
            </p>
            {!search && statusFilter === 'All' && typeFilter === 'All' && (
              <Button size="sm" icon={UserPlus} onClick={() => navigate('/members/add')}>
                Add Member
              </Button>
            )}
          </div>
        ) : (
          filtered.map(m => (
            <div
              key={m.id}
              className={styles.mobileCard}
              onClick={() => navigate(`/members/${m.id}`)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && navigate(`/members/${m.id}`)}
            >
              <div className={styles.mobileCardTop}>
                <div className={styles.avatar}>
                  {m.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </div>
                <div className={styles.mobileCardInfo}>
                  <div className={styles.mobileCardName}>{m.name}</div>
                  <div className={styles.mobileCardId}>{m.id}</div>
                </div>
                <Badge variant={m.status === 'Active' ? 'accent' : 'neutral'}>
                  {m.status}
                </Badge>
              </div>
              <div className={styles.mobileCardMeta}>
                <div className={styles.mobileCardMetaItem}>
                  <span className={styles.mobileCardMetaLabel}>Phone</span>
                  <span className={styles.mobileCardMetaValue}>{m.phone}</span>
                </div>
                <div className={styles.mobileCardMetaItem}>
                  <span className={styles.mobileCardMetaLabel}>Plan</span>
                  <span className={styles.mobileCardMetaValue}>{m.membershipType}</span>
                </div>
                <div className={styles.mobileCardMetaItem}>
                  <span className={styles.mobileCardMetaLabel}>Fee</span>
                  <span className={styles.mobileCardMetaValue}>₹{Number(m.fee).toLocaleString('en-IN')}/mo</span>
                </div>
                <div className={styles.mobileCardMetaItem}>
                  <span className={styles.mobileCardMetaLabel}>Joined</span>
                  <span className={styles.mobileCardMetaValue}>
                    {new Date(m.joinDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className={styles.tableFooter}>
        Showing {filtered.length} of {members.length} members
      </div>
    </div>
  )
}
