import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const Navbar = () => {
    const location = useLocation();
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'));

    useEffect(() => {
        setToken(localStorage.getItem('token'));
        console.log("token inside navbar", token);
    }, [location, token]);

    const removeToken = () => {
        localStorage.removeItem("token");
    }

    return (
        <div className='flex justify-between items-center px-15 bg-nav-fill text-txt'>
            <div className="logo">
                <h1 className='text-heading text-3xl font-extrabold'>Mobile Bio Lab</h1>
            </div>

            <div className="nav-container flex">
                <div className="nav-item p-5">
                    <NavLink to="/" className="text-heading font-bold text-2xl">Home</NavLink>
                </div>
                {!token && (
                    <>
                        <div className="nav-item p-5">
                            <NavLink to="/login" className="">Login</NavLink>
                        </div>
                        <div className="nav-item p-5">
                            <NavLink to="/register" className="">Register</NavLink>
                        </div>
                    </>
                )}

                {token && (
                    <>
                        <div className="nav-item p-5"><NavLink to={localStorage.getItem('dashboard-type') === 'admin' ? "/admindashboard" : "/dashboard"} className="">Dashboard</NavLink></div>
                        <div className="nav-item p-5"><NavLink to={localStorage.getItem('dashboard-type') === 'admin' ? "/admindashboard/add-sample-types" : "/dashboard/sample-collection-form"} className="">Add Types</NavLink></div>
                        <div className="nav-item p-5"><NavLink to="/dashboard/sample-collection-form" className="">Sample Collection</NavLink></div>
                        <div className="nav-item p-5">
                            <NavLink to="/dashboard/logout" className="" onClick={() => { removeToken() }}>Logout</NavLink>
                        </div>
                    </>
                )}

            </div>
        </div>
    )
}

export default Navbar