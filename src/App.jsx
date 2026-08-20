import { useState } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('About')

  return (
    <>
      <div className="tab">
        <button 
          className={`tablinks ${activeTab === 'About' ? 'active' : ''}`}
          onClick={() => setActiveTab('About')}
        >
          About
        </button>
        <button 
          className={`tablinks ${activeTab === 'Contact' ? 'active' : ''}`}
          onClick={() => setActiveTab('Contact')}
        >
          Contact
        </button>
        <button 
          className={`tablinks ${activeTab === 'Address' ? 'active' : ''}`}
          onClick={() => setActiveTab('Address')}
        >
          Address
        </button>
      </div>

      {activeTab === 'About' && (
        <div className="tabcontent">
          <h1>ABOUT ME PAGE</h1>
          <h2>Shaik Mohammed Younus Saqib</h2>
          <p>BE student, 3rd year, CBIT</p>
          <p>Learning Web development</p>
        </div>
      )}

      {activeTab === 'Contact' && (
        <div className="tabcontent">
          <h1>Contact Me</h1>
          <p>Email: mdsaqib0413@gmail.com</p>
          <p>Phone No: 9849106252</p>
        </div>
      )}

      {activeTab === 'Address' && (
        <div className="tabcontent">
          <h1>ADDRESS</h1>
          <h2>Home Address:</h2>
          <p>22/101, one-town, Kurnool, Andhra Pradesh. 518001</p>
          <h2>College Address:</h2>
          <p>Chaitanya Bharathi Institute of Technology, Gandipet, Hyderabad. 500075</p>
        </div>
      )}
    </>
  )
}
export default App