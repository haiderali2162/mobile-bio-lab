import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

type Reservation = {
    id: number;
    reservation_date: string;
    user_id: number;
    is_completed: number;
};

const UpdateReservation: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [reservation, setReservation] = useState<Reservation | null>(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchReservation = async () => {
            try {
                const res = await axios.get(
                    `http://localhost:3000/admin/reservations/${id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                setReservation(res.data);
            } catch (err) {
                console.error("Error fetching reservation:", err);
                setMessage("Failed to load reservation");
            } finally {
                setLoading(false);
            }
        };
        fetchReservation();
    }, [id, token]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        if (!reservation) return;
        const { name, value } = e.target;
        setReservation({ ...reservation, [name]: value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!reservation) return;

        try {
            await axios.put(
                `http://localhost:3000/admin/reservations/${id}`,
                {
                    reservationDate: reservation.reservation_date,
                    userId: +reservation.user_id,
                    isCompleted: +reservation.is_completed,
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMessage("Reservation updated successfully!");
            setTimeout(() => navigate("/admindashboard"), 1500); // redirect after success
        } catch (err) {
            console.error("Error updating reservation:", err);
            setMessage("Update failed. Try again.");
        }
    };

    if (loading) return <p>Loading reservation...</p>;
    if (!reservation) return <p>No reservation found.</p>;

    return (
        <div className="p-6 max-w-lg mx-auto bg-white rounded-lg shadow dark:bg-gray-800 dark:text-white">
            <h1 className="text-2xl font-bold mb-4">Update Reservation</h1>
            {message && (
                <p className="mb-4 text-center text-blue-600 font-medium">{message}</p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block mb-2 text-sm font-medium">Reservation Date</label>
                    <input
                        type="date"
                        name="reservation_date"
                        value={reservation.reservation_date}
                        onChange={handleChange}
                        className="border rounded w-full p-2 dark:bg-gray-700"
                    />
                </div>

                <div>
                    <label className="block mb-2 text-sm font-medium">User ID</label>
                    <input
                        type="number"
                        name="user_id"
                        value={reservation.user_id}
                        onChange={handleChange}
                        className="border rounded w-full p-2 dark:bg-gray-700"
                    />
                </div>

                <div>
                    <label className="block mb-2 text-sm font-medium">Status</label>
                    <select
                        name="is_completed"
                        value={reservation.is_completed}
                        onChange={handleChange}
                        className="border rounded w-full p-2 dark:bg-gray-700"
                    >
                        <option value={0}>Pending</option>
                        <option value={1}>Completed</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Update Reservation
                </button>
            </form>
        </div>
    );
};

export default UpdateReservation;
