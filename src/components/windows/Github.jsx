import React from 'react'
import Window from './Window.jsx'
import "./github.scss"
import githubData from '../../assets/github.json';
const GitCard=({data={id:1,image:"",title:"",description:"",tags:[],repoLink:"",demoLink:""}})=>{
return <div className="card">
    <img src={data.image} alt={data.title}/>
    <h1>{data.title}</h1>
    <p className='desc'>{data.description}</p>
    <div className="tags">
        {data.tags.map((tag,idx)=>{
       return <p className='tag' key={idx}>{tag}</p>
        })}
    </div>

     <div className="urls">
            <a href={data.repoLink}>Repository</a>
            {data.demoLink && <a href={data.demoLink}>Demo link</a>}
        </div>
</div>
}
const Github = ({ windowName, setWindowsState }) => {
  return (
    <Window windowName={windowName} setWindowsState={setWindowsState}>
 <div className="cards">
    {githubData.map((item)=>{
  return <GitCard key={item.id} data={item}/>
    })}
 </div>
    </Window>
  )
}

export default Github