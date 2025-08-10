import PropChild1 from "./PropChild1"
import PropChild2 from "./PropChild2"
const PropParent1=()=>{
    let data="hello react"
    let arr=[10,20,30]
    let obj={
        id:1,
        ename:"rohan"
    }
    return(
        <div>
            <h1>i am parent props</h1>
            <PropChild1 data={data} prop1={arr} prop2={obj}/>
            <PropChild2 propdata={{data,arr,obj}}/>
        </div>
    )
}
export default PropParent1