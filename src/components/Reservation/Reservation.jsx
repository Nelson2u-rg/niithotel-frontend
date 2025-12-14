import React, { useState, useEffect } from 'react'
import { apiCall, API_ENDPOINTS } from '../../config/api'
import './Reservation.css'

const Reservation = () => {
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [formData, setFormData] = useState({
    room_id: '',
    check_in: '',
    check_out: '',
    guests: 1,
    special_requests: '',
    hold_until: ''
  })

  useEffect(() => {
    loadRooms()
    
    // Check for URL parameters from home page form
    const params = new URLSearchParams(window.location.search)
    const checkIn = params.get('check_in')
    const checkOut = params.get('check_out')
    const guests = params.get('guests')
    
    if (checkIn && checkOut) {
      setFormData(prev => ({
        ...prev,
        check_in: checkIn,
        check_out: checkOut,
        guests: guests ? parseInt(guests) : 1
      }))
    }
  }, [])

  const loadRooms = async () => {
    try {
      const response = await apiCall(API_ENDPOINTS.ROOMS.LIST)
      if (response.success) {
        setRooms(response.data || [])
        if (!response.data || response.data.length === 0) {
          setError('No rooms available at the moment.')
        }
      } else {
        setError(response.message || 'Failed to load rooms. Please refresh the page.')
      }
    } catch (err) {
      setError('Failed to load rooms. Please check your connection and ensure the backend is running.')
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    
    if (!formData.check_in || !formData.check_out) {
      setError('Please fill in check-in and check-out dates')
      return
    }
    
    if (!formData.room_id) {
      setError('Please select a room')
      return
    }
    
    setLoading(true)

    try {
      const response = await apiCall(API_ENDPOINTS.RESERVATIONS.CREATE, {
        method: 'POST',
        body: JSON.stringify({
          action: 'create',
          ...formData
        })
      })

      if (response.success) {
        setSuccess(`Reservation created successfully! Total: ₦${response.data.total_amount}. You can pay later.`)
        setFormData({
          room_id: '',
          check_in: '',
          check_out: '',
          guests: 1,
          special_requests: '',
          hold_until: ''
        })
      } else {
        setError(response.message || 'Reservation failed')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const selectedRoom = rooms.find(r => r.room_id == formData.room_id)
  const nights = formData.check_in && formData.check_out 
    ? Math.ceil((new Date(formData.check_out) - new Date(formData.check_in)) / (1000 * 60 * 60 * 24))
    : 0
  const totalAmount = selectedRoom && nights > 0 ? selectedRoom.price_per_night * nights : 0

  return (
    <section className='reservation-section'>
      <div className='container'>
        <div className='reservation-box'>
          <h2>Room Reservation</h2>
          <p>Reserve your room now and pay later. Your reservation will be held for 24 hours.</p>
          
          {error && <div className='alert error'>{error}</div>}
          {success && <div className='alert success'>{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className='form-group'>
              <label>Select Room *</label>
              <select 
                name='room_id' 
                value={formData.room_id} 
                onChange={handleChange}
                required
                disabled={loading}
              >
                <option value=''>Choose a room</option>
                {rooms.map(room => (
                  <option key={room.room_id} value={room.room_id}>
                    {room.room_number} - {room.room_type} (₦{room.price_per_night}/night)
                  </option>
                ))}
              </select>
            </div>

            <div className='form-row'>
              <div className='form-group'>
                <label>Check-in Date *</label>
                <input 
                  type='date' 
                  name='check_in' 
                  value={formData.check_in} 
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  disabled={loading}
                />
              </div>

              <div className='form-group'>
                <label>Check-out Date *</label>
                <input 
                  type='date' 
                  name='check_out' 
                  value={formData.check_out} 
                  onChange={handleChange}
                  min={formData.check_in || new Date().toISOString().split('T')[0]}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className='form-group'>
              <label>Number of Guests *</label>
              <input 
                type='number' 
                name='guests' 
                value={formData.guests} 
                onChange={handleChange}
                min='1'
                max={selectedRoom?.max_occupancy || 4}
                required
                disabled={loading}
              />
            </div>

            <div className='form-group'>
              <label>Special Requests</label>
              <textarea 
                name='special_requests' 
                value={formData.special_requests} 
                onChange={handleChange}
                rows='4'
                placeholder='Any special requests or preferences...'
                disabled={loading}
              />
            </div>

            {selectedRoom && nights > 0 && (
              <div className='price-summary'>
                <p><strong>Room:</strong> {selectedRoom.room_type} - Room {selectedRoom.room_number}</p>
                <p><strong>Nights:</strong> {nights}</p>
                <p><strong>Price per night:</strong> ₦{selectedRoom.price_per_night}</p>
                <p className='total'><strong>Total Amount:</strong> ₦{totalAmount.toFixed(2)}</p>
                <p className='hold-notice'>💡 This reservation will be held without payment. You can pay later to confirm.</p>
              </div>
            )}

            <button type='submit' className='primary-btn' disabled={loading}>
              {loading ? 'Processing...' : 'Reserve Now (Pay Later)'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Reservation

