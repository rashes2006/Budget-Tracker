import { useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { useBudget } from '../hooks/useBudget'
import BudgetCard from '../components/BudgetCard'
import { formatINR } from '../utils/currencyFormatter'

export default function Budget() {
    const budget = useBudget()
    const [inputValue, setInputValue] = useState(budget.monthlyBudget)

    const handleSave = (e) => {
        e.preventDefault()
        if (!inputValue || inputValue <= 0) {
            toast.error('Please enter a valid budget amount')
            return
        }
        budget.updateBudget(inputValue)
        toast.success('Budget updated!')
    }

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="page-header">
                <h1 className="page-title">Budget Tracker</h1>
                <p className="page-subtitle">Set and monitor your monthly spending limit</p>
            </div>

            <div style={{ display: 'grid', gap: 24, maxWidth: 680 }}>
                <BudgetCard {...budget} />

                <div className="card">
                    <h2 className="section-title">Update Monthly Budget</h2>
                    <form onSubmit={handleSave} style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label className="form-label">Monthly Budget (₹)</label>
                            <input
                                id="budget-input"
                                type="number"
                                className="form-input"
                                value={inputValue}
                                min={1}
                                onChange={e => setInputValue(Number(e.target.value))}
                                placeholder="e.g. 50000"
                            />
                        </div>
                        <button type="submit" id="budget-save-btn" className="btn btn-primary" style={{ marginBottom: 0 }}>
                            Save
                        </button>
                    </form>
                </div>

                <div className="card">
                    <h2 className="section-title" style={{ marginBottom: 20 }}>Summary</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                        {[
                            { label: 'Budget', value: formatINR(budget.monthlyBudget), color: '#fbbf24' },
                            { label: 'Spent', value: formatINR(budget.currentMonthExpense), color: 'var(--expense)' },
                            { label: 'Remaining', value: formatINR(Math.max(budget.remaining, 0)), color: 'var(--income)' },
                        ].map(({ label, value, color }) => (
                            <div key={label} style={{ textAlign: 'center' }}>
                                <div className="stat-label">{label}</div>
                                <div style={{ fontSize: 20, fontWeight: 800, color, marginTop: 8 }}>{value}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
