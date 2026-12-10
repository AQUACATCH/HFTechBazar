import { deleteUser, GoogleAuthProvider, onAuthStateChanged, reauthenticateWithPopup, signOut, updateProfile } from 'firebase/auth'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import { auth } from '../firebase'
import { uploadImage } from '../cloudinaryUtils'
import { deleteAvatar, deleteUserDoc, updateAvatar, updateUserPhoto } from '../api'

export const UserContext = createContext()

export const UserContextProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentuser) => setUser(currentuser))

        return () => unsubscribe()
    }, [])

    const logoutUser = async () => {
        await signOut(auth)
    }

    const updateUser = async (file) => {
        const uploadresult = await uploadImage(file)
        if (!uploadresult?.url) throw new Error('A kép feltöltése nem sikerült!')

        await updateProfile(auth.currentUser, { photoURL: uploadresult.url })
        await updateAvatar(auth.currentUser.uid, uploadresult.public_id)
        await updateUserPhoto(auth.currentUser.uid, uploadresult.url)

        setUser({ ...auth.currentUser })
    }

    const reauthenticate = async (current) => {
        const provider = new GoogleAuthProvider()
        provider.setCustomParameters({ login_hint: current.email })
        await reauthenticateWithPopup(current, provider)
    }

    const deleteAccount = async () => {
        const current = auth.currentUser
        try {
            const lastSignIn = new Date(current.metadata.lastSignInTime).getTime()
            if (Date.now() - lastSignIn > 5 * 60 * 1000) await reauthenticate(current)

            try {
                await deleteAvatar(current.uid)
            } catch (error) {
                console.log('Avatar törlése nem sikerült:', error)
            }
            await deleteUserDoc(current.uid)

            try {
                await deleteUser(current)
            } catch (error) {
                if (error.code !== 'auth/requires-recent-login') throw error
                await reauthenticate(current)
                await deleteUser(current)
            }
        } catch (error) {
            console.log('Fiók törlési hiba:', error)
            if (error.code === 'auth/popup-closed-by-user' || error.code === 'auth/cancelled-popup-request')
                throw new Error('A bejelentkezés megszakadt, a fiók nem lett törölve.')
            if (error.code === 'auth/user-mismatch')
                throw new Error('Másik Google-fiókot választottál, a fiók nem lett törölve.')
            if (error.code === 'auth/popup-blocked')
                throw new Error('A böngésző letiltotta a felugró ablakot, engedélyezd és próbáld újra.')
            throw new Error('A fiók törlése nem sikerült!')
        }
    }

    return (
        <UserContext.Provider value={{ user, logoutUser, isLoggedIn: !!user, updateUser, deleteAccount }}>
            {children}
        </UserContext.Provider>
    )
}
