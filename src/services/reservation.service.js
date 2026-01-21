import api from '../api/axios'

export const getReservations = async () => {
  const response = await api.get('/reservations')
  console.log('API RESPONSE:', response.data)
  return response.data
}
