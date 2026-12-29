  import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...')

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((response) => response.json())
      .then((data) => {
        setApiStatus(data.message)
      })
      .catch(() => {
        setApiStatus('API Disconnected')
      })
  }, [])

  return (
    <div>
      <nav>
        <h2>TravelTales</h2>
        <div>
          <a href="/">Home</a>
          <a href="/blogs">Blogs</a>
          <a href="/write">Write</a>
        </div>
        <span className="api-status">{apiStatus}</span>
      </nav>
      <main>
        <h1>Welcome to TravelTales!</h1>
        <p>Read and share travel stories from around the world.</p>
      </main>
    </div>
  )
}

export default App