import { useEffect } from "react"
function Estructura(){
    useEffect(() => {
        alert("carga de componente")
        console.log("ejecutar")

    },[contador])
    return(
        <div>
            <h1>estructura UseEffect</h1>
        </div>
    )
}
export default Estructura