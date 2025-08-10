import CallBackChild from "./CallBackChild";

const CallBackParent=()=>{
    function getData(data){
        return "recieve data from child "+data
    }
    return(
        <div>
            <h1>this is callback parent</h1>
            <CallBackChild getData={getData}/>
        </div>
    )
}
export default CallBackParent;