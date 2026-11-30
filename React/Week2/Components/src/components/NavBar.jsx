import { NavLink } from 'react-router-dom'
export const NavBar = () => {
    const linkClass = ({ isActive }) =>
    isActive ? "text-blue-400 font-semibold" : "hover:text-slate-300";
    return (
        <nav className="bg-slate-900 text-white px-8 py-4 flex gap-6">
            <NavLink to="/" className={linkClass} end>Home</NavLink>
            <NavLink to="/about" className={linkClass}>About</NavLink>
            <NavLink to="/contact" className={linkClass}>Contact</NavLink>
            <NavLink to="/login" className={linkClass}>Login</NavLink>
            <NavLink to="/register" className={linkClass}>Register</NavLink>
        </nav>
    )
}
