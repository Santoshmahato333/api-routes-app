'use client'
import { useRouter } from 'next/navigation';
import { useState, useEffect, use } from 'react';

// Update User Component - allows editing existing user information
export default function UpdateUser({ params }: { params: Promise<{ id: string }> }) {
  // Initialize router for navigation
  const router = useRouter();
  
  // Unwrap the params Promise to get the user ID from URL
  const { id } = use(params);
  
  // State to store user data (name, email, age as strings for controlled inputs)
  const [user, setUser] = useState({ name: '', email: '', age: '' });
  
  // Loading state to show loading indicator while fetching user data
  const [loading, setLoading] = useState(true);

  // Fetch user data when component mounts or ID changes
  useEffect(() => {
    const fetchUser = async () => {
      try {
        // Make GET request to fetch user by ID
        const res = await fetch(`http://localhost:3001/api/users/${id}`);
        const data = await res.json();
        
        // Populate form with existing user data
        // Convert age to string for controlled input, use empty string as fallback
        setUser({
          name: data.name || '',
          email: data.email || '',
          age: data.age?.toString() || ''
        });
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        // Set loading to false after fetch completes (success or error)
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]); // Re-run effect if ID changes

  // Handle form submission to update user
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission behavior
    
    try {
      // Make PUT request to update user data
      const res = await fetch(`http://localhost:3001/api/users/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json', // Specify JSON content type
        },
        body: JSON.stringify({
          name: user.name,
          email: user.email,
          age: parseInt(user.age) // Convert age back to number for API
        }),
      });

      // Parse response to check success status
      const data = await res.json();

      // Check if update was successful
      if (res.ok && data.success) {
        alert('User updated successfully!');
        router.push('/users'); // Redirect to users list page
      } else {
        // Show error message from API or generic message
        alert(`Error: ${data.error || 'Failed to update user'}`);
      }
    } catch (error) {
      console.error('Error updating user:', error);
      alert('Failed to update user');
    }
  };

  // Show loading state while fetching user data
  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        {/* Page heading */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Update User</h1>
        
        {/* Update form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name input field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })} // Update name in state
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
              required
            />
          </div>
          
          {/* Email input field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })} // Update email in state
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
              required
            />
          </div>
          
          {/* Age input field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
            <input
              type="number"
              value={user.age}
              onChange={(e) => setUser({ ...user, age: e.target.value })} // Update age in state
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
              required
            />
          </div>
          
          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-200 font-semibold"
          >
            Update User
          </button>
          
          {/* Cancel button - navigates back to users list */}
          <button
            type="button"
            onClick={() => router.push('/users')}
            className="w-full bg-gray-200 text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition duration-200 font-semibold"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}
