
import React from 'react';
import { Message, MessageRole } from '../types';
import UserIcon from './icons/UserIcon';
import GeminiIcon from './icons/GeminiIcon';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === MessageRole.USER;

  return (
    <div className={`py-6 ${!isUser ? 'bg-[#444654]' : ''}`}>
      <div className="max-w-3xl mx-auto flex space-x-4 px-4">
        <div className="flex-shrink-0">
          {isUser ? <UserIcon className="w-8 h-8"/> : <GeminiIcon className="w-8 h-8" />}
        </div>
        <div className="text-white text-base whitespace-pre-wrap">
            {message.text}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
