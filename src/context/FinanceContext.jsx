import React, { createContext, useContext, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const FinanceContext = createContext(null)

const SAMPLE_TRANSACTIONS = [
    { id: uuidv4(), title: 'Salary', amount: 75000, category: 'Salary', type: 'income', date: '2024-04-01', notes: 'Monthly salary', recurring: true },
    { id: uuidv4(), title: 'Rent', amount: 18000, category: 'Rent', type: 'expense', date: '2024-04-02', notes: '', recurring: true },
    { id: uuidv4(), title: 'Grocery Shopping', amount: 3200, category: 'Food', type: 'expense', date: '2024-04-03', notes: 'Weekly groceries', recurring: false },
    { id: uuidv4(), title: 'Netflix', amount: 649, category: 'Subscriptions', type: 'expense', date: '2024-04-04', notes: '', recurring: true },
    { id: uuidv4(), title: 'Freelance Project', amount: 12000, category: 'Freelance', type: 'income', date: '2024-04-05', notes: 'UI project for client', recurring: false },
    { id: uuidv4(), title: 'Gym Membership', amount: 1200, category: 'Health', type: 'expense', date: '2024-04-06', notes: '', recurring: true },
    { id: uuidv4(), title: 'Electricity Bill', amount: 1800, category: 'Utilities', type: 'expense', date: '2024-04-07', notes: '', recurring: true },
    { id: uuidv4(), title: 'Amazon Shopping', amount: 4500, category: 'Shopping', type: 'expense', date: '2024-04-10', notes: 'Electronics', recurring: false },
    { id: uuidv4(), title: 'Uber Rides', amount: 890, category: 'Travel', type: 'expense', date: '2024-04-12', notes: '', recurring: false },
    { id: uuidv4(), title: 'Movie Tickets', amount: 700, category: 'Entertainment', type: 'expense', date: '2024-04-14', notes: '', recurring: false },
    { id: uuidv4(), title: 'Salary', amount: 75000, category: 'Salary', type: 'income', date: '2024-03-01', notes: 'Monthly salary', recurring: true },
    { id: uuidv4(), title: 'Rent', amount: 18000, category: 'Rent', type: 'expense', date: '2024-03-02', notes: '', recurring: true },
    { id: uuidv4(), title: 'Restaurant Dining', amount: 2100, category: 'Food', type: 'expense', date: '2024-03-08', notes: '', recurring: false },
    { id: uuidv4(), title: 'Doctor Visit', amount: 1500, category: 'Health', type: 'expense', date: '2024-03-15', notes: '', recurring: false },
    { id: uuidv4(), title: 'Dividend Income', amount: 5000, category: 'Investment', type: 'income', date: '2024-03-20', notes: '', recurring: false },
]

export function FinanceProvider({ children }) {
    const [transactions, setTransactions] = useState(() => {
        try {
            const stored = localStorage.getItem('fintrack_transactions')
            return stored ? JSON.parse(stored) : SAMPLE_TRANSACTIONS
        } catch { return SAMPLE_TRANSACTIONS }
    })

    const [budget, setBudget] = useState(() => {
        try {
            const stored = localStorage.getItem('fintrack_budget')
            return stored ? JSON.parse(stored) : { monthlyBudget: 50000 }
        } catch { return { monthlyBudget: 50000 } }
    })

    useEffect(() => {
        localStorage.setItem('fintrack_transactions', JSON.stringify(transactions))
    }, [transactions])

    useEffect(() => {
        localStorage.setItem('fintrack_budget', JSON.stringify(budget))
    }, [budget])

    const addTransaction = (txData) => {
        const newTx = { ...txData, id: uuidv4() }
        setTransactions(prev => [newTx, ...prev])
        return newTx
    }

    const deleteTransaction = (id) => {
        setTransactions(prev => prev.filter(tx => tx.id !== id))
    }

    const updateTransaction = (id, updatedData) => {
        setTransactions(prev =>
            prev.map(tx => (tx.id === id ? { ...tx, ...updatedData } : tx))
        )
    }

    const updateBudget = (newBudget) => {
        setBudget({ monthlyBudget: Number(newBudget) })
    }

    return (
        <FinanceContext.Provider value={{
            transactions,
            addTransaction,
            deleteTransaction,
            updateTransaction,
            budget,
            updateBudget,
        }}>
            {children}
        </FinanceContext.Provider>
    )
}

export function useFinance() {
    const ctx = useContext(FinanceContext)
    if (!ctx) throw new Error('useFinance must be used inside FinanceProvider')
    return ctx
}
