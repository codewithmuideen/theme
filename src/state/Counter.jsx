import {useState} from 'react'
import './counter.css'
export default function Counter() {
    const [count, setCount] = useState(0)
    
  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  )
}
