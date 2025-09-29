import { useState } from 'react'
import './App.css'

type Message = {
  text: string
  sender: 'fish' | 'human'
}

function App() {
  const [messages, setMessages] = useState<Message[]>([
    { text: 'Blub blub! I\'m a friendly fish. How are you today?', sender: 'fish' }
  ])
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return

    setMessages(prev => [
      ...prev,
      { text: input, sender: 'human' }
    ])

    // Fish responds after a short delay
    setTimeout(() => {
      const fishResponses = [
        'Blub blub! That\'s interesting!',
        'Swimming is my favorite activity! How about you?',
        'The water is lovely today!',
        'Have you seen my friend the seahorse?',
        'I love making bubbles! *blub blub*'
      ]
      const randomResponse = fishResponses[Math.floor(Math.random() * fishResponses.length)]
      
      setMessages(prev => [
        ...prev,
        { text: randomResponse, sender: 'fish' }
      ])
    }, 1000)

    setInput('')
  }

  return (
    <div className="app">
      <h1>Chat with a Fish 🐠</h1>
      
      <div className="chat-container">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.sender}`}>
            {msg.sender === 'fish' && <span className="fish-emoji">🐠</span>}
            {msg.text}
          </div>
        ))}
      </div>

      <div className="input-container">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type your message..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  )
}

export default App