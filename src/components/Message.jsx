import React from 'react'
import { User, Bot } from 'lucide-react'

const Message = ({ message, isUser }) => {
  return (
    <div className={`flex gap-4 p-4 ${isUser ? 'bg-user-bg' : 'bg-message-bg'}`}>
      <div className="flex-shrink-0">
        {isUser ? (
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
        ) : (
          <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-white whitespace-pre-wrap break-words">
          {message}
        </div>
      </div>
    </div>
  )
}

export default Message
