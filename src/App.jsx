import React, { useEffect, useState } from 'react';

const App = () => {

  const [count, setCount] = useState(0)
  const [rotateIcon, setRotateIcon] = useState(null)

  const updateConunt = (action) => {
    setRotateIcon(action)
    // setTimeout(() => setRotateIcon(null), 300)
    switch (action) {
      case 'increment':
        setCount((count) => count + 1)
        break;
      case 'decrement':
        setCount((count) => count - 1)
        break;
      case 'reset':
        setCount(0)
        break;
      default:
        break;
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => setRotateIcon(null), 300);
    return () => clearTimeout(timer);
  }, [rotateIcon]);

  return (
    <div className='p-4 flex items-center gap-x-6'>
      <button onClick={() => updateConunt('increment')} className='p-3 group bg-amber-500 hover:bg-amber-600 text-white rounded-md flex items-center justify-center cursor-pointer transition'><i className={`fa-solid fa-plus group-hover:scale-125 transition-transform duration-300 ${rotateIcon === 'increment' ? '-rotate-180' : ''}`}></i></button>
      <span className='w-10 h-10 flex items-center justify-center border-2 border-amber-500 rounded-md select-none'>{count}</span>
      <button onClick={() => updateConunt('decrement')} className='p-3 group bg-amber-500 hover:bg-amber-600 text-white rounded-md flex items-center justify-center cursor-pointer transition'><i className={`fa-solid fa-minus group-hover:scale-125 transition-transform duration-300 ${rotateIcon === 'decrement' ? '-rotate-180' : ''}`}></i></button>
      <button onClick={() => updateConunt('reset')} className='p-3 group bg-amber-500 hover:bg-amber-600 text-white rounded-md flex items-center justify-center cursor-pointer transition'><i className={`fa-solid fa-arrow-rotate-left group-hover:scale-125 transition-transform duration-300 ${rotateIcon === 'reset' ? '-rotate-180' : ''}`}></i></button>
    </div>
  );
}

export default App;

