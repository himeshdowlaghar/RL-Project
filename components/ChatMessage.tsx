
import React from 'react';
import type { Message } from '../types';
import { UserIcon, BotIcon } from './Icons';

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isLoading = false }) => {
  const isModel = message.role === 'model';

  const wrapperClasses = `flex items-start gap-4 my-4 animate-fade-in`;
  const messageClasses = `max-w-prose p-4 rounded-2xl shadow-lg`;
  const iconClasses = `w-8 h-8 rounded-full flex-shrink-0`;

  const TypingIndicator = () => (
    <div className="flex items-center space-x-1">
      <span className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse [animation-delay:-0.3s]"></span>
      <span className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse [animation-delay:-0.15s]"></span>
      <span className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse"></span>
    </div>
  );

  return (
    <div className={`${wrapperClasses} ${!isModel && 'flex-row-reverse'}`}>
      <div className={`${iconClasses} ${isModel ? 'bg-gray-700 text-cyan-400' : 'bg-indigo-500 text-white'} flex items-center justify-center`}>
        {isModel ? <BotIcon className="w-5 h-5" /> : <UserIcon className="w-5 h-5" />}
      </div>
      <div className={`${messageClasses} ${isModel ? 'bg-gray-700 text-gray-200 rounded-bl-none' : 'bg-indigo-600 text-white rounded-br-none'}`}>
        {isLoading ? (
          <TypingIndicator />
        ) : (
          <div className="prose prose-invert prose-sm md:prose-base whitespace-pre-wrap break-words">
            {message.content}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
