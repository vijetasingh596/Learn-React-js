import FBC from "./all_topics/01_typeOfComponet/FBC"
import CBC from "./all_topics/01_typeOfComponet/CBC.JSX"
import CounterInFBC from "./all_topics/02_states/CounterInFBC"
import StatesInFbc from "./all_topics/02_states/StatesInFbc"
import PropParent1 from "./all_topics/03_props/PropParent1"
import PropsDrillingParent from "./all_topics/04_propsDrilling/PropsDrillingParent"
import CallBackParent from "./all_topics/05_callBack/CallBackParent"
import Context1 from "./all_topics/07_context/Context1"
import Context2 from "./all_topics/07_context/Context2"
import ParentX from "./all_topics/07_context/ParentX"
import ChildrenProps from "./all_topics/09_childrenProps/ChildrenProps"
import Card from "./all_topics/08_reactCss/Card"
import TodoWrapper from "./task1/TodoWrapper"
import ControllForms2 from "./all_topics/10_controllForm/ControllForms2"
import UnControllForm from "./all_topics/11_uncontrollForm/UnControllForm"
import FetchApi from "./all_topics/13_fetch/FetchApi"
import FetchApi2 from "./all_topics/13_fetch/FetchApi2"
import FetchProduct from "./all_topics/13_fetch/FetchProduct"
import FetchTask1 from "./all_topics/13_fetch/FetchTask1"
import Flags from "./all_topics/14_customHook/Flags"
import { Link, Route, Routes } from "react-router"
import Home from "./all_topics/20_routes/Home"
import About from "./all_topics/20_routes/About"
import MemoExample from "./all_topics/17_memo/MemoExample"
import ParentA1 from "./all_topics/18_Hoc/ParentA1"


const App=()=>{
    return (
        <>
        {/* <FBC/> */}
        {/* <CBC/> */}
        {/* <StatesInFbc/> */}
        {/* <CounterInFBC/> */}
        {/* <PropParent1/> */}
        {/* <PropsDrillingParent/> */}
        {/* <CallBackParent/> */}
        {/* <Context1/> */}
        {/* <Context2>
            <ParentX/>
        </Context2> */}
        {/* <ChildrenProps/> */}
        {/* <Card/> */}
        {/* <TodoWrapper/> */}
        {/* <ControllForms2/> */}
        {/* <UnControllForm/> */}
        {/* <FetchApi/> */}
        {/* <FetchApi2/> */}
        {/* <FetchProduct/> */}
        {/* <FetchTask1/> */}
        {/* <Flags/> */}
        {/* <Link to="/">Home Page</Link><br />
        <Link to="/About">About Page</Link>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/About" element={<About/>}/>
        </Routes> */}
        {/* <MemoExample/> */}
        <ParentA1/>
        </>
    )
}
export default App