import React from 'react'
import './app.scss'
import Doc from './components/Doc'
import Nav from './components/Nav'
import Window from './components/windows/Window'
const App = () => {
  return (
<main>
  <Nav/>
  <Doc/>
  <Window/>
</main>  

)
}

export default App