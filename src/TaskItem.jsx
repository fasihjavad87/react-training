import React, { useContext } from 'react';
import Item from './Item';
import { taskContext } from './testContext';

const TaskItem = () => {
    const { taskItems, setTaskItems } = useContext(taskContext);

    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {/* <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">کارهای شما</h2>
                <p id="taskCount" className="text-gray-600 mt-1">3 کار در لیست</p>
            </div> */}

            {/* <!-- جدول کارها --> */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="bg-gray-50 text-gray-700">
                            <th className="py-4 px-6 text-right font-semibold w-20">وضعیت</th>
                            <th className="py-4 px-6 text-right font-semibold">نام کار</th>
                            <th className="py-4 px-6 text-center font-semibold w-32">عملیات</th>
                        </tr>
                    </thead>
                    <tbody id="taskTableBody">

                        {taskItems.length === 0 ? (
                            <tr id="emptyState" className="text-center ">
                                <td colSpan={3} className="py-12 px-6 text-gray-500">
                                    <i className="fas fa-clipboard-list text-4xl mb-4 text-gray-300"></i>
                                    <p className="text-lg">هیچ کاری اضافه نشده است</p>
                                    <p className="text-sm mt-1">کار اول خود را با استفاده از فرم بالا اضافه کنید</p>
                                </td>
                            </tr>
                        ) : (
                            taskItems.map(t => (
                                <Item key={t.id} t={t} />
                            ))
                        )}

                        {/* <!-- کار 2 --> */}
                        {/* <tr className="border-b border-gray-100 hover:bg-gray-50 fade-in">
                            <td className="py-4 px-6 text-center">
                                <button className="w-10 h-10 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 flex items-center justify-center transition-colors" title="علامت‌زدن به عنوان انجام شده">
                                    <i className="fas fa-check opacity-50"></i>
                                </button>
                            </td>
                            <td className="py-4 px-6">
                                <div className="font-medium text-gray-800">خرید مواد غذایی</div>
                            </td>
                            <td className="py-4 px-6 text-center">
                                <div className="flex justify-center gap-3">
                                    <button className="w-10 h-10 rounded-full bg-green-100 text-green-600 hover:bg-green-200 flex items-center justify-center transition-colors cursor-pointer" title="بستن کار">
                                        <i className="fas fa-check"></i>
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-red-100 text-red-600 hover:bg-red-200 flex items-center justify-center transition-colors cursor-pointer" title="حذف کار">
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </div>
                            </td>
                        </tr> */}

                        {/* <!-- کار 3 --> */}
                        {/* <tr className="border-b border-gray-100 hover:bg-gray-50 fade-in">
                            <td className="py-4 px-6 text-center">
                                <button className="w-10 h-10 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 flex items-center justify-center transition-colors" title="علامت‌زدن به عنوان انجام شده">
                                    <i className="fas fa-check opacity-50"></i>
                                </button>
                            </td>
                            <td className="py-4 px-6">
                                <div className="font-medium text-gray-800">تماس با مشتری جدید</div>
                            </td>
                            <td className="py-4 px-6 text-center">
                                <div className="flex justify-center gap-3">
                                    <button className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 flex items-center justify-center transition-colors" title="بستن کار">
                                        <i className="fas fa-times"></i>
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-red-100 text-red-600 hover:bg-red-200 flex items-center justify-center transition-colors" title="حذف کار">
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </div>
                            </td>
                        </tr> */}

                        {/* <!-- کار 4 --> */}
                        {/* <tr className="border-b border-gray-100 hover:bg-gray-50 fade-in">
                            <td className="py-4 px-6 text-center">
                                <button className="w-10 h-10 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 flex items-center justify-center transition-colors" title="علامت‌زدن به عنوان انجام شده">
                                    <i className="fas fa-check opacity-50"></i>
                                </button>
                            </td>
                            <td className="py-4 px-6">
                                <div className="font-medium text-gray-800">انجام پروژه برنامه‌نویسی</div>
                            </td>
                            <td className="py-4 px-6 text-center">
                                <div className="flex justify-center gap-3">
                                    <button className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 flex items-center justify-center transition-colors" title="بستن کار">
                                        <i className="fas fa-times"></i>
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-red-100 text-red-600 hover:bg-red-200 flex items-center justify-center transition-colors" title="حذف کار">
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </div>
                            </td>
                        </tr> */}

                        {/* <!-- کار 5 --> */}
                        {/* <tr className="border-b border-gray-100 hover:bg-gray-50 fade-in">
                            <td className="py-4 px-6 text-center">
                                <button className="w-10 h-10 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 flex items-center justify-center transition-colors" title="علامت‌زدن به عنوان انجام شده">
                                    <i className="fas fa-check opacity-50"></i>
                                </button>
                            </td>
                            <td className="py-4 px-6">
                                <div className="font-medium text-gray-800">بررسی ایمیل‌ها</div>
                            </td>
                            <td className="py-4 px-6 text-center">
                                <div className="flex justify-center gap-3">
                                    <button className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 flex items-center justify-center transition-colors" title="بستن کار">
                                        <i className="fas fa-times"></i>
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-red-100 text-red-600 hover:bg-red-200 flex items-center justify-center transition-colors" title="حذف کار">
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </div>
                            </td>
                        </tr> */}

                        {/* <!-- حالت خالی (hidden) --> */}

                    </tbody>
                </table>
            </div>

            {/* <!-- پاورقی --> */}
            <div className="p-4 border-t border-gray-200 bg-gray-50 text-sm text-gray-600 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <i className="fas fa-info-circle"></i>
                    <span>برای تغییر وضعیت هر کار روی آیکون تیک بزنید</span>
                </div>
            </div>
        </div>
    );
}

export default TaskItem;
