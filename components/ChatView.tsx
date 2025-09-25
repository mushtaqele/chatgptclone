
import React, { useRef, useEffect } from 'react';
import { Message } from '../types';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';

interface ChatViewProps {
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (message: string) => void;
}

interface SuggestionCardProps {
    title: string;
    subtitle: string;
    onClick: () => void;
}

const SuggestionCard: React.FC<SuggestionCardProps> = ({ title, subtitle, onClick }) => (
    <button onClick={onClick} className="p-4 border border-gray-600 rounded-lg text-left hover:bg-gray-700/50 w-full">
        <h3 className="text-gray-200 text-base">{title}</h3>
        <p className="text-gray-400 text-sm">{subtitle}</p>
    </button>
);


const ChatView: React.FC<ChatViewProps> = ({ messages, isLoading, onSendMessage }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSuggestionClick = (prompt: string) => {
    onSendMessage(prompt);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#343541]">
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-white">
            <div className="text-4xl font-bold mb-8">ChatGPT</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl w-full px-4">
                <SuggestionCard title="Write a thank-you note" subtitle="for the gift I received" onClick={() => handleSuggestionClick('Write a short thank-you note for the gift I received')} />
                <SuggestionCard title="Plan a trip" subtitle="to see the Northern Lights" onClick={() => handleSuggestionClick('Plan a trip to see the Northern Lights in Norway')} />
                <SuggestionCard title="Explain quantum computing" subtitle="in simple terms" onClick={() => handleSuggestionClick('Explain quantum computing in simple terms')} />
                <SuggestionCard title="Give me a movie recommendation" subtitle="for a comedy tonight" onClick={() => handleSuggestionClick('Give me a movie recommendation for a comedy tonight')} />
            </div>
          </div>
        ) : (
          <div>
            {messages.map((msg, index) => (
              <ChatMessage key={index} message={msg} />
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>
      <ChatInput onSendMessage={onSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default ChatView;
