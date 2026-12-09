import { addDoc, collection, doc, getDoc, getDocs, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "./firebase";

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
        throw error // továbbdobjuk, hogy az AddProduct hiba-értesítést tudjon mutatni
    }
}