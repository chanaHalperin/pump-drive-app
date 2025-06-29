import React from 'react';

const Loading: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="border-8 border-t-8 border-t-blue-500 border-gray-300 rounded-full w-16 h-16 animate-spin"></div>
    </div>
  );
};

export default Loading;
