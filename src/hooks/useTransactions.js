import { useState, useMemo } from 'react'
import { useFinance } from '../context/FinanceContext'
import { format, isSameMonth, parseISO } from 'date-fns'

export function useTransactions() {
    const { transactions, addTransaction, deleteTransaction, updateTransaction } = useFinance()
    const [search, setSearch] = useState('')
    const [filterCategory, setFilterCategory] = useState('all')
    const [filterType, setFilterType] = useState('all')
    const [filterStartDate, setFilterStartDate] = useState('')
    const [filterEndDate, setFilterEndDate] = useState('')
    const [sortBy, setSortBy] = useState('date')
    const [sortDir, setSortDir] = useState('desc')

    const filtered = useMemo(() => {
        let list = [...transactions]

        if (search.trim()) {
            const q = search.toLowerCase()
            list = list.filter(tx =>
                tx.title.toLowerCase().includes(q) ||
                (tx.notes || '').toLowerCase().includes(q)
            )
        }
        if (filterCategory !== 'all') list = list.filter(tx => tx.category === filterCategory)
        if (filterType !== 'all') list = list.filter(tx => tx.type === filterType)
        if (filterStartDate) list = list.filter(tx => tx.date >= filterStartDate)
        if (filterEndDate) list = list.filter(tx => tx.date <= filterEndDate)

        list.sort((a, b) => {
            let cmp = 0
            if (sortBy === 'date') cmp = a.date.localeCompare(b.date)
            if (sortBy === 'amount') cmp = a.amount - b.amount
            if (sortBy === 'category') cmp = a.category.localeCompare(b.category)
            return sortDir === 'asc' ? cmp : -cmp
        })

        return list
    }, [transactions, search, filterCategory, filterType, filterStartDate, filterEndDate, sortBy, sortDir])

    const currentMonthTx = useMemo(() => {
        const now = new Date()
        return transactions.filter(tx => {
            try { return isSameMonth(parseISO(tx.date), now) }
            catch { return false }
        })
    }, [transactions])

    const totalIncome = useMemo(() => transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0), [transactions])
    const totalExpense = useMemo(() => transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0), [transactions])
    const netBalance = totalIncome - totalExpense

    const currentMonthExpense = useMemo(() =>
        currentMonthTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0),
        [currentMonthTx]
    )

    return {
        filtered, transactions, currentMonthTx, currentMonthExpense,
        totalIncome, totalExpense, netBalance,
        search, setSearch,
        filterCategory, setFilterCategory,
        filterType, setFilterType,
        filterStartDate, setFilterStartDate,
        filterEndDate, setFilterEndDate,
        sortBy, setSortBy,
        sortDir, setSortDir,
        addTransaction, deleteTransaction, updateTransaction,
    }
}
