import React, {useState} from 'react'

const Postfetch = () => {
const[name, setName] = useState("");         {/*  We set the state as " " empty string */}
const[email, setEmail] = useState("")
const[address, setAddress] = useState("")
const[details, setDetails] = useState([])


const Final = async(e) => {         {/* It sets a timer i.e; it stops the other functions until it executes */}
    e.preventDefault();             {/* Normally, when an HTML form is submitted, the browser tries to reload the page. preventDefault() stops that default behavior. */}
    const save = {name, email, address};        {/* enter sravan then it becomes name : sravanThis creates a javascript object like name : name, email:email.  If i  */}
    setDetails([...details, save]);      {/* ...details copies the existing students. "save" adds the new students */}
    console.log(save)
}

  return (
    <div className="fetch">
        <div className="fetch1">
        <form onSubmit={Final}>         {/* When i press on submit button then it goes to Final function */}
            <h2> STUDENT DETAILS </h2>
        <label>  name </label><br/>
        <input type="text" name= "name" onChange = {(event) => setName(event.target.value)}/><br/>
{/* if we enter any value to name then seTname takes that input by using event.target.value    */}

         <label>  email </label> <br/>
        <input type="email" name= "email" onChange = {(event) => setEmail(event.target.value)}/> <br/>

         <label>  address </label> <br/>
        <input type="text"  name= "address" onChange = {(event) => setAddress(event.target.value)}/> <br/>
        <button> submit </button> <br/>
        </form>

        <h2> other details </h2>

{/*  This is used to display the content. Here map goes with each element. student is the parameter. Suppose we enter sravan as name then student = sravan object */}
        {details.map((student) => (
            <div>
                name : {student.name} <br/>
                email : {student.email} <br/>
                address : {student.address} <br/>
            </div>
        )
        )}
        </div>

    </div>
  )
}


export default Postfetch
