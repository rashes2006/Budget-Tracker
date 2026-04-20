import axios from 'axios'

// Free currency exchange API
const EXCHANGE_BASE = 'https://api.frankfurter.app'

export const getExchangeRates = async (base = 'INR') => {
    const resp = await axios.get(`${EXCHANGE_BASE}/latest?from=${base}`)
    return resp.data
}

// Financial News via GNews (public, limited)
const NEWS_BASE = 'https://gnews.io/api/v4'

export const getFinancialNews = async (apiKey) => {
    if (!apiKey) return { articles: [] }
    const resp = await axios.get(`${NEWS_BASE}/search`, {
        params: { q: 'personal finance', token: apiKey, lang: 'en', max: 5 }
    })
    return resp.data
}
