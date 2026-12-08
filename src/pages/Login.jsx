import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import React from 'react'
import { auth } from '../firebase'
import { useNavigate } from 'react-router'
import { saveUser } from '../api'

export const Login = () => {
    const provider = new GoogleAuthProvider()
    const navigate = useNavigate()
    const handleLogin = async () => {
        try {
            const result = await signInWithPopup(auth, provider)
            const success = await saveUser(result.user)
            if(success) {
                navigate("/")
            }
        } catch (error) {
            console.log("Bejelentkezési Probléma:"+ error)
            
        }
    }
  
    return (
    <div className="max-w-sm mx-auto mt-12 p-6 rounded-lg border border-slate-800 bg-slate-900">
      <h1 className="text-2xl font-bold mb-6">Bejelentkezés</h1>

      <form className="flex flex-col gap-4" onSubmit={e => e.preventDefault()}>
        <label className="flex flex-col gap-1">
          <span className="text-sm text-slate-400">E-mail</span>
          <input
            type="email"
            placeholder="pelda@email.hu"
            className="px-3 py-2 rounded-md bg-slate-950 border border-slate-700 outline-none focus:border-sky-500"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm text-slate-400">Jelszó</span>
          <input
            type="password"
            placeholder="••••••••"
            className="px-3 py-2 rounded-md bg-slate-950 border border-slate-700 outline-none focus:border-sky-500"
          />
        </label>

        <button type="submit" className="mt-2 py-2 rounded-md bg-sky-500 text-slate-950 font-semibold hover:bg-sky-400">
          Bejelentkezés
        </button>
      </form>

      <div className="flex items-center gap-3 my-6">
        <div className="flex-1 h-px bg-slate-800" />
        <span className="text-xs text-slate-500">vagy</span>
        <div className="flex-1 h-px bg-slate-800" />
      </div>

      <button
        type="button"
        onClick={handleLogin}
        className="w-full flex items-center justify-center gap-3 py-2 rounded-md bg-white text-slate-900 font-semibold hover:bg-slate-200"
      >
        <svg className="w-5 h-5" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
        </svg>
        Bejelentkezés Google-fiókkal
      </button>
    </div>
  )
}
