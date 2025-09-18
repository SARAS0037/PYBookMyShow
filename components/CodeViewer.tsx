
import React from 'react';
import PythonIcon from './icons/PythonIcon';

interface CodeViewerProps {
  title: string;
  code: string;
}

const CodeViewer: React.FC<CodeViewerProps> = ({ title, code }) => {
  // A simple syntax highlighter for demonstration purposes
  const highlightSyntax = (codeString: string) => {
    return codeString
      .replace(/\b(from|import|async|def|return|if|in|not|class)\b/g, '<span class="text-pink-400">$1</span>')
      .replace(/\b(FastAPI|BaseModel|List|HTTPException|str|int|float|bool)\b/g, '<span class="text-cyan-400">$1</span>')
      .replace(/@app\.(get|post|put|delete)/g, '<span class="text-purple-400">@app.$1</span>')
      .replace(/("(?:[^"\\]|\\.)*")/g, '<span class="text-green-400">$1</span>') // Strings
      .replace(/(#.*)/g, '<span class="text-gray-500">$1</span>'); // Comments
  };

  return (
    <div className="bg-[#1e1e1e] rounded-lg shadow-2xl overflow-hidden animate-fade-in">
      <div className="flex items-center justify-between bg-gray-800 px-4 py-2">
        <div className="flex items-center gap-2">
          <PythonIcon className="w-5 h-5 text-yellow-400" />
          <span className="text-sm text-gray-300 font-medium">Backend Logic: app.py</span>
        </div>
        <div className="flex items-center space-x-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
      </div>
      <div className="p-4">
        <h4 className="text-lg font-semibold text-gray-200 mb-2">{title}</h4>
        <pre className="text-sm font-mono bg-transparent p-0 m-0 overflow-x-auto">
          <code dangerouslySetInnerHTML={{ __html: highlightSyntax(code) }} />
        </pre>
      </div>
    </div>
  );
};

export default CodeViewer;
