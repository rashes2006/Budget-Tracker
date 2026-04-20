import { NavLink } from 'react-router-dom'
import {
    MdDashboard, MdReceiptLong, MdAddCircleOutline,
    MdAccountBalance, MdBarChart,
} from 'react-icons/md'

const links = [
    { to: '/dashboard', label: 'Dashboard', icon: <MdDashboard /> },
    { to: '/transactions', label: 'Transactions', icon: <MdReceiptLong /> },
    { to: '/transactions/new', label: 'Add', icon: <MdAddCircleOutline /> },
    { to: '/budget', label: 'Budget', icon: <MdAccountBalance /> },
    { to: '/analytics', label: 'Analytics', icon: <MdBarChart /> },
]

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <div className="logo-icon">💸</div>
                <span>FinTrack</span>
            </div>
            <nav className="sidebar-nav">
                {links.map(({ to, label, icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        id={`nav-${label.toLowerCase().replace(/\s+/g, '-')}`}
                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                    >
                        <span className="nav-icon">{icon}</span>
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="sidebar-footer">FinTrack v1.0</div>
        </aside>
    )
}
