import axios from "axios";
import imageCompression from "browser-image-compression";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api/"

export const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onload = () => resolve(reader.result)
        reader.onerror = (error) => reject(error)
    })
}

export const uploadImage = async (file) => {
    try {
        const compressed = await imageCompression(file, { maxSizeMB: 1, maxWidthOrHeight: 800, useWebWorker: true })
        const base64 = await convertToBase64(compressed)
        const resp = await axios.post(API_URL + "uploadImage", { image: base64 })
        return resp.data // { serverMsg, url, public_id }
    } catch (error) {
        console.log("Upload failed:", error)
        return null
    }
}

export const deleteImage = async (public_id) => {
    try {
        const resp = await axios.post(API_URL + "deleteImage", { public_id })
        return resp.data
    } catch (error) {
        console.log("A fotó törlése nem sikerült...", error)
        return { serverMsg: "Kép törlése sikertelen" }
    }
}
