import React, {useContext} from 'react'

import { UserDetailsContext } from './UserContext'
import UpdateUserProfile from './UpdateUserProfile'

const UserProfile = () => {
    const {user} = useContext(UserDetailsContext)

  return (
    <>
    <p>Applying ContextAPI with useContext hook here below.</p>
    <h4 style={{textDecoration:'underline'}}>User Profile</h4>
    <h5>Name: {user.name}</h5>
    <UpdateUserProfile />
    </>
  )
}

export default UserProfile