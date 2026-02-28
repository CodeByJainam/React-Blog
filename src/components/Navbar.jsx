import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { auth } from '../firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'

const Navbar = () => {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })

    return () => unsubscribe()
  }, [])

  const handleLogout = async () => {
    try {
      await signOut(auth)
      navigate('/auth')
      alert('Logged out successfully ✅')
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <div className="bg-blue-500 h-15 w-screen justify-between items-center flex px-8">
      <nav className='font-bold text-2xl text-black'>
        <ul className="flex gap-8">
          <li className=' hover:text-white '><Link to="/home">Home</Link></li>
          <li className=' hover:text-white '><Link to="/products">Products</Link></li>
          <li className=' hover:text-white '><Link to="/addproducts">Add Products</Link></li>
        </ul>
      </nav>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-black font-semibold text-lg">
              {user.displayName || user.email}
            </span>
            <button
              onClick={handleLogout}
              className='bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition'
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/auth"
            className='bg-white text-black px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition'
          >
            Login
          </Link>
        )}
      </div>
    </div>
  )
}

export default Navbar