import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const AddEditUser: React.FC = () => {
    const { id } = useParams(); // id from /edit/:id
    const userId = id ? parseInt(id) : undefined;
    const navigate = useNavigate();

    const [fullname, setFullname] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('0'); // 0: user, 1: admin
    const [message, setMessage] = useState('');

    const token = localStorage.getItem('token');

    const fetchUser = async () => {
        if (userId) {
            try {
                const res = await axios.get(`http://localhost:3000/admin/users/${userId}`, {
                    headers: { "Authorization": `Bearer ${token}` }
                });
                const user = res.data;
                setFullname(user.fullname);
                setUsername(user.username);
                setEmail(user.email);
                setRole(String(user.role));
            } catch (err) {
                console.error(err);
                setMessage("Failed to load user data.");
            }
        }
    };

    useEffect(() => {
        fetchUser();
    }, []);

    const handleSubmit = async () => {
        try {
            const payload = { fullname, email, username, password, role: Number(role) };

            if (userId) {
                try {
                    const res = await axios.put(`http://localhost:3000/admin/users/${userId}`, payload, {
                        headers: { "Authorization": `Bearer ${token}` }
                    });

                    console.log("res for putting data.", res);
                } catch (err) {
                    console.error(err);
                    setMessage('Failed to update user.');
                }

                setMessage('User updated successfully.');
            } else {
                await axios.post(`http://localhost:3000/admin/users`, payload, {
                    headers: { "Authorization": `Bearer ${token}` }
                });
                setMessage('User added successfully.');
            }

            // Redirect to admin user list or another page
            setTimeout(() => {
                navigate('/admindashboard');
            }, 1000);
        } catch (err) {
            console.error(err);
            setMessage('Failed to save user.');
        }
    };

    return (
        <div className="max-w-md p-4 bg-fill rounded shadow-md mx-auto mt-6">
            <h2 className="text-xl font-bold mb-4">
                {userId ? 'Update User' : 'Add New User'}
            </h2>

            <input
                className="w-full p-2 border mb-2 rounded"
                placeholder="Full Name"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
            />

            <input
                className="w-full p-2 border mb-2 rounded"
                placeholder="E-Mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                className="w-full p-2 border mb-2 rounded"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={!!userId}
            />

            {!userId && (
                <input
                    type="password"
                    className="w-full p-2 border mb-2 rounded"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            )}

            <select
                className="w-full p-2 border mb-4 rounded text-txt bg-fill"
                value={role}
                onChange={(e) => setRole(e.target.value)}
            >
                <option value="0">User</option>
                <option value="1">Admin</option>
            </select>

            <button
                onClick={handleSubmit}
                className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
            >
                {userId ? 'Update User' : 'Add User'}
            </button>

            {message && <p className="mt-2 text-sm text-gray-600">{message}</p>}
        </div>
    );
};

export default AddEditUser;
