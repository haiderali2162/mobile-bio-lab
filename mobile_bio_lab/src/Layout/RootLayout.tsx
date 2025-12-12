import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

const RootLayout = () => {
    return (
        <div className="flex flex-col min-h-screen text-black bg-white">
            {/* Sticky Navbar */}
            <header className="sticky top-0 z-50 bg-white shadow">
                <Navbar />
            </header>


            {/* Scrollable Content Area */}
            <main className="flex-1 overflow-y-auto">
                <Outlet />
            </main>
        </div>
    )
}

export default RootLayout