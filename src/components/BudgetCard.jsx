import { formatINR } from '../utils/currencyFormatter'

export default function BudgetCard({ monthlyBudget, currentMonthExpense, remaining, percentUsed, barClass, isOverBudget }) {
    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <div className="stat-label">This Month's Budget</div>
                    <div className="stat-value budget" style={{ fontSize: 24, marginTop: 6 }}>{formatINR(monthlyBudget)}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div className="stat-label">Remaining</div>
                    <div style={{ fontSize: 20, fontWeight: 700, color: isOverBudget ? 'var(--expense)' : 'var(--income)', marginTop: 6 }}>
                        {isOverBudget ? '−' : ''}{formatINR(Math.abs(remaining))}
                    </div>
                </div>
            </div>

            <div className="budget-bar-wrap">
                <div className="budget-bar-labels">
                    <span>Spent: {formatINR(currentMonthExpense)}</span>
                    <span>{percentUsed.toFixed(1)}% used</span>
                </div>
                <div className="budget-bar-track">
                    <div
                        className={`budget-bar-fill ${barClass}`}
                        style={{ width: `${percentUsed}%` }}
                    />
                </div>
            </div>

            {isOverBudget && (
                <p style={{ color: 'var(--expense)', fontSize: 13, marginTop: 12, fontWeight: 600 }}>
                    ⚠️ You've exceeded your monthly budget by {formatINR(Math.abs(remaining))}!
                </p>
            )}
        </div>
    )
}
