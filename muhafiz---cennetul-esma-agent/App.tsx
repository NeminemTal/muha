import React, { useState, useEffect, useRef } from 'react';
import { Chat } from '@google/genai';
import { createChatSession, sendMessageToGemini } from './services/geminiService';
import { Message, Role } from './types';
import FloatingButton from './components/FloatingButton';
import OrderModal from './components/OrderModal';
import { UI_TEXT } from './constants';

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: Role.MODEL,
      text: UI_TEXT.welcomeMessage
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  
  // Ref to hold the Chat session instance
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize chat session on mount
    chatSessionRef.current = createChatSession();

    // Auto-open after 30 seconds if not already opened
    const timer = setTimeout(() => {
        if (!isOpen) {
            setIsOpen(true);
        }
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isLoading]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || !chatSessionRef.current) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      text: inputText
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(chatSessionRef.current, userMsg.text);
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: Role.MODEL,
        text: responseText
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Error sending message", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Helper function to render text with bold formatting
  const renderFormattedText = (text: string) => {
    return text.split(/(\*\*.*?\*\*)/).map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-bold text-muhafiz-dark">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="font-sans antialiased text-muhafiz-dark">
      <FloatingButton onClick={() => setIsOpen(true)} isOpen={isOpen} />
      
      <OrderModal isOpen={isOrderModalOpen} onClose={() => setIsOrderModalOpen(false)} />

      {/* Main Chat Window */}
      {isOpen && (
        <div className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 w-full sm:w-[400px] h-[100dvh] sm:h-[600px] bg-muhafiz-beige sm:rounded-2xl shadow-2xl flex flex-col border-2 border-muhafiz-dark z-50 overflow-hidden">
          
          {/* Header */}
          <div className="bg-muhafiz-dark p-4 flex items-center justify-between shrink-0 shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 bg-white rounded-full border-2 border-muhafiz-accent overflow-hidden">
                <img 
                    src="https://picsum.photos/200/200?grayscale" 
                    alt="Muhafiz Avatar" 
                    className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1 className="text-white font-bold text-lg leading-tight">{UI_TEXT.chatTitle}</h1>
                <span className="text-muhafiz-accent text-sm">{UI_TEXT.chatSubtitle}</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-white hover:text-muhafiz-accent p-2 rounded-full transition-colors"
              aria-label="Zatvori chat"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muhafiz-beige scrollbar-hide">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex w-full ${msg.role === Role.USER ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] p-4 rounded-2xl text-lg leading-relaxed shadow-sm ${
                    msg.role === Role.USER 
                      ? 'bg-muhafiz-light-green text-white rounded-tr-none' 
                      : 'bg-white text-muhafiz-dark border border-gray-200 rounded-tl-none'
                  }`}
                >
                  <div className="whitespace-pre-wrap">
                    {renderFormattedText(msg.text)}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-gray-200 shadow-sm flex items-center gap-2">
                   <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-muhafiz-dark rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-muhafiz-dark rounded-full animate-bounce delay-75"></div>
                      <div className="w-2 h-2 bg-muhafiz-dark rounded-full animate-bounce delay-150"></div>
                   </div>
                   <span className="text-sm text-gray-500 ml-2">{UI_TEXT.loading}</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Call to Action Area - Fixed above input */}
          <div className="px-4 py-2 bg-muhafiz-beige/90 backdrop-blur-sm shrink-0">
             <button
                onClick={() => setIsOrderModalOpen(true)}
                className="w-full bg-muhafiz-accent hover:bg-yellow-600 text-muhafiz-dark font-bold py-3 px-4 rounded-lg shadow-md transition-colors flex items-center justify-center gap-2"
             >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
                {UI_TEXT.orderButton}
             </button>
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-200 shrink-0">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder={UI_TEXT.placeholder}
                className="flex-1 p-4 border-2 border-muhafiz-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-muhafiz-accent text-lg placeholder-gray-400"
                disabled={isLoading}
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputText.trim()}
                className={`px-6 rounded-xl font-bold transition-all flex items-center justify-center ${
                  isLoading || !inputText.trim() 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                    : 'bg-muhafiz-dark text-white hover:bg-muhafiz-light-green shadow-lg'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
