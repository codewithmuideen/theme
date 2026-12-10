import { useState } from 'react'
import { FaArrowRight, FaPalette } from "react-icons/fa";
import './myhero.css'
export default function Myhero() {
    const [darkMode, setDarkMode] = useState(false)
  return (
    <div className={darkMode ? 'hero dark' : 'hero light'}>
        <button onClick={() => setDarkMode(!darkMode)} className='theme-btn'>
            <FaPalette /> Change Theme
        </button>
        <h1>
          Build Your Future With <span>Technology</span>
        </h1>
        <p>
        Learn programming, develop digital skills and create
        amazing solutions that make a difference in the world.
        </p>
       <div className="hero-buttons">
        <button className='btn-primary'>
          Get Started <FaArrowRight />
        </button>  
       <button className='btn-secondary'>
         Learn More
        </button>
       </div>
    </div>
  )
}
