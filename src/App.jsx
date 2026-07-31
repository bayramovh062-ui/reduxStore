import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from './redux/counterSlice'
import { store } from './redux/store'
import { getAllUsers } from './redux/userSlice'
import UserList from './components/UserList'

function App() {
  const [count, setCount] = useState(0)
  const dispatc = useDispatch()
  const users = useSelector((store) => {
    return store.users.user
  })

  useEffect(() => {
    dispatc(getAllUsers())
  }, [])

  return (
    <div>
      <div>
        {useSelector((store) => store.counter.value)}
      </div>
      <div>
        <button onClick={() => dispatc(increment())}>artir</button><button onClick={() => dispatc(decrement())}>azalt</button>
        {
          users && users.map((user) => {
            return <UserList key={user.id} user={user} />
          })
        }
      </div>
    </div>
  )
}

export default App
