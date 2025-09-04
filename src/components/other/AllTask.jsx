import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
    const [userData,setUserData] = useContext(AuthContext);

    return (
        <div className='bg-[#1c1c1c] p-5 mt-5 rounded h-60 '>
            <div className='text-lg font-medium bg-red-400 mb-2 py-2 px-4 flex justify-between rounded text-white'>
                <h2 className='w-1/5'>Employee Name</h2>
                <h2 className='w-1/5'>New Task</h2>
                <h2 className='w-1/5'>Active Task</h2>
                <h2 className='w-1/5'>Completed</h2>
                <h2 className='w-1/5'>Failed</h2>
            </div>

            <div id='AllTask' className='h-[80%] overflow-auto'>
                {userData.employees.map((e,idx) => {
                    return (
                        <div key={idx} className='border border-emerald-500 border-2 mb-2 py-2 px-4 flex justify-between rounded'>
                            <h2 className='text-lg font-medium w-1/5 text-white'>{e.firstName}</h2>
                            <h2 className='text-lg font-medium w-1/5 text-blue-500'>{e.taskCount.newTask}</h2>
                            <h2 className='text-lg font-medium w-1/5 text-yellow-300'>{e.taskCount.active}</h2>
                            <h2 className='text-lg font-medium w-1/5 text-orange-500'>{e.taskCount.completedTask}</h2>
                            <h2 className='text-lg font-medium w-1/5 text-red-600'>{e.taskCount.failed}</h2>
                        </div>
                    )
                })}
            </div>

        </div>
    )
}

export default AllTask
