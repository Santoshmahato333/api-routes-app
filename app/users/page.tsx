'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

const Page = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const data = await fetch('http://localhost:3001/api/users', {
        cache: 'no-store'
      });
      const jsonData = await data.json();
      setUsers(jsonData.data || jsonData);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id: number, name: string) => {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      try {
        const res = await fetch(`http://localhost:3001/api/users/${id}`, {
          method: 'DELETE',
        });

        const data = await res.json();

        if (res.ok && data.success) {
          alert('User deleted successfully!');
          fetchUsers(); // Refresh the list
        } else {
          alert(`Failed to delete user: ${data.error || 'Unknown error'}`);
        }
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Failed to delete user');
      }
    }
  };

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Users List</h1>
          <Link 
            href="/adduser"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition duration-200 font-semibold"
          >
            Add User
          </Link>
        </div>
        
        <div className="space-y-6">
          {
            users.map((item: User) => {
              return(
                <div key={item.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition duration-200">
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">{item.name}</h2>
                      <p className="text-gray-600 mb-1">{item.email}</p>
                      <p className="text-gray-500">Age: {item.age}</p>
                    </div>
                    <div className="flex gap-3 ml-6">
                      <Link 
                        href={`/users/${item.id}/update`}
                        className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition duration-200 font-semibold"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(item.id, item.name)}
                        className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition duration-200 font-semibold"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })  
          }
        </div>
      </div>
    </div>
  )
}

export default Page