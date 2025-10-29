
import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Chat } from '@google/genai';
import { initChat } from './services/geminiService';
import type { Message } from './types';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import { BotIcon } from './components/Icons';

const App: React.FC = () => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const initializeChat = useCallback(async () => {
    try {
      const chatSession = await initChat();
      setChat(chatSession);
      setMessages([
        {
          role: 'model',
          content: "Hello! I'm your AI Personal Learning Assistant. How can I help you on your educational journey today?",
        },
      ]);
    } catch (error) {
      console.error("Failed to initialize chat:", error);
      setMessages([
        {
          role: 'model',
          content: "Sorry, I couldn't connect to the AI service. Please check your API key and network connection.",
        },
      ]);
    }
  }, []);

  useEffect(() => {
    initializeChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSendMessage = async (userInput: string) => {
    if (isLoading || !userInput.trim() || !chat) return;

    setIsLoading(true);
    const userMessage: Message = { role: 'user', content: userInput };
    setMessages((prevMessages) => [...prevMessages, userMessage]);

    try {
      const stream = await chat.sendMessageStream({ message: userInput });
      
      let modelResponse = '';
      setMessages((prevMessages) => [...prevMessages, { role: 'model', content: '' }]);

      for await (const chunk of stream) {
        modelResponse += chunk.text;
        setMessages((prevMessages) => {
          const newMessages = [...prevMessages];
          newMessages[newMessages.length - 1].content = modelResponse;
          return newMessages;
        });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages((prevMessages) => [
        ...prevMessages,
        { role: 'model', content: 'Oops! Something went wrong. Please try again.' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white font-sans">
      <header className="bg-gray-800/50 backdrop-blur-sm shadow-md p-4 flex items-center gap-4 border-b border-gray-700">
        <BotIcon className="w-8 h-8 text-cyan-400" />
        <div>
          <h1 className="text-xl font-bold text-gray-100">AI Personal Learning Assistant</h1>
          <p className="text-sm text-gray-400">Your partner in productivity and ML career growth</p>
        </div>
      </header>
      
      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        <div className="max-w-4xl mx-auto">
          {messages.map((msg, index) => (
            <ChatMessage key={index} message={msg} />
          ))}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
             <ChatMessage message={{ role: 'model', content: '' }} isLoading={true} />
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="bg-gray-800/50 backdrop-blur-sm border-t border-gray-700 p-4">
        <div className="max-w-4xl mx-auto">
          <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </footer>
    </div>
  );
};

export default App;
