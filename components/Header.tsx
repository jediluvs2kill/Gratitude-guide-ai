
import React from 'react';
import { BotIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="flex-shrink-0 bg-gray-900/50 backdrop-blur-sm border-b border-gray-700/50 p-4">
      <div className="max-w-4xl mx-auto flex items-center gap-3">
        <BotIcon className="w-8 h-8 text-teal-400" />
        <div>
            <h1 className="text-xl font-bold text-gray-100">Gratitude Guide AI</h1>
            <p className="text-sm text-gray-400">Find gratitude in every grievance.</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
