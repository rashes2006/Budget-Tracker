import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useTransactions } from '../hooks/useTransactions'
import TransactionCard from '../components/TransactionCard'
import Filters from '../components/Filters'

export default function Transactions() {
    const navigate = useNavigate()
    const {
        filtered, deleteTransaction,
        search, setSearch,
        filterCategory, setFilterCategory,
        filterType, setFilterType,
        filterStartDate, setFilterStartDate,
        filterEndDate, setFilterEndDate,
        sortBy, setSortBy,
        sortDir, setSortDir,
    } = useTransactions()

    const handleDelete = (id) => {
        deleteTransaction(id)
        toast.success('Transaction deleted')
    }

    const handleEdit = (tx) => {
        navigate('/transactions/new', { state: { editTx: tx } })
    }

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 className="page-title">Transactions</h1>
                    <p className="page-subtitle">{filtered.length} transaction{filtered.length !== 1 ? 's' : ''} found</p>
                </div>
                <button className="btn btn-primary" id="add-transaction-btn" onClick={() => navigate('/transactions/new')}>
                    + Add Transaction
                </button>
            </div>

            <Filters
                search={search} setSearch={setSearch}
                filterCategory={filterCategory} setFilterCategory={setFilterCategory}
                filterType={filterType} setFilterType={setFilterType}
                filterStartDate={filterStartDate} setFilterStartDate={setFilterStartDate}
                filterEndDate={filterEndDate} setFilterEndDate={setFilterEndDate}
                sortBy={sortBy} setSortBy={setSortBy}
                sortDir={sortDir} setSortDir={setSortDir}
            />

            {filtered.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">🔍</div>
                    <p>No transactions match your filters.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <AnimatePresence>
                        {filtered.map(tx => (
                            <TransactionCard key={tx.id} tx={tx} onDelete={handleDelete} onEdit={handleEdit} />
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </motion.div>
    )
}
