import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL
export const api = axios.create({ baseURL })

const TOKEN_KEY = 'ed_token'

export function setToken(token){
    if(token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
    api.defaults.headers.common['Authorization'] = token ? `Bearer ${token}` : ''
}

export function getToken(){
    return localStorage.getItem(TOKEN_KEY)
}

// init au chargement
setToken(getToken() || null)