
import { useState, useCallback } from 'react';
import { Message, MessageRole } from '../types';
import { geminiService } from '../services/geminiService';

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const sendMessage = useCallback(async (text: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const newUserMessage: Message = { role: MessageRole.USER, text };
      setMessages((prevMessages) => [...prevMessages, newUserMessage]);

      const stream = await geminiService.sendMessageStream(text);
      
      let modelResponse = '';
      setMessages((prevMessages) => [
        ...prevMessages,
        { role: MessageRole.MODEL, text: '...' },
      ]);

      for await (const chunk of stream) {
        modelResponse += chunk.text;
        setMessages((prevMessages) => {
          const newMessages = [...prevMessages];
          newMessages[newMessages.length - 1].text = modelResponse;
          return newMessages;
        });
      }
    } catch (e) {
      const err = e instanceof Error ? e : new Error('An unknown error occurred');
      setError(err);
      setMessages((prevMessages) => [
        ...prevMessages,
        { role: MessageRole.MODEL, text: `Error: ${err.message}` },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const startNewChat = useCallback(() => {
    geminiService.startChat();
    setMessages([]);
    setError(null);
    setIsLoading(false);
  }, []);

  return { messages, isLoading, error, sendMessage, startNewChat };
};
