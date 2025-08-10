import React from 'react'
import { createContext } from 'react'
import Parent1 from './Parent1';
export const myContextStore=createContext();//return object
function Context1() {

    let data="hello context in react";
  return (
    <div>
        <myContextStore.Provider value={data}>

        <Parent1/>
        </myContextStore.Provider>
    </div>
  )
}

export default Context1