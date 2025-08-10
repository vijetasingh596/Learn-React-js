import PropsDrillingChild2 from "./PropsDrillingChild2"

const PropsDrillingChild1=(props)=>{
    console.log(props);
    return (
        <div>
            <h1>this is child1 props</h1>
            <PropsDrillingChild2 data={props.data} arr={props.arr} obj={props.obj}/>
        </div>
    )
}
export default PropsDrillingChild1