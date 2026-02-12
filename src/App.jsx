
import React, { useContext } from 'react'
import Sidebar from './components/Sidebar/Sidebar'
import Main from './components/Main/Main'
import { Context } from './context/Context'

const App = () => {
  const { user } = useContext(Context);
  return (
    <>
      {user && <Sidebar />}
      <Main />
    </>
  )
}

export default App
