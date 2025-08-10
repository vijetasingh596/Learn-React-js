import PropsDrillingChild1 from "./PropsDrillingChild1"

const PropsDrillingParent=()=>{

    let data="hellow";
    let arr=[10,20,30];
    let obj={
        id:1,
        ename:"raj"
    }
    return (
        <div>
            <h1>this is parent props</h1>
            <PropsDrillingChild1 data={data} arr={arr} obj={obj}/>
        </div>
    )
}
export default PropsDrillingParent