import React, { useContext, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { CgProfile } from 'react-icons/cg'
import { FiAlertTriangle, FiCamera, FiLoader, FiMail, FiTrash2, FiUser } from 'react-icons/fi'
import { UserContext } from '../Context/UserContext'
import { Notification } from '../components/Notification'

export const Profile = () => {
  const { user, updateUser, deleteAccount } = useContext(UserContext)
  const navigate = useNavigate()
  const inputRef = useRef(null)

  const [loading, setLoading] = useState(false)
  const [notification, setNotification] = useState(null)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const notify = (type, message) =>
    setNotification((prev) => ({ id: (prev?.id ?? 0) + 1, type, message }))

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setLoading(true)
    try {
      await updateUser(file)
      notify('success', 'Sikeres profil módosítás!')
    } catch (err) {
      console.error('Hiba a profil frissítés során:', err)
      notify('error', err.message)
    } finally {
      setLoading(false)
      e.target.value = ''
    }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await deleteAccount()
      navigate('/')
    } catch (err) {
      notify('error', err.message)
      setDeleting(false)
      setConfirmOpen(false)
    }
  }

  if (!user) return null

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      {notification && (
        <Notification
          key={notification.id}
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}

      <div className="mb-2 text-center">
        <h1 className="text-3xl font-bold">Profil <span className="text-sky-400">módosítása</span></h1>
      </div>
      
      <section className="p-6 sm:p-8 rounded-xl border border-slate-800 bg-slate-900 shadow-xl shadow-black/20 flex flex-col sm:flex-row items-center gap-6">
        <div className="relative shrink-0">
          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt="Profilkép"
              referrerPolicy="no-referrer"
              className="w-28 h-28 rounded-full object-cover ring-4 ring-slate-800"
            />
          ) : (
            <CgProfile className="w-28 h-28 text-slate-600" />
          )}

          <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          <button
            type="button"
            onClick={() => inputRef.current.click()}
            disabled={loading}
            className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-sky-500 text-slate-950 flex items-center justify-center hover:bg-sky-400 transition cursor-pointer shadow-lg shadow-black/40 disabled:opacity-70"
            aria-label="Profilkép cseréje"
          >
            {loading ? <FiLoader className="animate-spin" /> : <FiCamera />}
          </button>
        </div>

        <div className="flex flex-col gap-2 text-center sm:text-left min-w-0">
          <p className="flex items-center justify-center sm:justify-start gap-2 text-xl font-semibold">
            <FiUser className="text-sky-400 shrink-0" />
            <span className="truncate">{user.displayName}</span>
          </p>
          <p className="flex items-center justify-center sm:justify-start gap-2 text-slate-400">
            <FiMail className="text-sky-400 shrink-0" />
            <span className="truncate">{user.email}</span>
          </p>
        </div>
      </section>

      {/* Fiók törlése */}
      <section className="p-6 sm:p-8 rounded-xl border border-red-500/30 bg-slate-900 shadow-xl shadow-black/20 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <h2 className="flex items-center gap-2 font-semibold text-red-400">
            <FiAlertTriangle /> Fiók törlése
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            A fiókod és a profilképed véglegesen törlődik.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-red-500 text-slate-950 font-semibold hover:bg-red-400 active:scale-[0.98] transition cursor-pointer"
        >
          <FiTrash2 /> Fiók törlése
        </button>
      </section>

      {/* Megerősítő modal */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => !deleting && setConfirmOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md p-6 rounded-xl border border-red-500/40 bg-slate-900 shadow-xl shadow-black/40 flex flex-col gap-5"
          >
            <div className="flex items-start gap-3">
              <FiAlertTriangle className="mt-0.5 shrink-0 text-2xl text-red-400" />
              <div>
                <h3 className="text-lg font-semibold">Biztosan törölni szeretnéd a fiókodat?</h3>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                disabled={deleting}
                className="px-5 py-2.5 rounded-lg border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-slate-100 transition cursor-pointer disabled:opacity-50"
              >
                Mégse
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-red-500 text-slate-950 font-semibold hover:bg-red-400 active:scale-[0.98] transition cursor-pointer disabled:opacity-50"
              >
                {deleting ? <FiLoader className="animate-spin" /> : <FiTrash2 />}
                {deleting ? 'Törlés...' : 'Végleges törlés'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
