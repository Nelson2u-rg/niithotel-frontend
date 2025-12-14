import React, { useState } from 'react'
import { apiCall, API_ENDPOINTS } from '../../config/api'
import './RoomService.css'

const RoomService = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [formData, setFormData] = useState({
    room_number: '',
    items: '',
    total_amount: '',
    delivery_time: '',
    special_instructions: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    if (!formData.room_number || !formData.items || !formData.total_amount) {
      setError('Room number, items, and total amount are required')
      setLoading(false)
      return
    }

    if (parseFloat(formData.total_amount) <= 0) {
      setError('Total amount must be greater than 0')
      setLoading(false)
      return
    }

    try {
      const response = await apiCall(API_ENDPOINTS.ROOM_SERVICE.CREATE, {
        method: 'POST',
        body: JSON.stringify({
          action: 'create',
          ...formData,
          total_amount: parseFloat(formData.total_amount)
        })
      })

      if (response.success) {
        setSuccess('Room service order placed successfully!')
        setFormData({
          room_number: '',
          items: '',
          total_amount: '',
          delivery_time: '',
          special_instructions: ''
        })
      } else {
        setError(response.message || 'Order failed')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className='roomservice-section'>
      <div className='container'>
        <div className='roomservice-box'>
          <h2>Order Room Service</h2>
          <p>Order delicious meals and beverages directly to your room.</p>
          
          {error && <div className='alert error'>{error}</div>}
          {success && <div className='alert success'>{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className='form-group'>
              <label>Room Number *</label>
              <input 
                type='text' 
                name='room_number' 
                value={formData.room_number} 
                onChange={handleChange}
                placeholder='e.g., 101'
                required
                disabled={loading}
              />
            </div>

            <div className='form-group'>
              <label>Items Ordered *</label>
              <textarea 
                name='items' 
                value={formData.items} 
                onChange={handleChange}
                rows='4'
                placeholder='e.g., 2x Burger, 1x Fries, 2x Soft Drinks'
                required
                disabled={loading}
              />
            </div>

            <div className='form-row'>
              <div className='form-group'>
                <label>Total Amount (₦) *</label>
                <input 
                  type='number' 
                  name='total_amount' 
                  value={formData.total_amount} 
                  onChange={handleChange}
                  step='0.01'
                  min='0'
                  placeholder='0.00'
                  required
                  disabled={loading}
                />
              </div>

              <div className='form-group'>
                <label>Preferred Delivery Time</label>
                <input 
                  type='datetime-local' 
                  name='delivery_time' 
                  value={formData.delivery_time} 
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>

            <div className='form-group'>
              <label>Special Instructions</label>
              <textarea 
                name='special_instructions' 
                value={formData.special_instructions} 
                onChange={handleChange}
                rows='3'
                placeholder='Any special instructions for preparation or delivery...'
                disabled={loading}
              />
            </div>

            <button type='submit' className='primary-btn' disabled={loading}>
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default RoomService

