import axios from "axios"

export const api = axios.create({
    baseURL: "https://waggle-survive-babble.ngrok-free.dev"
})

