import React from 'react'
import { useContext } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { UserContext } from '../Context/UserContext'
import { useState } from 'react'

export const Header = () => {
  const navigate = useNavigate()
  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive
      ? "bg-slate-800 text-sky-400"
      : "text-slate-400 hover:text-slate-100"
    }`

  const { user, logoutUser, isLoggedIn } = useContext(UserContext)
  const [hover, setHover] = useState(false)

  const handleLogout = () => {
    logoutUser()
    navigate('/')
  }

  return (
    <header className="border-b border-slate-800 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        <NavLink to="/" className="text-xl font-bold">
          Tech<span className="text-sky-400">Bazar</span>
        </NavLink>

        <nav className="flex items-center gap-2">
          <NavLink to="/" end className={navLinkClass}>Kezdőlap</NavLink>
          <NavLink to="/products" className={navLinkClass}>Termékek</NavLink>
          {isLoggedIn && <NavLink to="/addproduct" className={navLinkClass}>Hirdetés</NavLink>}
          {isLoggedIn ? (
            <div
              className={navLinkClass + ' flex items-center gap-2 cursor-pointer'}
            >
              <p
                onMouseOver={() => setHover(true)}
                onMouseOut={() => setHover(false)}
                onClick={handleLogout}
                className='text-slate-400 hover:text-slate-100'>{hover ? "Kijelentkezés" : user?.displayName}</p>
              <img className='rounded-full w-[2rem]' src={user?.photoURL} alt="" />
            </div>
          ) : (
            <NavLink to="/login" className={navLinkClass}>Bejelentkezés</NavLink>
          )}
        </nav>

      </div>
    </header>
  )
}
