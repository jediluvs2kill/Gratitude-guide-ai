
import React from 'react';
import { useState, useEffect, useCallback } from 'react';
import { Message } from './types';
import { createChatSession } from './services/geminiService';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import { type Chat } from '@google/genai';


function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chat, setChat] = useState<Chat | null>(null);
  
  const initChat = useCallback(() => {
    try {
      const chatSession = createChatSession();
      setChat(chatSession);
      setMessages([
          {
            id: 'init',
            role: 'model',
            text: "Hello! I'm your Gratitude Guide. I'm here to help you find a silver lining. What's on your mind today?",
          },
      ]);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred during initialization.');
    }
  }, []);
  
  useEffect(() => {
    initChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  

  const handleSendMessage = async (userMessage: string) => {
    if (!chat) {
        setError("Chat session not initialized.");
        return;
    }

    setIsLoading(true);
    setError(null);

    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: userMessage,
    };
    setMessages((prevMessages) => [...prevMessages, newUserMessage]);
    
    try {
      const stream = await chat.sendMessageStream({ message: userMessage });
      
      let modelResponse = '';
      const modelMessageId = Date.now().toString() + '-model';

      // Add a placeholder for the model's message
      setMessages((prevMessages) => [
          ...prevMessages, 
          { id: modelMessageId, role: 'model', text: '' }
      ]);
      
      for await (const chunk of stream) {
        modelResponse += chunk.text;
        setMessages((prevMessages) =>
          prevMessages.map((msg) =>
            msg.id === modelMessageId ? { ...msg, text: modelResponse } : msg
          )
        );
      }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      console.error(e);
      setError(`Sorry, something went wrong. Please try again. \n${errorMessage}`);
      const errorResponseMessage: Message = {
        id: Date.now().toString() + '-error',
        role: 'model',
        text: `I'm having a little trouble connecting right now. Please check your connection or API key and try again.`,
      };
      setMessages(prev => [...prev.slice(0, -1), errorResponseMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-gray-900 to-slate-900 flex flex-col font-sans">
      <Header />
      <ChatWindow messages={messages} isLoading={isLoading} />
       {error && (
        <div className="p-4 max-w-4xl mx-auto w-full">
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-md" role="alert">
                <p>{error}</p>
            </div>
        </div>
       )}
      <div className="max-w-4xl mx-auto w-full">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
}

export default App;
