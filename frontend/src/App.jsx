
import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [users,setUsers] = useState([])
  useEffect(() => {
    fetch("http://localhost:8000/api/users")
      .then((res) => res.json())
      .then((result) => {
        setUsers(result.data);
      })
      .catch((error) => console.log(error));
  }, []);
  console.log(users)
 
  return (
    <>
     <div>
      <h1>All Users</h1>

      {users.map((user) => (
        <div key={user._id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <p>{user.age}</p>
        </div>
      ))}
    </div>
    </>
  )
}

export default App
