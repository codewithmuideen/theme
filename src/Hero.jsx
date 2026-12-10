import React from 'react'

export default function Hero() {
  return (
    <div>
      <main style={{padding: '20px', textAlign: 'center', 
        backgroundColor: 'tomato', color: 'white', height: '30vh'}}>
        <h1 style={{fontSize:'45px'}}>Welcome to the React App</h1>
        <p>This is the hero section of the React application.</p>
        <button style={{padding: '10px 20px', backgroundColor: 'white', color: 'tomato', 
            border: 'none', cursor: 'pointer'}}>
            Get Started
        </button>
      </main>
    </div>
  )
}
