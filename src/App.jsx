import React, { useState} from 'react'
import axios from 'axios'
import "./App.css"

const App = () => {

  const [message, setMessage] = useState("")
  const [response, setResponse] = useState("")

  const sendMessage = async () => {
    try {
      const res = await axios.post("http://0.0.0.0:8000/chat", { message })
       console.log("Response from AI:", res.data.response);
      setResponse(res.data.response);
     
    } catch (error) {

      console.error("Error sending message:", error)
      setResponse("Error getting response from AI")
    }
  }

  return (
    <div className='chat-container'>
      <h1>AI Chat Interface (Qwen 2.5)</h1>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message here..."
        rows="4"
        cols="50"
      />
      <button onClick={sendMessage}>Send</button>
      <div className='response'>{response}</div>
    </div>
  )
}

export default App;