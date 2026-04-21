import React from 'react';

const Spinner = () => {
  return (
    <div className="absolute w-full h-full flex items-center justify-center ">
      <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
};

export default Spinner;