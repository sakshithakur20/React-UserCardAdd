
import React from 'react'

const  UserCard =({user}) =>{
  return (
    <div className='p-4 border-gray-400 h-fit w-55  bg-white'>
        <div className='  h-50 rounded overflow-hidden'>
            <img className='h-full w-full rounded-3xl' src={user.image}></img>
        </div>
    <div>
        <h1> <span className='font-bold'>Name :</span>{user.name}</h1>
        <p><span className='font-bold'>Email :</span>{user.email}</p>
    </div>
    {/* <button className='font-bold'>Delete</button> */}
    </div>
  )
}

export default UserCard