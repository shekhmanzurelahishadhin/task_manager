import axios from 'axios'

const http = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 10000,
})

http.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg =
      err.response?.data?.message ||
      err.message ||
      'Network error. Is the backend running?'
    return Promise.reject(new Error(msg))
  }
)

export const getTasks   = (params = {}) => http.get('/tasks', { params })
export const getStats   = ()            => http.get('/tasks/stats')
export const createTask = (data)        => http.post('/tasks', data)
export const getTask    = (id)          => http.get(`/tasks/${id}`)
export const updateTask = (id, data)    => http.put(`/tasks/${id}`, data)
export const deleteTask = (id)          => http.delete(`/tasks/${id}`)
export const toggleTask = (id)          => http.patch(`/tasks/${id}/toggle`)

export default http
