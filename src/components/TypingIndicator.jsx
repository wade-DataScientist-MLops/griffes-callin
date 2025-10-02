import React from 'react'

const TypingIndicator = () => {
  return (
    <div className="flex gap-4 p-4 bg-message-bg">
      <div className="flex-shrink-0">
        <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
          <div className="w-5 h-5 text-white">🤖</div>
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-gray-400 flex items-center gap-1">
          <span>Le bot tape</span>
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TypingIndicator
