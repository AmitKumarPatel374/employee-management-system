import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data,setLoggedInUserData }) => {
  return (
    <div id='taskList' className='h-[55%] flex items-center justify-start gap-5 np-wrap w-full py-5  mt-10 overflow-x-auto'>

      {data.tasks.map((e,idx) => {

      if (e.newTask) {
        return <NewTask key={idx} data={e} setLoggedInUserData={setLoggedInUserData} />
      }
      if (e.active) {
        return <AcceptTask key={idx} data={e} />
      }
      if (e.completedTask) {
        return <CompleteTask key={idx} data={e} />
      }
      if (e.failed) {
        return <FailedTask key={idx} data={e} />
      }

      })}

    </div>
  )
}

export default TaskList
