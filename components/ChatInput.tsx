
import React, { useState, useRef, useEffect } from 'react';
import SendIcon from './icons/SendIcon';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e as unknown as React.FormEvent);
    }
  };

  return (
    <div className="w-full pt-2 md:pt-6 border-t border-white/20">
      <form onSubmit={handleSubmit} className="stretch mx-2 flex flex-row gap-3 last:mb-2 md:mx-4 md:last:mb-6 lg:mx-auto lg:max-w-3xl">
        <div className="relative flex h-full flex-1 items-stretch md:flex-col">
          <div className="flex w-full items-center">
            <div className="overflow-hidden flex flex-col w-full flex-grow relative border border-black/10 bg-[#40414f] rounded-xl shadow-lg">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                placeholder="Message ChatGPT..."
                className="w-full resize-none border-0 bg-transparent p-4 pr-12 text-white focus:ring-0 focus-visible:ring-0"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="absolute p-1 rounded-md text-gray-400 bottom-2.5 right-2.5 enabled:bg-green-500 enabled:text-white disabled:text-gray-400 disabled:bg-transparent"
              >
                <SendIcon />
              </button>
            </div>
          </div>
        </div>
      </form>
       <div className="px-3 pt-2 pb-3 text-center text-xs text-gray-500/50 md:px-4 md:pt-3 md:pb-6">
        ChatGPT Clone powered by Google Gemini.
      </div>
    </div>
  );
};

export default ChatInput;
