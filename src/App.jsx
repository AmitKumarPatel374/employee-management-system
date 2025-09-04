import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import SignUp from './components/Auth/SignUp'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const [userData,setUserData] = useContext(AuthContext);

  useEffect(()=>{
   const loggedInUser = localStorage.getItem('loggedInUser');

   if (loggedInUser) {
    const userData = JSON.parse(loggedInUser);
    setUser({ role: userData.role});
    setLoggedInUserData(userData.data)
   }
  },[])
  
 
  const handleLogin = (email, password) => {
    if (userData) {
      const admin =  userData.admin.find((e)=> e.email == email && e.password == password);
      if (admin) {
        setUser({role:'admin'});
        setLoggedInUserData(admin);
        localStorage.setItem('loggedInUser', JSON.stringify({role:'admin',data:admin}));
      }

      const employee = userData.employees.find((e)=> e.email == email && e.password == password);
      if (employee) {
        setUser({role:'employee'});
        setLoggedInUserData(employee);
        localStorage.setItem('loggedInUser', JSON.stringify({role:'employee',data:employee}))
      }
    }
    
    else {
      alert("Invalid Credentials");
    }
  }

  return (
    <div>
      {!user ? <Login handleLogin={handleLogin} /> : ''}

      {user?.role === 'admin' && <AdminDashboard changeUser={setUser}  data={loggedInUserData} />}
      {user?.role === 'employee' && <EmployeeDashboard changeUser={setUser} data={loggedInUserData} setLoggedInUserData={setLoggedInUserData} />}
    </div>
  )
}

export default App
