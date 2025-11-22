import React from 'react'
import { ContextData, Data } from './ContextDatas'
import { useContext } from 'react'

export const AComponent = () => {

     const name = useContext(ContextData)
     const age = useContext(Data)
  return (
    <h4>My name is {name} and I am {age} years young.</h4>
   
  )
}
