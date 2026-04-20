import {
    PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
    LineChart, Line, XAxis, YAxis, CartesianGrid,
    BarChart, Bar,
} from 'recharts'
import { useMemo } from 'react'
import { format, parseISO } from 'date-fns'

const COLORS = ['#7c6ff7', '#34d399', '#f87171', '#fbbf24', '#60a5fa', '#a78bfa', '#f472b6', '#34d399', '#fb923c', '#22d3ee', '#4ade80', '#e879f9']

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
        <div style={{
            background: 'var(--bg-1)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '10px 14px', fontSize: 13,
        }}>
            {label && <p style={{ color: 'var(--text-2)', marginBottom: 4 }}>{label}</p>}
            {payload.map((p, i) => (
                <p key={i} style={{ color: p.color || 'var(--text-1)', fontWeight: 600 }}>
                    {p.name}: ₹{Number(p.value).toLocaleString('en-IN')}
                </p>
            ))}
        </div>
    )
}

export function SpendingPieChart({ transactions }) {
    const data = useMemo(() => {
        const map = {}
        transactions.filter(t => t.type === 'expense').forEach(t => {
            map[t.category] = (map[t.category] || 0) + t.amount
        })
        return Object.entries(map).map(([name, value]) => ({ name, value }))
    }, [transactions])

    if (!data.length) return <div className="empty-state"><div className="empty-icon">🥧</div><p>No expense data</p></div>

    return (
        <ResponsiveContainer width="100%" height={260}>
            <PieChart>
                <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100}
                    dataKey="value" paddingAngle={3}>
                    {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" iconSize={10}
                    formatter={(v) => <span style={{ color: 'var(--text-2)', fontSize: 12 }}>{v}</span>} />
            </PieChart>
        </ResponsiveContainer>
    )
}

export function MonthlyTrendChart({ transactions }) {
    const data = useMemo(() => {
        const map = {}
        transactions.forEach(t => {
            try {
                const key = format(parseISO(t.date), 'MMM yy')
                if (!map[key]) map[key] = { month: key, income: 0, expense: 0 }
                if (t.type === 'income') map[key].income += t.amount
                else map[key].expense += t.amount
            } catch { }
        })
        return Object.values(map).slice(-6)
    }, [transactions])

    return (
        <ResponsiveContainer width="100%" height={260}>
            <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fill: 'var(--text-3)', fontSize: 11 }} />
                <YAxis tick={{ fill: 'var(--text-3)', fontSize: 11 }} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend formatter={(v) => <span style={{ color: 'var(--text-2)', fontSize: 12 }}>{v}</span>} />
                <Line type="monotone" dataKey="income" stroke="var(--income)" strokeWidth={2.5} dot={{ r: 4, fill: 'var(--income)' }} name="Income" />
                <Line type="monotone" dataKey="expense" stroke="var(--expense)" strokeWidth={2.5} dot={{ r: 4, fill: 'var(--expense)' }} name="Expense" />
            </LineChart>
        </ResponsiveContainer>
    )
}

export function IncomeExpenseBarChart({ transactions }) {
    const data = useMemo(() => {
        const map = {}
        transactions.forEach(t => {
            try {
                const key = format(parseISO(t.date), 'MMM yy')
                if (!map[key]) map[key] = { month: key, Income: 0, Expense: 0 }
                if (t.type === 'income') map[key].Income += t.amount
                else map[key].Expense += t.amount
            } catch { }
        })
        return Object.values(map).slice(-6)
    }, [transactions])

    return (
        <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fill: 'var(--text-3)', fontSize: 11 }} />
                <YAxis tick={{ fill: 'var(--text-3)', fontSize: 11 }} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend formatter={(v) => <span style={{ color: 'var(--text-2)', fontSize: 12 }}>{v}</span>} />
                <Bar dataKey="Income" fill="var(--income)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Expense" fill="var(--expense)" radius={[4, 4, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    )
}
