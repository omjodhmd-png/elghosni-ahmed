import { useState } from "react";



 function Test(){
   // return(
   //   <h1>{ary.name}</h1>
   // )









//     const [ahmed, setahmed]=useState("")
//     const [smiya,setSmiya]=useState(false)
//     const [shek,setShek]=useState("")
//     const handelClick=()=>{
//       setSmiya(true)
//       setShek(ahmed)

     
//     }
//    return(
//     <dev>
//         <input type="text" onChange={(e)=>setahmed(e.target.value)}></input>
//         {smiya===true?shek:""}
//         <button onClick={handelClick} >CHANG</button>
//     </dev>
// )









const [ahmed,setAhmed]=useState("")
const[smiro,setSmiro]=useState("")

      return(
         <div>
              <input type="text" onChange={(e)=>setAhmed(e.target.value)}/>
              {smiro}
              <button onClick={()=>setSmiro(ahmed)}>urh</button>


         </div>
      )
      





















}
export default Test;
