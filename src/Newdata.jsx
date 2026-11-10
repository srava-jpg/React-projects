import React, {useState, useEffect} from 'react'

const variable = "https://jsonplaceholder.typicode.com/posts";
console.log(variable)

const Newdata = () => {
    const[user, setUser] = useState([])

    const Tofetch = async() => {
        const store = await fetch(variable)
        const json = await store.json()
        setUser(json)
    }
    
    useEffect( () => {
        console.log(Tofetch())
    },[]);
  return (
    <div>
        {user.map( (data)=> {
            return(
                <div>
            {data.id}
            </div>
            )
        })}
    </div>
  )
}

export default Newdata
