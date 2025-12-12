import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Sample {
    id: number;
    user_id: number;
    sample_id: number;
    sample_type: string;
    date: string;
    time: string;
    field_condition: string;
    geolocation: string;
    // userRole: string;
}

const PostedSamples: React.FC = () => {
    const [samples, setSamples] = useState<Sample[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchSamples = async () => {
        console.log('inside the fetch samples in Posted Samples');
        setLoading(true);
        try {
            const token = localStorage.getItem("token");
            const res = await axios.get("http://localhost:3000/samplecollection/getusersamples", {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            console.log("response of the request inside posted samples", res);

            setSamples(res.data);
        } catch (err) {
            console.error("Error fetching samples:", err);
            setError("Failed to fetch samples. Please logout and relog again");
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (sampleId: number) => {
        console.log("Edit sample:", sampleId);
        // Redirect to edit form or open modal
    };

    const handleDelete = async (sampleId: number) => {
        const confirm = window.confirm("Are you sure you want to delete this sample?");
        if (!confirm) return;

        try {
            const token = localStorage.getItem("token");
            await axios.delete(`http://localhost:3000/samplecollection/delete/${sampleId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setSamples(prev => prev.filter(sample => sample.sample_id !== sampleId));
        } catch (err) {
            console.error("Delete error:", err);
        }
    };

    useEffect(() => {
        fetchSamples();
    }, []);

    return (
        <div className="w-full p-5">
            <h1 className="text-2xl font-bold text-heading mb-4">Posted Samples</h1>

            {loading ? (
                <p>Loading samples...</p>
            ) : error ? (
                <p className="text-red-500">{error}</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full border border-purple-500 text-left text-heading">
                        <thead className="bg-purple-200">
                            <tr>
                                <th className="p-2 border">ID</th>
                                <th className="p-2 border">Sample ID</th>
                                <th className="p-2 border">Sample Type</th>
                                <th className="p-2 border">Date</th>
                                <th className="p-2 border">Time</th>
                                <th className="p-2 border">Field Condition</th>
                                <th className="p-2 border">Geolocation</th>
                                <th className="p-2 border">User ID</th>
                                <th className="p-2 border">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {samples.map(sample => (
                                <tr key={sample.sample_id} className="hover:bg-purple-50 hover:text-black">
                                    <td className="p-2 border">{sample.id}</td>
                                    <td className="p-2 border">{sample.sample_id}</td>
                                    <td className="p-2 border">{sample.sample_type}</td>
                                    <td className="p-2 border">{sample.date}</td>
                                    <td className="p-2 border">{sample.time}</td>
                                    <td className="p-2 border">{sample.field_condition}</td>
                                    <td className="p-2 border">{sample.geolocation}</td>
                                    <td className="p-2 border">{sample.user_id}</td>
                                    <td className="p-2 border space-x-2">
                                        <button
                                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                                            onClick={() => handleEdit(sample.sample_id)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                                            onClick={() => handleDelete(sample.sample_id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default PostedSamples;
