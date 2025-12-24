'use client'
import React, { useState } from 'react'

const AddUser = () => {
    const [name,setName]=useState('');
    const [email,setEmail]=useState('');
    const [age,setAge]=useState('');

    const AddUserData= async()=>{
        // console.log("User Data:",name,email,age);
        const res=await fetch('/api/users',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({
                name,
                email,
                age: parseInt(age)
            })
        });
        const data=await res.json();
        if(data.success){
            alert("User added successfully");
            setName('');
            setEmail('');
            setAge('');
        }else{
            alert("Failed to add user: "+data.error);
        }
        console.log("Response from API:",data);
    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Add User</h1>
        <form className="space-y-4">
          <div>
            <input 
              type="text" 
              placeholder='Name'
             value={name}
              onChange={(item)=>{
                setName(item.target.value)
              }} 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200" 
            />
          </div>
          <div>
            <input 
              type="email" 
              placeholder='Email'
              value={email}
              onChange={(item)=>setEmail(item.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200" 
            />
          </div>
          <div>
            <input 
              type="number" 
              placeholder='Age' 
              value={age}
              onChange={(item)=>setAge(item.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200" 
            />
          </div>
          <button 
          onClick={AddUserData}
          className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-200 font-semibold">
            Add User
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddUser