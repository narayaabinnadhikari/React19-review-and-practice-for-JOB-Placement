import React, {useState, useContext} from 'react'

import { UserDetailsContext } from './UserContext'
const UpdateUserProfile = () => {
    const {updateUser} = useContext(UserDetailsContext)

    const [newName, setNewName] = useState('')

    const handleSubmit =(e) => {
        e.preventDefault()

        if(newName.trim()) {
            updateUser(newName)
            setNewName('')
        }
    }
  return (
    <form onSubmit={handleSubmit}>
        <label>New Name: 
        <input type='text' value={newName} onChange={(e)=> setNewName(e.target.value)} placeholder='type here...' />
        </label>
        <button type='submit'> Change</button>
    </form>
  )
}

export default UpdateUserProfile