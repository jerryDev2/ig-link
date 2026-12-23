import React from 'react'
import "./Admin-login.css"

function AdminLogin() {
  return (
    <main className='head'>
      <div className='section'>
        <p className='text'>Sign in</p>
       <div className='password'> <label htmlFor="text">Password</label>
        <input type="text" />
        </div>
        <p className='forget'>forget password?</p>
        <button className='short'>Sign in</button>
      </div>
    </main>
  )
}

export default AdminLogin