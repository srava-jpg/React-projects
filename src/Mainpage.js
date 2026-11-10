
import React, {useState} from 'react';
import Subpage1 from './Subpage1';
import './App.css'


const Mainpage = () => {

  const[value, setvalue] = useState("");
  const[updatevalue, setupdatevalue] = useState("");
const Changedata = (event) => {
  setvalue(event.target.value)
}

const Update = (e) => {
  e.preventDefault()
  setupdatevalue(value)
}



  return (
    <div className="parent">
      <div className="child1">
        
        <form onSubmit={Update}>
        <Subpage1 name={updatevalue}/>
        
      <input type="text" placeholder ="enter the name" className="input1" onChange ={Changedata}/> 
      
      <br/>
      <button className="child2" type="submit"> submit </button>

      
      
      </form>
      
      
      </div>
      

    </div>
  )
}

export default Mainpage
