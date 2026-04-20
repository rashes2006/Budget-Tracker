import { motion } from 'framer-motion'
import { useFinance } from '../context/FinanceContext'
import { useMemo } from 'react'
import { SpendingPieChart, MonthlyTrendChart, IncomeExpenseBarChart } from '../components/Charts'
import { formatINR, CATEGORY_ICONS } from '../utils/currencyFormatter'

export default function Analytics() {
    const { transactions } = useFinance()

    const totalIncome = useMemo(() => transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0), [transactions])
    const totalExpense = useMemo(() => transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0), [transactions])
    const netBalance = totalIncome - totalExpense
    const savingsRate = totalIncome > 0 ? ((netBalance / totalIncome) * 100).toFixed(1) : 0

    const topCategories = useMemo(() => {
        const map = {}
        transactions.filter(t => t.type === 'expense').forEach(t => {
            map[t.category] = (map[t.category] || 0) + t.amount
        })
        return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 5)
    }, [transactions])

    const recurringTotal = useMemo(() =>
        transactions.filter(t => t.recurring && t.type === 'expense').reduce((s, t) => s + t.amount, 0),
        [transactions]
    )

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="page-header">
                <h1 className="page-title">Analytics</h1>
                <p className="page-subtitle">Deep insights into your financial patterns</p>
            </div>

            {/* KPI row */}
            <div className="stats-grid" style={{ marginBottom: 28 }}>
                {[
                    { label: 'Total Income', value: formatINR(totalIncome), cls: 'income' },
                    { label: 'Total Expenses', value: formatINR(totalExpense), cls: 'expense' },
                    { label: 'Net Balance', value: formatINR(netBalance), cls: 'balance' },
                    { label: 'Savings Rate', value: `${savingsRate}%`, cls: 'budget' },
                ].map(({ label, value, cls }) => (
                    <div key={label} className="card stat-card">
                        <div className="stat-label">{label}</div>
                        <div className={`stat-value ${cls}`}>{value}</div>
                    </div>
                ))}
            </div>

            {/* Charts row */}
            <div className="charts-grid" style={{ marginBottom: 28 }}>
                <div className="card">
                    <div className="chart-card-title">🥧 Spending by Category</div>
                    <SpendingPieChart transactions={transactions} />
                </div>
                <div className="card">
                    <div className="chart-card-title">📊 Income vs Expense</div>
                    <IncomeExpenseBarChart transactions={transactions} />
                </div>
            </div>

            <div className="card" style={{ marginBottom: 28 }}>
                <div className="chart-card-title">📈 Monthly Spending Trend</div>
                <MonthlyTrendChart transactions={transactions} />
            </div>

            {/* Top categories */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <div className="card">
                    <h2 className="section-title">🔝 Top Spending Categories</h2>
                    {topCategories.length === 0 ? (
                        <div className="empty-state" style={{ padding: 20 }}>
                            <div className="empty-icon">📊</div><p>No expense data</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                            {topCategories.map(([cat, amt], i) => (
                                <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <span style={{ fontSize: 22 }}>{CATEGORY_ICONS[cat] || '💰'}</span>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-1)' }}>{cat}</span>
                                            <span style={{ fontSize: 13, color: 'var(--expense)', fontWeight: 700 }}>{formatINR(amt)}</span>
                                        </div>
                                        <div className="budget-bar-track">
                                            <div className="budget-bar-fill safe"
                                                style={{
                                                    width: `${(amt / topCategories[0][1]) * 100}%`,
                                                    background: `hsl(${240 + i * 30}, 70%, 65%)`
                                                }} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="card">
                    <h2 className="section-title">🔁 Recurring Expenses</h2>
                    <div style={{ marginBottom: 16 }}>
                        <div className="stat-label">Monthly Recurring Total</div>
                        <div className="stat-value expense" style={{ fontSize: 26, marginTop: 8 }}>{formatINR(recurringTotal)}</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {transactions.filter(t => t.recurring && t.type === 'expense').map(tx => (
                            <div key={tx.id} style={{
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                padding: '10px 14px', background: 'var(--bg-2)', borderRadius: 10
                            }}>
                                <span style={{ fontSize: 14 }}>{CATEGORY_ICONS[tx.category]} {tx.title}</span>
                                <span style={{ color: 'var(--expense)', fontWeight: 700, fontSize: 14 }}>{formatINR(tx.amount)}</span>
                            </div>
                        ))}
                        {!transactions.some(t => t.recurring && t.type === 'expense') && (
                            <div className="empty-state" style={{ padding: 20 }}><div className="empty-icon">🔁</div><p>No recurring expenses</p></div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
