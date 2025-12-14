
import './Design.css' 

import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { apiCall, API_ENDPOINTS } from "../../config/api"

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submitForm = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await apiCall(API_ENDPOINTS.AUTH.LOGIN, {
        method: 'POST',
        body: JSON.stringify({
          action: 'login',
          email: email,
          password: password
        })
      })

      if (response.success) {
        // Store user data in localStorage
        localStorage.setItem('user', JSON.stringify(response.data))
        // Redirect to home or dashboard
        navigate('/')
        window.location.reload() // Reload to update navbar
      } else {
        setError(response.message || 'Login failed')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <section className='forms top'>
        <div className='container'>
          <div className='sign-box'>
            <p>Enter your e-mail and password below to log in to your account and use the benefits of our website.</p>
            {error && <div style={{color: 'red', marginBottom: '10px'}}>{error}</div>}
            <form action='' onSubmit={submitForm}>
              <input 
                type='email' 
                name='email' 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder='Email' 
                required
                disabled={loading}
              />
              <input 
                type='password' 
                name='password' 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder='Password' 
                required
                disabled={loading}
              />

              <div className='flex_space'>
                <div className='flex'>
                  <input type='checkbox' />
                  <label>Remember Me</label>
                </div>
                <div className='flex'>
                  <span>I forgot my password</span>
                </div>
              </div>

              <button type='submit' className='primary-btn' disabled={loading}>
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
              <p>
                Don't have account? <Link to='/register'>Signup!</Link>
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

export default Login