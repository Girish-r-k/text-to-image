import { useState } from 'react'
import { assets } from '../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import React, {useContext} from 'react'
import { AppContext } from '../context/AppContext'

const Navbartemp = () => {
    const [showMenu, setShowMenu] = useState(false)
const {user, setShowLogin,logout,credit}=useContext(AppContext)
    const navigate = useNavigate()

    return (
        <div className='flex items-center justify-between py-4'>
            <Link to='/'>
                <img
                    src={assets.logo}
                    alt='logo'
                    className='w-28 sm:w-32 lg:w-40'
                />
            </Link>

            {user ? (
                <div className='flex items-center gap-2 sm:gap-3 '>
                    <button onClick={()=>navigate('/buy')} className='flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full'>
                        <img
                            className='w-5'
                            src={assets.credit_star}
                            alt=''
                        />
                        <p className='text-xs sm:text-sm font-medium text-gray-600'>Credit Left: {credit}</p>
                    </button>

                    <p className='text-gray-600 max-sm:hidden pl-4'>Hi, {user.name}</p>

                    <div className='relative'>
                        <img
                            src={assets.profile_icon}
                            alt='profile'
                            className='w-10 cursor-pointer'
                            onClick={() => setShowMenu(!showMenu)}
                        />

                        {showMenu && (
                            <div className='absolute top-full right-0 mt-2 z-[9999] bg-white border rounded-lg shadow-lg min-w-[120px]'>
                                <p
                                    className='px-4 py-2 cursor-pointer hover:bg-gray-100'
                                    onClick={() => {
                                        {logout()}
                                        setShowMenu(false)
                                    }}
                                >
                                    Logout
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <div className='flex items-center gap-2 sm:gap-5'>
                    <p
                        onClick={() => navigate('/buy')}
                        className='cursor-pointer'
                    >
                        Pricing
                    </p>

                    <button onClick={()=>setShowLogin(true)} className='bg-zinc-800 text-white px-7 py-2 sm:px-10 text-sm rounded-full'>
                        Login
                    </button>
                </div>
            )}
        </div>
    )
}

export default Navbartemp