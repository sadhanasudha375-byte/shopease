
import { useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    {
      text: 'Hello! Welcome to Chatbot. How can I help you today?',
      sender: 'bot'
    }
  ])

  const sendMessage = () => {
    if (message.trim() === '') return

    const userMessage = message

    setMessages((prev) => [
      ...prev,
      { text: userMessage, sender: 'user' }
    ])

    setMessage('')

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          text: 'Thank you for your message! I am your chatbot assistant.',
          sender: 'bot'
        }
      ])
    }, 500)
  }

  return (
    <div className="chat-container">
      <header className="chat-header">
        <h2>Chatbot</h2>
        <p>Your Smart Chat Assistant</p>
      </header>

      <div className="chat-body">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') sendMessage()
          }}
        />

        <button onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  )
}

export default App
