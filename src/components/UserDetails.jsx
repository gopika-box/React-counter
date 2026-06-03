import React from 'react'

function UserDetails({username,email,age}) {
  return (
    <div>
        <h1>{username}</h1>
        <h1>{email}</h1>
        <h1>{age}</h1>
    </div>
  )
}

export default UserDetails