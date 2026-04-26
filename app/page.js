'use client'

import { useState } from 'react'

export default function Home() {
  const [joke, setJoke] = useState('')
  const [explanation, setExplanation] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await fetch('/api/explain', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ joke }),
      })
      const data = await response.json()
      setExplanation(data.explanation)
    } catch (error) {
      setExplanation('Error explaining joke')
    }
    setLoading(false)
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Explain Jokes with GPT-4</h1>
      <form onSubmit={handleSubmit}>
        <textarea
          value={joke}
          onChange={(e) => setJoke(e.target.value)}
          placeholder="Enter a joke here..."
          rows={4}
          cols={50}
          required
        />
        <br />
        <button type="submit" disabled={loading}>
          {loading ? 'Explaining...' : 'Explain Joke'}
        </button>
      </form>
      {explanation && (
        <div style={{ marginTop: '20px' }}>
          <h2>Explanation:</h2>
          <p>{explanation}</p>
        </div>
      )}
    </div>
  )
}