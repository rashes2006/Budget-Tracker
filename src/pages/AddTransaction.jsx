import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useNavigate, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import { motion } from 'framer-motion'
import { useFinance } from '../context/FinanceContext'
import { CATEGORIES } from '../utils/currencyFormatter'

const schema = yup.object({
    title: yup.string().required('Title is required').min(2, 'Min 2 characters'),
    amount: yup.number().typeError('Enter a valid amount').positive('Must be positive').required('Amount is required'),
    category: yup.string().required('Category is required'),
    date: yup.string().required('Date is required'),
    type: yup.string().oneOf(['income', 'expense']).required(),
    notes: yup.string(),
    recurring: yup.boolean(),
})

export default function AddTransaction() {
    const { addTransaction, updateTransaction } = useFinance()
    const navigate = useNavigate()
    const { state } = useLocation()
    const editTx = state?.editTx || null

    const { register, handleSubmit, watch, setValue, reset, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            title: '', amount: '', category: 'Food', date: new Date().toISOString().slice(0, 10),
            type: 'expense', notes: '', recurring: false,
        }
    })

    useEffect(() => {
        if (editTx) reset({ ...editTx })
    }, [editTx])

    const txType = watch('type')

    const onSubmit = (data) => {
        if (editTx) {
            updateTransaction(editTx.id, data)
            toast.success('Transaction updated!')
        } else {
            addTransaction(data)
            toast.success('Transaction added!')
        }
        navigate('/transactions')
    }

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="page-header">
                <h1 className="page-title">{editTx ? 'Edit Transaction' : 'Add Transaction'}</h1>
                <p className="page-subtitle">{editTx ? 'Update the details below' : 'Record a new income or expense'}</p>
            </div>

            <form className="form-card" onSubmit={handleSubmit(onSubmit)}>
                {/* Type toggle */}
                <div className="form-group full" style={{ marginBottom: 8 }}>
                    <label className="form-label">Transaction Type</label>
                    <div className="type-toggle">
                        <button type="button" id="type-income" className={`type-btn income ${txType === 'income' ? 'active' : ''}`}
                            onClick={() => setValue('type', 'income')}>💰 Income</button>
                        <button type="button" id="type-expense" className={`type-btn expense ${txType === 'expense' ? 'active' : ''}`}
                            onClick={() => setValue('type', 'expense')}>💸 Expense</button>
                    </div>
                </div>

                <div className="form-grid" style={{ marginTop: 20 }}>
                    {/* Title */}
                    <div className="form-group">
                        <label className="form-label">Title</label>
                        <input id="field-title" className="form-input" placeholder="e.g. Salary, Rent…" {...register('title')} />
                        {errors.title && <p className="form-error">{errors.title.message}</p>}
                    </div>

                    {/* Amount */}
                    <div className="form-group">
                        <label className="form-label">Amount (₹)</label>
                        <input id="field-amount" className="form-input" type="number" min="0" placeholder="0" {...register('amount')} />
                        {errors.amount && <p className="form-error">{errors.amount.message}</p>}
                    </div>

                    {/* Category */}
                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <select id="field-category" className="form-input" {...register('category')}>
                            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        {errors.category && <p className="form-error">{errors.category.message}</p>}
                    </div>

                    {/* Date */}
                    <div className="form-group">
                        <label className="form-label">Date</label>
                        <input id="field-date" className="form-input" type="date" {...register('date')} />
                        {errors.date && <p className="form-error">{errors.date.message}</p>}
                    </div>

                    {/* Notes */}
                    <div className="form-group full">
                        <label className="form-label">Notes (optional)</label>
                        <textarea id="field-notes" className="form-input" rows={3} placeholder="Any notes…" {...register('notes')} />
                    </div>

                    {/* Recurring */}
                    <div className="form-group full">
                        <label className="checkbox-row">
                            <input id="field-recurring" type="checkbox" {...register('recurring')} />
                            <span>🔁 Mark as recurring expense</span>
                        </label>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
                    <button type="submit" id="submit-btn" className="btn btn-primary">
                        {editTx ? 'Update Transaction' : 'Add Transaction'}
                    </button>
                    <button type="button" id="cancel-btn" className="btn btn-outline" onClick={() => navigate('/transactions')}>
                        Cancel
                    </button>
                </div>
            </form>
        </motion.div>
    )
}
