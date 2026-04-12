import React, { useContext } from 'react';
import { taskContext } from './testContext';

const Item = ({ t }) => {
    // console.log(t);
    const { taskItems, setTaskItems } = useContext(taskContext)

    const handleSetDoneTask = (id) => {
        const index = taskItems.findIndex(g => g.id === id);
        let newTaskItems = [...taskItems]
        newTaskItems[index].done = !newTaskItems[index].done;
        setTaskItems(newTaskItems);

    }

    const handleDeleteTask = (id) => {
        let newTasks = taskItems.filter(g => g.id !== id)
        setTaskItems(newTasks);
    }



    return (
        <tr className={`border-b border-gray-100 hover:bg-gray-50 fade-in ${t.done ? 'bg-green-50' : ''}`}>
            <td className="py-4 px-6 text-center">
                <button className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${t.done ? 'text-white bg-green-500 hover:bg-green-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`} title="کار انجام شده">
                    <i className={`fas fa-check ${t.done ? '' : 'opacity-50'}`}></i>
                </button>
            </td>
            <td className="py-4 px-6">
                <div className={`font-medium task-completed ${t.done ? 'line-through text-gray-400' : 'text-gray-800'}`}>{t?.title}</div>
            </td>
            <td className="py-4 px-6 text-center">
                <div className="flex justify-center gap-3">
                    <button onClick={() => handleSetDoneTask(t.id)} className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${t.done ? 'bg-blue-100 text-blue-600 hover:bg-blue-200' : 'bg-green-100 text-green-600 hover:bg-green-200'}`} title="بستن کار">
                        <i className={`fas fa-times ${t.done ? "fa-times" : "fa-check"}`}></i>
                    </button>
                    <button onClick={() => handleDeleteTask(t.id)} className="w-10 h-10 rounded-full bg-red-100 text-red-600 hover:bg-red-200 flex items-center justify-center transition-colors cursor-pointer" title="حذف کار">
                        <i className="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    );
}

export default Item;
