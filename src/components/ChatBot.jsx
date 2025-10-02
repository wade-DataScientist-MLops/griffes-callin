import React, { useState, useRef, useEffect } from 'react'
import Message from './Message'
import MessageInput from './MessageInput'
import TypingIndicator from './TypingIndicator'

const ChatBot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Bonjour ! Je suis votre assistant IA. Comment puis-je vous aider aujourd'hui ?",
      isUser: false
    }
  ])
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const simulateBotResponse = (userMessage) => {
    // Simulation d'une réponse du bot
    const responses = [
      "C'est une excellente question ! Laissez-moi réfléchir à cela...",
      "Je comprends votre point de vue. Voici ce que je peux vous dire :",
      "Merci pour cette question intéressante. En fait,",
      "C'est un sujet fascinant ! D'après mon analyse,",
      "Je suis ravi que vous me posiez cette question. Voici ma réponse :"
    ]
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)]
    
    return `${randomResponse} ${userMessage.toLowerCase().includes('bonjour') ? 
      'J\'espère que vous passez une excellente journée !' :
      userMessage.toLowerCase().includes('aide') ?
      'Je suis là pour vous aider avec toutes vos questions.' :
      'N\'hésitez pas à me poser d\'autres questions si vous en avez !'
    }`
  }

  const handleSendMessage = async (message) => {
    // Ajouter le message de l'utilisateur
    const userMessage = {
      id: Date.now(),
      text: message,
      isUser: true
    }
    
    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    // Simuler un délai de réponse
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: simulateBotResponse(message),
        isUser: false
      }
      
      setMessages(prev => [...prev, botResponse])
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto bg-chat-bg">
      {/* Header */}
      <div className="bg-input-bg border-b border-border-color p-4">
        <h1 className="text-xl font-semibold text-white text-center">
          🤖 Assistant IA
        </h1>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        {messages.map((message) => (
          <Message
            key={message.id}
            message={message.text}
            isUser={message.isUser}
          />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  )
}

export default ChatBot
