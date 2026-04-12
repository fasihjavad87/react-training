import React, { useContext, useState } from 'react';
import { taskContext } from './testContext';

const TopForm = () => {
    const [task, setTask] = useState('');
    const { taskItems, setTaskItems } = useContext(taskContext)

    // const handleSetTask = (event) => {
    //     setTask(event.target.value)
    //     console.log(event.target.value);

    // }
    const handleSetTask = (event) => {
        const newValue = event.target.value;
        setTask(newValue);
    }

    const handleAddTask = (event) => {
        event.preventDefault();
        setTaskItems([...taskItems, { id: Math.random(), title: task, done: false }]);
        setTask('');
    }


    return (
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            {/* <h2 className="text-xl font-semibold text-gray-800 mb-4">افزودن کار جدید</h2> */}
            <form onSubmit={handleAddTask} className="w-full flex flex-col md:flex-row gap-4">
                <input
                    type="text"
                    onChange={handleSetTask}
                    value={task}
                    placeholder="کار جدید خود را وارد کنید..."
                    className="flex-grow p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 placeholder-gray-500"
                />
                <button
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-4 px-8 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                    <i className="fas fa-plus"></i>
                    افزودن کار
                </button>
            </form>
        </div>
    );
}

export default TopForm;
