
import { useEffect, useState } from 'react'
import './App.css'

function App() {
    const handleRegister = async (eventId) => {
    try {
      if (!loggedInUser) {
  alert('Please login before registering!')
  return
}
      const response = await fetch('http://localhost:8080/api/registrations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: loggedInUser.id,
          eventId: eventId,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      alert('Registration successful!')
      const registrationsResponse = await fetch(
  `http://localhost:8080/api/registrations/user/${loggedInUser.id}`
)

const registrationsData = await registrationsResponse.json()
setRegistrations(registrationsData)
    } catch (error) {
      alert(error.message)
    }
  }
  const handleCancel = async (eventId) => {
    if (!loggedInUser) {
  alert('Please login first!')
  return
}
  try {
    const response = await fetch(
     `http://localhost:8080/api/registrations/user/${loggedInUser.id}/event/${eventId}`,
      {
        method: 'DELETE',
      }
    )

    if (!response.ok) {
      throw new Error('Cancellation failed')
    }

    alert('Registration cancelled successfully!')

    setRegistrations((previous) =>
      previous.filter((registration) => registration.eventId !== eventId)
    )
  } catch (error) {
    alert(error.message)
  }
}
  const [events, setEvents] = useState([])
  const [registrations, setRegistrations] = useState([])
  const [error, setError] = useState('')
  const [isLogin, setIsLogin] = useState(true)
const [authForm, setAuthForm] = useState({
  name: '',
  email: '',
  password: '',
  college: '',
})
const [loggedInUser, setLoggedInUser] = useState(null)

  useEffect(() => {
    fetch('http://localhost:8080/api/events')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to fetch events')
        }
        return response.json()
      })
      .then((data) => setEvents(data))
      .catch(() => setError('Unable to load events. Please try again.'))
  }, [])
  useEffect(() => {
  if (!loggedInUser) {
    setRegistrations([])
    return
  }

  fetch(`http://localhost:8080/api/registrations/user/${loggedInUser.id}`)
    .then((response) => response.json())
    .then((data) => setRegistrations(data))
    .catch((error) => console.error('Error:', error))
}, [loggedInUser])
  const handleAuth = async (e) => {
    e.preventDefault()

    const url = isLogin
      ? 'http://localhost:8080/api/users/login'
      : 'http://localhost:8080/api/users/register'

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(
          isLogin
            ? {
                email: authForm.email,
                password: authForm.password,
              }
            : authForm
        ),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed')
      }

      setLoggedInUser(data)
      alert(isLogin ? 'Login successful!' : 'Registration successful!')
    } catch (error) {
      alert(error.message)
    }
  }
  return (
    <div className="app">
      <nav className="navbar">
        <h2>Symposium Portal</h2>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="#events">Events</a>
          <a href="#about">About</a>
          {loggedInUser ? (
  <>
    <span>Welcome, {loggedInUser.name}</span>
    <button
      onClick={() => {
        setLoggedInUser(null)
        setAuthForm({
          name: '',
          email: '',
          password: '',
          college: '',
        })
        alert('Logged out successfully!')
      }}
    >
      Logout
    </button>
  </>
) : (
  <button
    onClick={() => {
      setIsLogin(true)
      document.getElementById('login').scrollIntoView({
        behavior: 'smooth',
      })
    }}
  >
    Login
  </button>
)}
        </div>
      </nav>

      {!loggedInUser && (
<section className="events" id="login">
        <h2>{isLogin ? 'User Login' : 'Create Account'}</h2>

        <form onSubmit={handleAuth}>
          {!isLogin && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                value={authForm.name}
                onChange={(e) =>
                  setAuthForm({ ...authForm, name: e.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder="College Name"
                value={authForm.college}
                onChange={(e) =>
                  setAuthForm({ ...authForm, college: e.target.value })
                }
                required
              />
            </>
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={authForm.email}
            onChange={(e) =>
              setAuthForm({ ...authForm, email: e.target.value })
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={authForm.password}
            onChange={(e) =>
              setAuthForm({ ...authForm, password: e.target.value })
            }
            required
          />

          <button type="submit">
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <p>
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          {' '}
          <button type="button" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </p>
      </section>
)}
      <section className="hero">
        <h1>Welcome to College Symposium 2026</h1>
        <p>
          Discover exciting events, showcase your talents,
          and connect with students from different colleges.
        </p>
        <a href="#events" className="hero-button">
          Explore Events
        </a>
      </section>

      <section className="events" id="events">
        <h2>Our Events</h2>

        {error && <p>{error}</p>}

        {!error && events.length === 0 && <p>Loading events...</p>}

        <div>
          {events.map((event) => (
            <div className="event-card" key={event.id}>
              <h3>{event.eventName}</h3>
              <p>{event.description}</p>
              <p><strong>Date:</strong> {event.eventDate}</p>
              <p><strong>Venue:</strong> {event.venue}</p>
              <p><strong>Capacity:</strong> {event.capacity}</p>
              {registrations.some(
  (registration) => registration.eventId === event.id
) ? (
  <button disabled>
    Registered
  </button>
) : (
  <button onClick={() => handleRegister(event.id)}>
    Register Now
  </button>
)}
            </div>
          ))}
        </div>
      </section>
      {loggedInUser && (
<section className="events" id="my-registrations">
  <h2>My Registrations</h2>

  {registrations.length === 0 ? (
    <p>No registrations found.</p>
  ) : (
    registrations.map((registration) => (
      <div className="event-card" key={registration.id}>
        <h3>Event ID: {registration.eventId}</h3>
        <p>Registration ID: {registration.id}</p>
        <p>
          Registration Date: {registration.registrationDate}
        </p>
        <button
  onClick={() => {
    if (window.confirm('Are you sure you want to cancel this registration?')) {
      handleCancel(registration.eventId)
    }
  }}
>
  Cancel Registration
</button>
      </div>
    ))
  )}
</section>
)}

      <footer id="about">
        <p>© 2026 College Symposium Portal</p>
      </footer>
    </div>
  )
}

export default App
