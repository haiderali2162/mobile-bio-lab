import { Outlet } from 'react-router-dom'
// import Dashboard from '../pages/Dashboard'

const AdminDashboardLayout = () => {
    return (
        <div className='w-full bg-fill'>
            <div className='w-[80%] mx-auto'>
                {/* <div>
                    <Dashboard />
                </div> */}

                <div className='w-full bg-fill text-justify text-txt'>
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default AdminDashboardLayout