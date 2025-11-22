import React from 'react'
import { ContextData, Data } from './ContextDatas'

export const Bcomponent = () => {
  return (
    <div style={{display:'flex', alignItems:'stretch', justifyContent:'center',backgroundColor:'#27312cff', textAlign:'center', width:'100%', }}>
    <ContextData.Consumer>
        {(nam1) => {
            return(
            <h2 style={{paddingRight: '8px'}}> My name is {nam1}. </h2>
            )
        }}
    </ContextData.Consumer>
    <Data.Consumer>
        {(age) => {
            return(
                <h2> I am {age} years old.</h2>
            )
        }}
    </Data.Consumer>
    </div>
  )
}
