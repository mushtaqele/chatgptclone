
import React from 'react';
import PlusIcon from './icons/PlusIcon';
import UserIcon from './icons/UserIcon';

interface SidebarProps {
  onNewChat: () => void;
  isSidebarOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ onNewChat, isSidebarOpen }) => {
  return (
    <div
      className={`bg-[#202123] text-white flex-shrink-0 transition-all duration-300 ${
        isSidebarOpen ? 'w-64' : 'w-0'
      } overflow-hidden md:w-64 md:block`}
    >
      <div className="p-2 flex flex-col h-full">
        <button
          onClick={onNewChat}
          className="flex items-center gap-3 p-3 text-sm rounded-md border border-white/20 hover:bg-gray-700/50"
        >
          <PlusIcon />
          New chat
        </button>
        <div className="flex-grow">
          {/* Chat history would go here */}
        </div>
        <div className="border-t border-white/20 pt-2">
          <a href="#" className="flex items-center gap-3 p-3 text-sm rounded-md hover:bg-gray-700/50">
            <UserIcon className="w-6 h-6" />
            <span>User</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
