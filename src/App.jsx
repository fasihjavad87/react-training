// function App() {
//   return (
//     <>
//       <h2>Hello World</h2>
//     </>
//   )
// }

// export default App

import React, { useState } from 'react';
import Hello from './Hello';
import Timer from './Timer';

const App = () => {
  const [title , setTitle] = useState('سلام دوستان عزیزم');

  // handleSetTitle = ()=>{
  //   setTitle('سلام به کدیاد خوش آمدید')
  // }

  return (
    <div className='main'>
      <Hello title={title}/>
      <Timer/>
    </div>
  );
}

export default App;
