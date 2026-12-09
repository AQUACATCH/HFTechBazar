import React, { useEffect, useRef, useState } from 'react'
import { FiCheckCircle, FiAlertCircle, FiX } from 'react-icons/fi'

const styles = {
  success: {
    icon: FiCheckCircle,
    box: 'border-emerald-500/40',
    iconColor: 'text-emerald-400',
    bar: 'bg-emerald-400',
  },
  error: {
    icon: FiAlertCircle,
    box: 'border-red-500/40',
    iconColor: 'text-red-400',
    bar: 'bg-red-400',
  },
}

const ANIMATION_MS = 300

// Felugró értesítés, ami `duration` ms után magától eltűnik.
// Használat: {notif && <Notification key={notif.id} {...notif} onClose={() => setNotif(null)} />}
export const Notification = ({ message, type = 'success', duration = 3000, onClose }) => {
  const [visible, setVisible] = useState(false)
  const [started, setStarted] = useState(false) // a fogyó csíkhoz
  // ref-ben tartjuk az onClose-t, így ha a szülő újrarenderel, nem indul újra az időzítő
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])
  const { icon: Icon, box, iconColor, bar } = styles[type] ?? styles.success

  useEffect(() => {
    // következő frame-ben bekapcsoljuk, hogy a beúszó animáció lefusson
    const showTimer = setTimeout(() => {
      setVisible(true)
      setStarted(true)
    }, 10)
    const hideTimer = setTimeout(() => setVisible(false), duration)
    const closeTimer = setTimeout(() => onCloseRef.current?.(), duration + ANIMATION_MS)
    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
      clearTimeout(closeTimer)
    }
  }, [duration])

  const handleClose = () => {
    setVisible(false)
    setTimeout(() => onCloseRef.current?.(), ANIMATION_MS)
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed top-5 right-5 z-50 w-80 max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-xl border bg-slate-900 shadow-xl shadow-black/40 transition-all duration-300 ease-out ${box} ${
        visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
      }`}
    >
      <div className="flex items-start gap-3 p-4">
        <Icon className={`mt-0.5 shrink-0 text-xl ${iconColor}`} />
        <p className="flex-1 text-sm text-slate-200">{message}</p>
        <button
          type="button"
          onClick={handleClose}
          className="shrink-0 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
          aria-label="Bezárás"
        >
          <FiX />
        </button>
      </div>
      {/* fogyó csík, ami mutatja mennyi idő van még hátra */}
      <div
        className={`h-1 ${bar} transition-[width] ease-linear`}
        style={{ width: started ? '0%' : '100%', transitionDuration: `${duration}ms` }}
      />
    </div>
  )
}
