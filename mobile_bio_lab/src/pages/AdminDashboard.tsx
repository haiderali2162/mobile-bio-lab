import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { Chart } from 'react-chartjs-2';
import 'chart.js/auto';
// import AddEditUser from '../components/AddEditUser';

type User = { id: number; fullname: string; username: string; role: string; is_verified: number; };
type SampleCount = { id: number; fullname: string; sampleCount: number; };
type Reservation = { id: number; reservation_date: string; user_id: number; is_completed: number; };

const AdminDashboard: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [analytics, setAnalytics] = useState<SampleCount[]>([]);
    const [message, setMessage] = useState('');
    const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all');

    const token = localStorage.getItem('token');
    const navigate = useNavigate();

    const fetchUsers = async () => {
        const res = await axios.get('http://localhost:3000/admin/users', {
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (res.status !== 200 && res.status !== 201) {
            throw new Error(res.data.message);
        }
        setUsers(res.data);
    };

    const deleteUser = async (userId: number) => {
        const res = await axios.delete(`http://localhost:3000/admin/users/${userId}`, {
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (res.status !== 200 && res.status !== 201) {
            throw new Error(res.data.message);
        }
        fetchUsers();
    };

    const fetchAnalytics = async () => {
        const res = await axios.get('http://localhost:3000/admin/analytics/samples-per-user', {
            headers: { "Authorization": `Bearer ${token}` }
        });
        setAnalytics(res.data);
    };

    const verifyAdmin = async () => {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:3000/admin/admindashboard', {
            headers: { "Authorization": `Bearer ${token}` }
        });
        if (res.status !== 200 && res.status !== 201) {
            throw new Error(res.data.message);
        }

        if (res.data.user.role !== 1) {
            localStorage.removeItem('token');
            navigate('/login');
        }
        localStorage.setItem('dashboard-type', 'admin');
    };

    useEffect(() => {
        verifyAdmin();
        fetchUsers();
        fetchAnalytics();
        fetchReservations();
    }, []);

    // const updateReservation = async (resId: number) => {
    //     const newDate = prompt('New reservation date (YYYY-MM-DD):');
    //     const userId = prompt('Assigned user ID:');

    //     if (!newDate || !userId) return;

    //     await axios.put(`http://localhost:3000/admin/reservations/${resId}`, {
    //         reservationDate: newDate, userId: +userId
    //     }, { headers: { Authorization: `Bearer ${token}` } });
    //     setMessage('Reservation updated');
    // };

    const fetchReservations = async () => {
        const res = await axios.get('http://localhost:3000/admin/reservations', {
            headers: { "Authorization": `Bearer ${token}` }
        });
        setReservations(res.data);
    };

    // Toggle reservation pending/completed
    const toggleReservationStatus = async (resId: number, currentStatus: number) => {
        try {
            await axios.put(
                `http://localhost:3000/admin/reservation/status/${resId}`,
                { is_completed: currentStatus === 1 ? 0 : 1 },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchReservations();
        } catch (err) {
            console.error("Error updating reservation status:", err);
        }
    };

    const verifyUser = async (userId: number) => {
        await axios.put(`http://localhost:3000/admin/verify/user/${userId}`, {}, { headers: { Authorization: `Bearer ${token}` } });
        fetchUsers();
    };

    const getUserName = (userId: number) => {
        const user = users.find(u => u.id === userId);
        return user ? user.fullname : 'Unknown';
    };

    // Apply filter
    const filteredReservations = reservations.filter(r => {
        if (filter === 'completed') return r.is_completed === 1;
        if (filter === 'pending') return r.is_completed === 0;
        return true;
    });

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>

            <section className="mb-8">
                <h2 className="text-xl font-semibold mb-2">User Management</h2>

                <Link to="/admindashboard/user/add" className="bg-blue-600 text-white px-3 py-1 rounded mb-3 inline-block">Add User</Link>

                <table className="w-full border">
                    <thead className="bg-gray-200 text-heading">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Username</th>
                            <th>Role</th>
                            <th>Actions</th>
                            <th>Verified?</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.id}>
                                <td>{u.id}</td><td>{u.fullname}</td><td>{u.username}</td>
                                <td>{u.role}</td>
                                <td>
                                    <button onClick={() => { navigate(`/admindashboard/user/edit/${u.id}`) }}>Edit</button>
                                    <button onClick={() => { deleteUser(u.id); }}>Del</button>
                                </td>
                                <td>
                                    {u.is_verified === 1 ? 'Yes' :
                                        <button className='bg-blue-600 text-white px-3 py-1 rounded cursor-pointer'
                                            onClick={() => { verifyUser(u.id) }}>Verify</button>
                                    }
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-semibold mb-2">Sample Collection Stats</h2>
                <Chart
                    type="bar"
                    data={{
                        labels: analytics.map(a => a.fullname),
                        datasets: [{ label: '# Samples', data: analytics.map(a => a.sampleCount), backgroundColor: 'rgba(75,192,192,0.6)' }]
                    }}
                />
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-semibold mb-2">Manage Reservations</h2>
                {message && <p>{message}</p>}

                {/* Filter Dropdown */}
                <div className="mb-3">
                    <label className="mr-2 font-medium">Filter:</label>
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value as 'all' | 'completed' | 'pending')}
                        className="border px-2 py-1 rounded text-black bg-white"
                    >
                        <option value="all">All</option>
                        <option value="completed">Completed</option>
                        <option value="pending">Pending</option>
                    </select>
                </div>

                <table className="w-full border p-2">
                    <thead>
                        <tr className='p-2'>
                            <th>ID</th>
                            <th>Reservation Date</th>
                            <th>User ID</th>
                            <th>User Name</th>
                            <th>Actions</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredReservations.map(r => (
                            <tr key={r.id}>
                                <td>{r.id}</td>
                                <td>{r.reservation_date}</td>
                                <td>{r.user_id}</td>
                                <td>{getUserName(r.user_id)}</td>
                                <td className='p-1 space-x-2'>
                                    <button
                                        className='bg-blue-600 text-white px-3 py-1 rounded cursor-pointer'
                                        onClick={() => navigate(`/admindashboard/reservations/edit/${r.id}`)}
                                    >
                                        Update
                                    </button>
                                    <button
                                        className={`px-3 py-1 rounded cursor-pointer ${r.is_completed ? "bg-green-600 text-white" : "bg-gray-600 text-white"}`}
                                        onClick={() => toggleReservationStatus(r.id, r.is_completed)}
                                    >
                                        {r.is_completed ? "Mark Pending" : "Mark Completed"}
                                    </button>
                                </td>
                                <td>{r.is_completed === 1 ? 'Completed' : 'Pending'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </div>
    );
};

export default AdminDashboard;
