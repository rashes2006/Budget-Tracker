import { MdSearch } from 'react-icons/md'
import { CATEGORIES } from '../utils/currencyFormatter'

export default function Filters({
    search, setSearch,
    filterCategory, setFilterCategory,
    filterType, setFilterType,
    filterStartDate, setFilterStartDate,
    filterEndDate, setFilterEndDate,
    sortBy, setSortBy,
    sortDir, setSortDir,
}) {
    return (
        <div className="toolbar">
            <div className="search-box">
                <MdSearch className="search-icon" />
                <input
                    id="search-input"
                    type="text"
                    placeholder="Search by title or notes…"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            <select id="filter-type" value={filterType} onChange={e => setFilterType(e.target.value)}>
                <option value="all">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
            </select>

            <select id="filter-category" value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
                <option value="all">All Categories</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <input
                id="filter-start-date"
                type="date"
                value={filterStartDate}
                onChange={e => setFilterStartDate(e.target.value)}
                className="form-input"
                style={{ maxWidth: 150 }}
                title="From date"
            />
            <input
                id="filter-end-date"
                type="date"
                value={filterEndDate}
                onChange={e => setFilterEndDate(e.target.value)}
                className="form-input"
                style={{ maxWidth: 150 }}
                title="To date"
            />

            <select id="sort-by" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="date">Sort: Date</option>
                <option value="amount">Sort: Amount</option>
                <option value="category">Sort: Category</option>
            </select>

            <select id="sort-dir" value={sortDir} onChange={e => setSortDir(e.target.value)}>
                <option value="desc">↓ Desc</option>
                <option value="asc">↑ Asc</option>
            </select>
        </div>
    )
}
