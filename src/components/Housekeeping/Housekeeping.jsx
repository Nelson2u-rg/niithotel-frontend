import React, { useState } from 'react'
import { apiCall, API_ENDPOINTS } from '../../config/api'
import './Housekeeping.css'

const Housekeeping = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [formData, setFormData] = useState({
    room_number: '',
    request_type: 'cleaning',
    description: '',
    priority: 'medium'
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

    if (!formData.room_number) {
      setError('Room number is required')
      setLoading(false)
      return
    }

    try {
      const response = await apiCall(API_ENDPOINTS.HOUSEKEEPING.CREATE, {
        method: 'POST',
        body: JSON.stringify({
          action: 'create',
          ...formData
        })
      })

      if (response.success) {
        setSuccess('Housekeeping request submitted successfully!')
        setFormData({
          room_number: '',
          request_type: 'cleaning',
          description: '',
          priority: 'medium'
        })
      } else {
        setError(response.message || 'Request failed')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className='housekeeping-section'>
      <div className='container'>
        <div className='housekeeping-box'>
          <h2>Request Housekeeping</h2>
          <p>Need assistance with your room? Request housekeeping services.</p>
          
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

            <div className='form-row'>
              <div className='form-group'>
                <label>Request Type *</label>
                <select 
                  name='request_type' 
                  value={formData.request_type} 
                  onChange={handleChange}
                  required
                  disabled={loading}
                >
                  <option value='cleaning'>Room Cleaning</option>
                  <option value='towels'>Fresh Towels</option>
                  <option value='toiletries'>Toiletries</option>
                  <option value='other'>Other</option>
                </select>
              </div>

              <div className='form-group'>
                <label>Priority *</label>
                <select 
                  name='priority' 
                  value={formData.priority} 
                  onChange={handleChange}
                  required
                  disabled={loading}
                >
                  <option value='low'>Low</option>
                  <option value='medium'>Medium</option>
                  <option value='high'>High</option>
                </select>
              </div>
            </div>

            <div className='form-group'>
              <label>Description</label>
              <textarea 
                name='description' 
                value={formData.description} 
                onChange={handleChange}
                rows='4'
                placeholder='Please provide details about your request...'
                disabled={loading}
              />
            </div>

            <button type='submit' className='primary-btn' disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Housekeeping

