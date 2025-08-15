import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const App = () => {
const theme =useSelector(state =>state.theme)
const dispatch =useDispatch()

const toggleTheme =()=>{
  dispatch({
    type: 'set theme',
    payload: theme ==='light' ? 'dark' : 'light'
  })
}

  return (
    <div
      style={{
        background: theme === 'light' ? '#fff' : '#222',
        color: theme === 'light' ? '#000' : '#fff',
        height: '100vh',
        textAlign: 'center',
        paddingTop: '50px'
      }}
      >
        <h1>Current Theme: {theme}</h1>
        <button onClick={toggleTheme}>Toggle Theme</button>
      
    </div>
  )
}

export default App
