import React, { useReducer, useEffect } from 'react'

const intial = "intial"
const start = "start"
const end = "end"

const obj = {
    loading:true,
    success : null,
    fail : null
}

const Declarestate = (state, action) => {
    switch(action.ref){
        case intial:
            return{...state, loading:true, fail:null}
            case start:
                return{...state, loading:false, success:action.payload}
                case end:
                    return{...state, loading:false, fail:action.payload}
    default :
        return state;
    }
};
    

const Usereducer = () => {
    const[state, dispatch] = useReducer(Declarestate, obj);

    const Anotherfun = async() => {
        try{
    dispatch({ref :intial})
    const response = await fetch("https://jsonplaceholder.typicode.com/posts")
    const UpdatedData = await response.json();

            dispatch({ref :start, payload: UpdatedData});

        }
        catch(error){
            dispatch({ref:end, payload: error.message});

        
    }
};

useEffect(() => {
    Anotherfun();
  }, []);



  return (
    <div>
        {state.loading && <p> it is loading</p>} 
        {state.success &&(
            <div>
        {state.success.map((item) => {
            return(
                <div> {item.userId} </div>
            );
        })}
        </div>
  )}
        {state.fail && (<p> something is wrong: {state.fail} </p>)}
    </div>
  );
};

export default Usereducer
