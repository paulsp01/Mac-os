import React from 'react'
import Window from './Window.jsx'
import "./resume.scss"

const Resume = ({ windowName, setWindowsState }) => {
  return (
   
    <Window windowName={windowName} setWindowsState={setWindowsState}>
        <div className='resume-window'>
            <embed src="/resume.pdf" frameBorder="0" title="Resume" ></embed>

        </div>

    </Window>
  )
}

export default Resume