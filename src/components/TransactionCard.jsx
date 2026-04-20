import { motion } from 'framer-motion'
import { MdDelete, MdEdit } from 'react-icons/md'
import { CATEGORY_ICONS, formatINR, formatDate } from '../utils/currencyFormatter'

export default function TransactionCard({ tx, onDelete, onEdit }) {
    return (
        <motion.div
            className="tx-card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            layout
        >
            <div className={`tx-icon ${tx.type}`}>
                {CATEGORY_ICONS[tx.category] || '💰'}
            </div>
            <div className="tx-info">
                <div className="tx-title">{tx.title}</div>
                <div className="tx-meta">
                    {tx.category}
                    {tx.recurring && (
                        <span className="tx-badge recurring" style={{ marginLeft: 8 }}>🔁 recurring</span>
                    )}
                </div>
            </div>
            <div>
                <div className={`tx-amount ${tx.type}`}>
                    {tx.type === 'income' ? '+' : '−'}{formatINR(tx.amount)}
                </div>
                <div className="tx-date">{formatDate(tx.date)}</div>
            </div>
            {(onDelete || onEdit) && (
                <div className="tx-actions">
                    {onEdit && (
                        <button className="btn-icon edit" id={`edit-tx-${tx.id}`} onClick={() => onEdit(tx)} title="Edit">
                            <MdEdit />
                        </button>
                    )}
                    {onDelete && (
                        <button className="btn-icon" id={`delete-tx-${tx.id}`} onClick={() => onDelete(tx.id)} title="Delete">
                            <MdDelete />
                        </button>
                    )}
                </div>
            )}
        </motion.div>
    )
}
