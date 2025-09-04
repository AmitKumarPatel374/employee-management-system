import React from 'react'
import Header from '../other/Header'
import TaskListCount from '../other/TaskListCount'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({data,changeUser,setLoggedInUserData}) => {
  return (
    <div className='p-10 bg-[#1C1C1C] h-screen'>
      {/* <h1>{data.id}</h1> */}
      <Header data={data} changeUser={changeUser} />
      <TaskListCount data={data}  />
      <TaskList data={data} setLoggedInUserData={setLoggedInUserData} />
      
    </div>
  )
}

export default EmployeeDashboard
