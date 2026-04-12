import React, { useState } from 'react';
import { taskContext } from './testContext';
import TopForm from './TopForm';
import TaskItem from './TaskItem';

const App = () => {

  const [taskItems, setTaskItems] = useState([
    {
      id: 1,
      title: 'کار شماره 1',
      done: false
    },
    {
      id: 2,
      title: 'کار شماره 2',
      done: true
    },
    {
      id: 3,
      title: 'کار شماره 3',
      done: false
    },
  ])
  return (
    <div dir='rtl' className='bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen p-4 md:p-8'>
      <div className="max-w-4xl mx-auto">
        <taskContext.Provider value={{
          taskItems,
          setTaskItems
        }}>
          <TopForm />
          <TaskItem />
        </taskContext.Provider>
      </div>
    </div>
  );
}

export default App;

