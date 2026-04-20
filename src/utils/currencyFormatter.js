export const CATEGORIES = [
    'Food', 'Travel', 'Rent', 'Shopping', 'Entertainment',
    'Health', 'Utilities', 'Subscriptions', 'Salary', 'Freelance',
    'Investment', 'Other',
]

export const CATEGORY_ICONS = {
    Food: '🍔', Travel: '✈️', Rent: '🏠', Shopping: '🛍️',
    Entertainment: '🎬', Health: '💊', Utilities: '⚡', Subscriptions: '📺',
    Salary: '💼', Freelance: '💻', Investment: '📈', Other: '💰',
}

export const formatINR = (amount) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

export const formatDate = (dateStr) => {
    try {
        return new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    } catch { return dateStr }
}
