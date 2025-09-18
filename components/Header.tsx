
import React from 'react';
import PythonIcon from './icons/PythonIcon';
import ReactIcon from './icons/ReactIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-brand-gray shadow-lg">
      <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-wider">
          <span className="text-brand-red">Py</span>BookMyShow
        </h1>
        <div className="flex items-center space-x-4">
            <div className="text-right text-xs text-gray-400 hidden sm:block">
                <p>Project Showcase</p>
                <p>Frontend + Backend Logic</p>
            </div>
          <div className="flex items-center space-x-2">
            <ReactIcon className="h-8 w-8 text-cyan-400" />
            <span className="text-2xl font-thin text-gray-500">+</span>
            <PythonIcon className="h-8 w-8 text-yellow-400" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
