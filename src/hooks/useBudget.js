import { useMemo } from 'react'
import { useFinance } from '../context/FinanceContext'
import { isSameMonth, parseISO } from 'date-fns'

export function useBudget() {
    const { budget, updateBudget, transactions } = useFinance()

    const currentMonthExpense = useMemo(() => {
        const now = new Date()
        return transactions
            .filter(tx => {
                try { return tx.type === 'expense' && isSameMonth(parseISO(tx.date), now) }
                catch { return false }
            })
            .reduce((sum, tx) => sum + tx.amount, 0)
    }, [transactions])

    const remaining = budget.monthlyBudget - currentMonthExpense
    const percentUsed = budget.monthlyBudget > 0
        ? Math.min((currentMonthExpense / budget.monthlyBudget) * 100, 100)
        : 0
    const barClass = percentUsed >= 90 ? 'danger' : percentUsed >= 70 ? 'warning' : 'safe'
    const isOverBudget = currentMonthExpense > budget.monthlyBudget

    return {
        monthlyBudget: budget.monthlyBudget,
        currentMonthExpense,
        remaining,
        percentUsed,
        barClass,
        isOverBudget,
        updateBudget,
    }
}
