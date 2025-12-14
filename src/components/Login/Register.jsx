import React, { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import "./Design.css"
import { apiCall, API_ENDPOINTS } from "../../config/api"

const Register = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [cpassword, setCpassword] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submitForm = async (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (password !== cpassword) {
      setError("Passwords do not match")
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    setLoading(true)

    try {
      const response = await apiCall(API_ENDPOINTS.AUTH.REGISTER, {
        method: 'POST',
        body: JSON.stringify({
          action: 'register',
          name: name,
          email: email,
          password: password,
          cpassword: cpassword
        })
      })

      if (response.success) {
        setSuccess("Account created successfully! Redirecting to login...")
        setTimeout(() => {
          navigate('/sign-in')
        }, 2000)
      } else {
        setError(response.message || 'Registration failed')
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
            <p>Don't have an account? Create your account, it takes less than a minute.</p>
            {error && <div style={{color: 'red', marginBottom: '10px'}}>{error}</div>}
            {success && <div style={{color: 'green', marginBottom: '10px'}}>{success}</div>}
            <form action='' onSubmit={submitForm}>
              <input 
                type='text' 
                name='name' 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                placeholder='Name' 
                required 
                disabled={loading}
              />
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
              <input 
                type='password' 
                name='cpassword' 
                value={cpassword} 
                onChange={(e) => setCpassword(e.target.value)} 
                placeholder='Confirm Password' 
                required 
                disabled={loading}
              />

              <button type='submit' className='primary-btn' disabled={loading}>
                {loading ? 'Creating Account...' : 'Create an Account'}
              </button>
              <p>
                Already have an account? <Link to='/sign-in'>Sign In!</Link>
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

export default Register