import React from 'react'
import {Rnd} from 'react-rnd';
import "./window.scss";

const Window = ({children,width = "40vw", height = "60vh",windowName, setWindowsState }) => {
  return (
   <Rnd
   default={{
    x: 300,
    y: 100,
    width: width,
    height: height
   }}
   >
 <div className="window">
    <div className="nav">
        <div onClick={() => setWindowsState(state => ({ ...state, [windowName]: false }))} className="dots">
            <div className="dot red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
        </div>
        <div className="title">
          <p>  swarnaleepaul - dev</p>
        </div>
    </div>
    <div className="main-content">{children}</div>
 </div>
    </Rnd>
  )
}

export default Window