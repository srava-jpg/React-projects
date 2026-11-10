import { Array1 } from "./Data"
export const Nestedobject = () => {
    return(
        <div className="marquee">
       { Array1.map((variable) => {
            return(
                <div>
               {variable.id}<br/>
                
                {variable.name}<br/>
                {variable.email} <br/>
                {variable.address.street}
                </div>
            )
        })}
        </div>
    )
}