import React from 'react'

const Header = ({data,changeUser}) => {
  // console.log(data);

  if (!data) return null;

  const logOutUser =()=>{
    localStorage.setItem('loggedInUser','');
    // window.location.reload();
    changeUser('');
  }
  
  return (
    <div className='flex items-end justify-between text-white'>
      <h1 className='text-2xl font-medium'>Hello <br /><span className='3xl font-semibold text-white'>👋{data.firstName} </span> </h1>
      <button onClick={logOutUser} className='bg-red-500 text-lg font-medium text-white px-5 py-2 rounded-sm cursor-pointer'>Log Out</button>
    </div>
  )
}

export default Header
