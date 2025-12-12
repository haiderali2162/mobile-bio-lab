import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Reservation {
    id: number;
    reservation_date: string;
    user_id: number;
}

const OWBLAccess: React.FC = () => {
    const [date, setDate] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState<'success' | 'error' | ''>('');
    const [reservations, setReservations] = useState<Reservation[]>([]);

    const fetchReservations = async () => {
        try {
            const response = await axios.get('http://localhost:3000/samplecollection/reservations');
            setReservations(response.data);
        } catch (error) {
            console.error('Error fetching reservations:', error);
        }
    };

    const handleSubmit = async () => {
        const token = localStorage.getItem('token');

        try {
            const response = await axios.post(
                'http://localhost:3000/samplecollection/reserve',
                { reservationDate: date },
                { headers: { "Authorization": `Bearer ${token}` } }
            );
            setMessage(response.data.message);
            setStatus('success');
            fetchReservations(); // Refresh reservation list
        } catch (error: any) {
            setMessage(error.response?.data?.message || 'An error occurred');
            setStatus('error');
        }
    };

    useEffect(() => {
        fetchReservations();
    }, []);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-lg bg-white shadow-lg rounded-2xl p-6">
                <h2 className="text-3xl font-bold text-center text-purple-800 mb-6">
                    Reserve Mobile Bio Lab
                </h2>

                <label htmlFor="reservation-date" className="block text-gray-700 mb-1 font-medium">
                    Select Reservation Date
                </label>
                <input
                    id="reservation-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                <button
                    onClick={handleSubmit}
                    className="w-full bg-purple-700 hover:bg-purple-800 text-white font-semibold py-2 rounded-lg transition duration-200"
                >
                    Reserve Date
                </button>

                {message && (
                    <p className={`mt-4 text-center font-medium ${status === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                        {message}
                    </p>
                )}
            </div>

            <div className="w-full max-w-4xl mt-10">
                <h3 className="text-xl font-semibold text-center text-purple-700 mb-4">Reserved Dates</h3>
                <table className="w-full text-left border border-gray-300 rounded">
                    <thead className="bg-purple-100">
                        <tr>
                            <th className="px-4 py-2 border">ID</th>
                            <th className="px-4 py-2 border">Date</th>
                            <th className="px-4 py-2 border">User ID</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reservations.map(reservation => (
                            <tr key={reservation.id} className="hover:bg-purple-50">
                                <td className="px-4 py-2 border">{reservation.id}</td>
                                <td className="px-4 py-2 border">{reservation.reservation_date}</td>
                                <td className="px-4 py-2 border">{reservation.user_id}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-6">
                <Link
                    to="/dashboard"
                    className="inline-block px-6 py-2 text-lg font-semibold text-purple-700 border border-purple-700 rounded-full hover:bg-purple-700 hover:text-white transition duration-200"
                >
                    Back to Dashboard
                </Link>
            </div>
        </div>
    );
};

export default OWBLAccess;
