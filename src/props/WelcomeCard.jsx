import React from 'react'
import './welcomecard.css'
export default function WelcomeCard({name}) {
  return (
    <div className="welcome-card">
      <h1>Welcome, {name}!</h1>
      <p>We are happy to have you here!</p>
    </div>
  )
}
