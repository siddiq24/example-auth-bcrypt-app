import { Link } from 'react-router-dom'

function Home() {

    return (
        <div className='flex flex-col justify-center items-center min-w-screen gap-8'>
            <p className='text-2xl'>WELLCOME TO HOME</p>
            <div className='flex gap-8'>
                <Link to={'/register'} className='border p-6 py-2 rounded-md text-blue-500 hover:bg-blue-100'>
                    Register
                </Link>
                <Link to={'/login'} className='border p-6 py-2 rounded-md text-blue-500 hover:bg-amber-100'>
                    Login
                </Link>
            </div>
        </div>
    )
}

export default Home
