
import React from 'react';
import { useEffect, useRef } from 'react';
import { Message } from '../types';
import ChatMessage from './ChatMessage';
import { BotIcon } from './Icons';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
}

const TypingIndicator: React.FC = () => (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 flex-shrink-0 rounded-full bg-gray-800 flex items-center justify-center">
        <BotIcon className="w-5 h-5 text-teal-400" />
      </div>
      <div className="bg-gray-700/50 text-gray-200 rounded-lg px-4 py-3 flex items-center space-x-1.5">
          <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-0"></span>
          <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></span>
          <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-300"></span>
      </div>
    </div>
);


const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto">
      <div className="max-w-4xl mx-auto space-y-6">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isLoading && messages[messages.length - 1]?.role === 'user' && <TypingIndicator />}
      </div>
    </div>
  );
};

export default ChatWindow;
