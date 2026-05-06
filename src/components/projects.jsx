import {React,createContext} from 'react'
import ProjectCard from './projectCard'
import { useState } from 'react'


 export const projectListContext = createContext()


function ProjectsProvider({children}) {

   

    

    const [projects,setProjects]=useState([])

    const addProjects = (project)=>{
         setProjects((prev) => [...prev, project]);
    }

    
    const deleteProject = (id)=>{
            setProjects((prev) => prev.filter((_, i) => i !== id));
    }

  return (
    
    <projectListContext.Provider value={{projects,setProjects,addProjects,deleteProject}}>
    {children}
    </projectListContext.Provider>

    

    
  )
}

export default ProjectsProvider
