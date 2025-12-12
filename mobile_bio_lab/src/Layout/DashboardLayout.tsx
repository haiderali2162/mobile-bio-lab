import { Outlet } from 'react-router-dom'
// import Dashboard from '../pages/Dashboard'

const DashboardLayout = () => {
    return (
        <div className='w-full bg-fill'>
            <div className='w-[80%] mx-auto'>
                {/* <div>
                    <Dashboard />
                </div> */}

                <div className='w-full bg-fill text-justify'>
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default DashboardLayout