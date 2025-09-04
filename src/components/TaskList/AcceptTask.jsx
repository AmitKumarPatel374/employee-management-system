import React, { useContext } from 'react'
import CompleteTask from './CompleteTask';
import FailedTask from './FailedTask';
import { AuthContext } from '../../context/AuthProvider';

const AcceptTask = ({ data }) => {
  const [userData, setUserData] = useContext(AuthContext);
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const updateTaskStatus = (status) => {
    const updatedEmployees = userData.employees.map(emp => {
      if (emp.email === loggedInUser.data.email) {
        return {
          ...emp,
          tasks: emp.tasks.map(task => {
            if (task.title === data.title) {
              if (status === "completed") {
                return { ...task, active: false, completedTask: true };
              } else if (status === "failed") {
                return { ...task, active: false, failed: true };
              }
            }
            return task;
          }),
          taskCount: {
            ...emp.taskCount,
            active: emp.taskCount.active - 1,
            completedTask:
              status === "completed"
                ? emp.taskCount.completedTask + 1
                : emp.taskCount.completedTask,
            failed:
              status === "failed"
                ? emp.taskCount.failed + 1
                : emp.taskCount.failed,
          },
        };
      }
      return emp;
    });

    const updatedData = { ...userData, employees: updatedEmployees };
    setUserData(updatedData);
    localStorage.setItem("projectData", JSON.stringify(updatedData));

    const updatedLoggedInUser = {
      ...loggedInUser,
      data: updatedEmployees.find(e => e.email === loggedInUser.data.email)
    };
    localStorage.setItem("loggedInUser", JSON.stringify(updatedLoggedInUser));
  };

  return (
    <div className='text-white flex-shrink-0 p-5 h-[325px] w-[300px] bg-red-400 rounded-xl'>
      <div className='flex justify-between items-center'>
        <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
        <h4 className='text-sm'>{data.date}</h4>
      </div>

      <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
      <p className='text-sm mt-2'>{data.description}</p>

      <div className='flex justify-between mt-4'>
        <button
          onClick={() => updateTaskStatus("completed")}
          className='bg-green-500 py-1 px-2 text-sm rounded cursor-pointer'
        >
          Mark as Completed
        </button>
        <button
          onClick={() => updateTaskStatus("failed")}
          className='bg-red-500 py-1 px-2 text-sm rounded cursor-pointer'
        >
          Mark as Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
