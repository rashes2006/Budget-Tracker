import { motion } from 'framer-motion'
import { useFinance } from '../context/FinanceContext'
import { useBudget } from '../hooks/useBudget'
import { formatINR } from '../utils/currencyFormatter'
import { SpendingPieChart, MonthlyTrendChart, IncomeExpenseBarChart } from '../components/Charts'
import BudgetCard from '../components/BudgetCard'
import TransactionCard from '../components/TransactionCard'
import { AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useMemo } from 'react'
import { useTransactions } from '../hooks/useTransactions'

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
const fadeUp = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }

export default function Dashboard() {
    const { transactions, deleteTransaction } = useFinance()
    const budget = useBudget()
    const navigate = useNavigate()

    const totalIncome = useMemo(() => transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0), [transactions])
    const totalExpense = useMemo(() => transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0), [transactions])
    const netBalance = totalIncome - totalExpense

    const topCategory = useMemo(() => {
        const map = {}
        transactions.filter(t => t.type === 'expense').forEach(t => {
            map[t.category] = (map[t.category] || 0) + t.amount
        })
        const entries = Object.entries(map)
        if (!entries.length) return 'N/A'
        return entries.sort((a, b) => b[1] - a[1])[0][0]
    }, [transactions])

    const recent = transactions.slice(0, 5)

    return (
        <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.div variants={fadeUp} className="page-header">
                <h1 className="page-title">Dashboard</h1>
                <p className="page-subtitle">Your financial overview at a glance</p>
            </motion.div>

            {/* Stat cards */}
            <motion.div variants={fadeUp} className="stats-grid">
                <div className="card stat-card income">
                    <div className="stat-icon">💰</div>
                    <div className="stat-label">Total Income</div>
                    <div className="stat-value income">{formatINR(totalIncome)}</div>
                </div>
                <div className="card stat-card expense">
                    <div className="stat-icon">💸</div>
                    <div className="stat-label">Total Expenses</div>
                    <div className="stat-value expense">{formatINR(totalExpense)}</div>
                </div>
                <div className="card stat-card balance">
                    <div className="stat-icon">⚖️</div>
                    <div className="stat-label">Net Balance</div>
                    <div className="stat-value balance">{formatINR(netBalance)}</div>
                </div>
                <div className="card stat-card budget">
                    <div className="stat-icon">🏆</div>
                    <div className="stat-label">Top Category</div>
                    <div className="stat-value budget" style={{ fontSize: 22 }}>{topCategory}</div>
                </div>
            </motion.div>

            {/* Budget */}
            <motion.div variants={fadeUp} style={{ marginBottom: 28 }}>
                <BudgetCard {...budget} />
            </motion.div>

            {/* Charts */}
            <motion.div variants={fadeUp} className="charts-grid">
                <div className="card">
                    <div className="chart-card-title">🥧 Spending by Category</div>
                    <SpendingPieChart transactions={transactions} />
                </div>
                <div className="card">
                    <div className="chart-card-title">📈 Monthly Trend</div>
                    <MonthlyTrendChart transactions={transactions} />
                </div>
            </motion.div>

            {/* Recent transactions */}
            <motion.div variants={fadeUp}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <h2 className="section-title" style={{ margin: 0 }}>Recent Transactions</h2>
                    <button className="btn btn-outline" id="view-all-btn" onClick={() => navigate('/transactions')}>View All</button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <AnimatePresence>
                        {recent.map(tx => (
                            <TransactionCard key={tx.id} tx={tx} onDelete={deleteTransaction} />
                        ))}
                    </AnimatePresence>
                </div>
            </motion.div>
        </motion.div>
    )
}
