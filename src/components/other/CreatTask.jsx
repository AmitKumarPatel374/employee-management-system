import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreatTask = () => {

  const [userData, setUserData] = useContext(AuthContext)

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [asignTo, setAsignTo] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  const [newTask, setNewTask] = useState({})


  const submitHandler = (e) => {
    e.preventDefault(); 
    const taskObj = {
      title,
      date,
      category,
      description,
      active: false,
      newTask: true,
      completedTask: false,
      failed: false
    };

    // setNewTask({ title, date, category, description, active: false, newTask: true, completedTask: false, failed: false })

    const updatedEmployees = userData.employees.map(emp => {
      if (emp.firstName === asignTo) {
        return {
          ...emp,
          tasks: [...emp.tasks, taskObj],
          taskCount: {
            ...emp.taskCount,
            newTask: emp.taskCount.newTask + 1
          }
        };
        
      }
      console.log(emp);
      
      return emp;
    });

    setUserData({
      ...userData,
      employees: updatedEmployees
    });

    setAsignTo('');
    setCategory('')
    setDate('')
    setDescription('')
    setTitle('')

  }

  return (
    <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='flex text-white flex-wrap w-full  items-start justify-between'>
        <div className='w-1/2'>
          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
            <input
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
              }}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 placeholder:text-gray-500'
              type="text" name="" placeholder='Make a UI design' />
          </div>
          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
            <input
              value={date}
              onChange={(e) => {
                setDate(e.target.value)
              }}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 text-gray-500'
              type="date" />
          </div>

          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Assign to</h3>
            <input
              value={asignTo}
              onChange={(e) => {
                setAsignTo(e.target.value)
              }}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 placeholder:text-gray-500'
              type="text" name="" id="" placeholder='Employee name' />
          </div>

          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
            <input
              value={category}
              onChange={(e) => {
                setCategory(e.target.value)
              }}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 placeholder:text-gray-500'
              type="text" placeholder='design , dev etc' />
          </div>
        </div>

        <div className='w-1/2'>
          <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
          <textarea
            value={description}
            onChange={(e) => {
              setDescription(e.target.value)
            }}
            className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400 placeholder:text-gray-500'
            placeholder='Write description here' name="" cols="30" row="10"></textarea>

          <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full '>Ceate Task</button>
        </div>

      </form>
    </div>
  )
}

export default CreatTask
