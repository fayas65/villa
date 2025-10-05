import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header>
        <nav>
          <div className="logo">VILLA</div>
          <ul>
            <li><a href="#" className="active">Home</a></li>
            <li><a href="#">Properties</a></li>
            <li><a href="#">Property Details</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
          <a href="#" className="btn">Schedule a Visit</a>
        </nav>
      </header>
      <section className="hero">
        <div className="overlay">
          <div className="location">Toronto, <span>Canada</span></div>
          <h1>HURRY!<br />GET THE BEST VILLA FOR YOU</h1>
        </div>
      </section>
      <section className="featured">
        <div className="featured-content">
          <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb" alt="Villa Interior" className="featured-img" />
          <div>
            <h2 className="featured-title">Best Appartment & Sea View</h2>
            <div className="featured-links">
              <span>Best useful links ?</span>
              <p>
                Get <strong>the best villa</strong> website template in HTML CSS and Bootstrap for your business.<br />
                TemplateMo provides you the <a href="#">best free CSS templates</a> in the world.
              </p>
            </div>
            <div className="faq">
              <span>How does this work?</span>
              <span>Why is Villa Agency the best?</span>
            </div>
          </div>
        </div>
        <div className="features">
          <div className="feature">
            <div className="icon">🏠</div>
            <div>
              <strong>250 m2</strong>
              <span>Total Flat Space</span>
            </div>
          </div>
          <div className="feature">
            <div className="icon">📑</div>
            <div>
              <strong>Contract</strong>
              <span>Contract Ready</span>
            </div>
          </div>
          <div className="feature">
            <div className="icon">💳</div>
            <div>
              <strong>Payment</strong>
              <span>Payment Process</span>
            </div>
          </div>
          <div className="feature">
            <div className="icon">🔒</div>
            <div>
              <strong>Safety</strong>
              <span>24/7 Under Control</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default App
