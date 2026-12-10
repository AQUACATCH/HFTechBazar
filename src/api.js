import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { db } from "./firebase";
import { deleteImage } from "./cloudinaryUtils";

export const updateAvatar = async (uid, public_id) => {
    let oldPublicId = null
    try {
        const docRef = doc(db, "avatars", uid)
        const docSnap = await getDoc(docRef)
        if (!docSnap.exists()) {
            await setDoc(docRef, { uid, public_id })
        } else {
            oldPublicId = docSnap.data().public_id
            await updateDoc(docRef, { public_id })
        }
        if (oldPublicId && oldPublicId !== public_id) await deleteImage(oldPublicId)
    } catch (error) {
        console.error("Avatar frissítési hiba:", error)
        throw error
    }
}

export const deleteAvatar = async (uid) => {
    try {
        const docRef = doc(db, "avatars", uid)
        const docSnap = await getDoc(docRef)
        // Ha nincs dokumentum -> nincs teendő
        if (!docSnap.exists()) return
        const publicId = docSnap.data().public_id
        await deleteImage(publicId)
        await deleteDoc(docRef)
    } catch (error) {
        console.error("Avatar törlési hiba:", error)
        throw error
    }
}

export const updateUserPhoto = async (uid, photoURL) => {
    try {
        await updateDoc(doc(db, "users", uid), { photoURL })
    } catch (error) {
        console.log("users dokumentum frissítése nem sikerült:", error)
    }
}

export const deleteUserDoc = async (uid) => {
    try {
        await deleteDoc(doc(db, "users", uid))
    } catch (error) {
        console.log("users dokumentum törlése nem sikerült:", error)
    }
}

export const getCategories = async () => {
    try {
        const result = await getDocs(collection(db, "categories"))
        if(!result.empty){
            const categlist = result.docs.map(doc => ({id: doc.id, ...doc.data()}))
            return categlist
        }
    } catch (error) {
        console.log(error.code);
        console.log(error.message)
        
    }
}

export const getConditions = async () => {
    try {
        const result = await getDocs(collection(db, "conditions"))
        if(!result.empty){
            const conditionslist = result.docs.map(doc => ({id: doc.id, ...doc.data()}))
            return conditionslist
        }
    } catch (error) {
        console.log(error.code);
        console.log(error.message)
        
    }
}

export const saveUser = async (user)=> {
    try {
        const userRef = doc(db, "users", user.uid)
        const userDoc = await getDoc(userRef)
        if(!userDoc.exists()){
            await setDoc(doc(db, "users", user.uid),{
                name: user.displayName,
                email: user.email,
                photoURL: user.photoURL,
                role: "user",
                createdAt: serverTimestamp()
            })
        }
        return true
    } catch (error) {
        console.log(error);
        
    }
}

export const addProduct = async (product) => {
    try {
        const docRef= await addDoc(collection(db, "products"), {...product, createdAt: serverTimestamp()})
        return docRef
    } catch (error) {
        console.log(error)
        throw error
    }
}