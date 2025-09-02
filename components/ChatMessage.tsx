
import React from 'react';
import { Message } from '../types';
import { BotIcon, UserIcon } from './Icons';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isModel = message.role === 'model';

  const wrapperClasses = isModel
    ? 'flex items-start gap-3'
    : 'flex flex-row-reverse items-start gap-3';
  
  const bubbleClasses = isModel
    ? 'bg-gray-700/50 text-gray-200'
    : 'bg-indigo-600 text-white';

  const Avatar = isModel ? BotIcon : UserIcon;
  const avatarClasses = isModel ? 'text-teal-400' : 'text-indigo-400';

  return (
    <div className={wrapperClasses}>
      <div className="w-8 h-8 flex-shrink-0 rounded-full bg-gray-800 flex items-center justify-center">
        <Avatar className={`w-5 h-5 ${avatarClasses}`} />
      </div>
      <div
        className={`rounded-lg px-4 py-3 max-w-lg transition-all duration-300 ease-in-out ${bubbleClasses}`}
      >
        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
