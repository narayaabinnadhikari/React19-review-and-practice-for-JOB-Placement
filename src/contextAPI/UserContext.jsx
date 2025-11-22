import { createContext, useState } from "react";

const UserDetailsContext = createContext()

const UserDetailsProvider = ({children}) => {
   const [user, setUser] =  useState({name:"Balaram"})

   const updateUser = (newName) => {
    setUser({name: newName})
   }

   return (
    <UserDetailsContext.Provider value={{user, updateUser }}>
        {children}
    </UserDetailsContext.Provider>
   )
}

export { UserDetailsContext, UserDetailsProvider }