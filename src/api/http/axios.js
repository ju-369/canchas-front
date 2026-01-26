import axios from 'axios'

const api = axios.create({
    baseURL: 'http://proyecto-canchas.test/api',
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    }
})

export default api
