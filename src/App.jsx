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
import { TestContext } from './testContext';
import TimeList from './timeList';

const App = () => {
  const [title, setTitle] = useState('سلام دوستان عزیزم');
  const [timeArr, setTimeArr] = useState([])

  return (
    <TestContext.Provider value={{
      timeArr,
      setTimeArr
    }} >
      <div className='main'>
        <div className="app-card">
          <Hello title={title} />
          <Timer />
          <TimeList />
        </div>
      </div>
    </TestContext.Provider>
  );
}

export default App;

