'use client'

import { useState } from 'react'

export default function Home() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('Click a button to get started!')

  const handleIncrement = () => {
    setCount(count + 1)
    setMessage('Great job! Keep going!')
  }

  const handleDecrement = () => {
    setCount(count - 1)
    setMessage('Going backwards can be good too!')
  }

  const handleReset = () => {
    setCount(0)
    setMessage('Fresh start! The possibilities are endless.')
  }

  const handleRandom = () => {
    const randomNum = Math.floor(Math.random() * 100)
    setCount(randomNum)
    setMessage(`Random number: ${randomNum}! Feeling lucky?`)
  }

  return (
    <div className="container">
      <h1 className="title">Something Amazing</h1>
      <p className="subtitle">An interactive counter experience</p>

      <div className="button-group">
        <button className="button" onClick={handleIncrement}>
          ➕ Increment
        </button>
        <button className="button" onClick={handleDecrement}>
          ➖ Decrement
        </button>
        <button className="button" onClick={handleReset}>
          🔄 Reset
        </button>
        <button className="button" onClick={handleRandom}>
          🎲 Random
        </button>
      </div>

      <div className="card">
        <div className="counter">{count}</div>
        <div className="message">{message}</div>
      </div>
    </div>
  )
}
