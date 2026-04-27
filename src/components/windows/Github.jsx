import React from 'react'
import githubData from "../../assets/github.json"
import MacWindow from './MacWindow'
import "./Github.scss"

const GitCard = ({ data = { id: 1, image: "", title: "", description: "", tags: [], repoLink: "", demoLink: "" } })=> {
    return <div className='card'>
        <img src={data.image} alt={data.title} />
        <h3>{data.title}</h3>
        <p>{data.description}</p>
        <div className='tags'>
            {data.tags.map((tag, index)=> <span key={index}>{tag}</span>)}
        </div>
        <div className='urls'>
            <a href={data.repoLink}>Repository</a>
            <a href={data.demoLink}>Demo</a>
        </div>
        </div>
};

const Github = ({windowName, setWindowsState}) => {
  return (
    <MacWindow windowName={windowName} setWindowsState={setWindowsState}>
        <div className='cards'>
            {
                githubData.map((items, index)=>{
                    return <GitCard key={index} data={items} />
                })
            }
        </div>
    </MacWindow>
  )
}

export default Github