import React from 'react'
import Header from '../other/Header'
import CreatTask from '../other/CreatTask'
import AllTask from '../other/AllTask'

const AdminDashboard = ({data,changeUser}) => {
  return (
    <div className='h-screen w-full p-7'>
      <Header data={data} changeUser={changeUser}  />
      <CreatTask />
      <AllTask />
    </div>
  )
}

export default AdminDashboard
