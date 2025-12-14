import React, { useState } from 'react'
import { apiCall, API_ENDPOINTS } from '../../config/api'
import './Spa.css'

const Spa = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [formData, setFormData] = useState({
    service_type: '',
    booking_date: '',
    booking_time: '',
    duration: 60,
    guests: 1,
    total_amount: '',
    special_requests: ''
  })

  const spaServices = [
    { name: 'Swedish Massage', price: 80000, duration: 60 },
    { name: 'Deep Tissue Massage', price: 100000, duration: 60 },
    { name: 'Hot Stone Massage', price: 120000, duration: 90 },
    { name: 'Aromatherapy', price: 90000, duration: 60 },
    { name: 'Facial Treatment', price: 75000, duration: 60 },
    { name: 'Body Scrub', price: 85000, duration: 45 },
    { name: 'Couples Massage', price: 180000, duration: 90 }
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => {
      const updated = {
        ...prev,
        [name]: name === 'duration' || name === 'guests' ? parseInt(value) : value
      }
      
      // Auto-calculate price when service is selected
      if (name === 'service_type') {
        const service = spaServices.find(s => s.name === value)
        if (service) {
          updated.duration = service.duration
          updated.total_amount = (service.price * updated.guests).toFixed(2)
        }
      }
      
      // Recalculate price when guests change
      if (name === 'guests') {
        const service = spaServices.find(s => s.name === updated.service_type)
        if (service) {
          updated.total_amount = (service.price * parseInt(value)).toFixed(2)
        }
      }
      
      return updated
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    if (!formData.service_type || !formData.booking_date || !formData.booking_time || !formData.total_amount) {
      setError('Please fill in all required fields')
      setLoading(false)
      return
    }

    if (parseFloat(formData.total_amount) <= 0) {
      setError('Total amount must be greater than 0')
      setLoading(false)
      return
    }

    try {
      const response = await apiCall(API_ENDPOINTS.SPA.CREATE, {
        method: 'POST',
        body: JSON.stringify({
          action: 'create',
          ...formData,
          total_amount: parseFloat(formData.total_amount)
        })
      })

      if (response.success) {
        setSuccess('Spa session booked successfully!')
        setFormData({
          service_type: '',
          booking_date: '',
          booking_time: '',
          duration: 60,
          guests: 1,
          total_amount: '',
          special_requests: ''
        })
      } else {
        setError(response.message || 'Booking failed')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className='spa-section'>
      <div className='container'>
        <div className='spa-box'>
          <h2>Book Spa Session</h2>
          <p>Relax and rejuvenate with our premium spa services.</p>
          
          {error && <div className='alert error'>{error}</div>}
          {success && <div className='alert success'>{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className='form-group'>
              <label>Service Type *</label>
              <select 
                name='service_type' 
                value={formData.service_type} 
                onChange={handleChange}
                required
                disabled={loading}
              >
                <option value=''>Select a service</option>
                {spaServices.map(service => (
                  <option key={service.name} value={service.name}>
                    {service.name} - ₦{service.price.toLocaleString()} ({service.duration} min)
                  </option>
                ))}
              </select>
            </div>

            <div className='form-row'>
              <div className='form-group'>
                <label>Booking Date *</label>
                <input 
                  type='date' 
                  name='booking_date' 
                  value={formData.booking_date} 
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  disabled={loading}
                />
              </div>

              <div className='form-group'>
                <label>Booking Time *</label>
                <input 
                  type='time' 
                  name='booking_time' 
                  value={formData.booking_time} 
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className='form-row'>
              <div className='form-group'>
                <label>Duration (minutes)</label>
                <input 
                  type='number' 
                  name='duration' 
                  value={formData.duration} 
                  onChange={handleChange}
                  min='30'
                  step='15'
                  disabled={loading}
                />
              </div>

              <div className='form-group'>
                <label>Number of Guests</label>
                <input 
                  type='number' 
                  name='guests' 
                  value={formData.guests} 
                  onChange={handleChange}
                  min='1'
                  max='2'
                  disabled={loading}
                />
              </div>
            </div>

            <div className='form-group'>
              <label>Total Amount (₦)</label>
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
              <label>Special Requests</label>
              <textarea 
                name='special_requests' 
                value={formData.special_requests} 
                onChange={handleChange}
                rows='3'
                placeholder='Any special requests or preferences...'
                disabled={loading}
              />
            </div>

            <button type='submit' className='primary-btn' disabled={loading}>
              {loading ? 'Booking...' : 'Book Session'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Spa

