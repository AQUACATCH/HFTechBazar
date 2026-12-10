import React from 'react'
import { useContext } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { UserContext } from '../Context/UserContext'
import { CgProfile } from "react-icons/cg";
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
  const [failedUrl, setFailedUrl] = useState(null)
  const imgError = !!user?.photoURL && failedUrl === user.photoURL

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
              className='px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 cursor-pointer'
            >
              <p
                onMouseOver={() => setHover(true)}
                onMouseOut={() => setHover(false)}
                onClick={handleLogout}
                className='text-slate-400 hover:text-slate-100'>{hover ? "Kijelentkezés" : user?.displayName}</p>
              <NavLink to='/profile'>
                {user?.photoURL && !imgError ? (
                  <img
                    className='rounded-full w-8 h-8 object-cover transition-transform duration-200 ease-out hover:scale-125'
                    src={user.photoURL}
                    alt="Profilkép"
                    referrerPolicy="no-referrer"
                    onError={() => setFailedUrl(user.photoURL)}
                  />
                ) : (
                  <CgProfile className='w-8 h-8 text-slate-400 transition-transform duration-200 ease-out hover:scale-125 hover:text-slate-100' />
                )}
              </NavLink>
            </div>
          ) : (
            <NavLink to="/login" className={navLinkClass}>Bejelentkezés</NavLink>
          )}
        </nav>

      </div>
    </header>
  )
}
