
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatView from './components/ChatView';
import { useChat } from './hooks/useChat';
import MenuIcon from './components/icons/MenuIcon';

function App() {
  const { messages, isLoading, sendMessage, startNewChat } = useChat();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    startNewChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  
  // Hide sidebar on small screens by default
  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  }, []);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar onNewChat={startNewChat} isSidebarOpen={isSidebarOpen} />
      <div className="flex-1 flex flex-col">
          <div className="md:hidden p-2 bg-[#343541] border-b border-gray-600">
            <button onClick={toggleSidebar} className="text-white">
              <MenuIcon />
            </button>
          </div>
          <ChatView
            messages={messages}
            isLoading={isLoading}
            onSendMessage={sendMessage}
          />
      </div>
    </div>
  );
}

export default App;
