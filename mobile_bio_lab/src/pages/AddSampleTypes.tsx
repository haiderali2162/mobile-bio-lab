import React, { useState, useEffect } from "react";
import axios from "axios";

interface SampleType {
    id: number;
    sample_type: string;
}

const AddSampleTypes = () => {
    const [sampleTypes, setSampleTypes] = useState<SampleType[]>([]);
    const [newType, setNewType] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchSampleTypes = async () => {
        setLoading(true);
        try {
            const res = await axios.get("http://localhost:3000/admin/sampletypes", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });

            // FIXED: Correct data path
            setSampleTypes(res.data.data);
        } catch (err) {
            setError("Failed to fetch sample types");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSampleTypes();
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://localhost:3000/admin/sampletypes",
                { newType },
                { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
            );

            // FIXED: append new object with id + type
            setSampleTypes((prev) => [
                ...prev,
                { id: res.data.id, sample_type: newType },
            ]);

            setNewType("");
        } catch (err) {
            setError("Failed to add sample type");
        }
    };

    const handleDelete = async (id: number) => {
        try {
            await axios.delete(`http://localhost:3000/admin/sampletypes/${id}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });

            // Remove from UI
            setSampleTypes((prev) => prev.filter((item) => item.id !== id));
        } catch (err) {
            setError("Failed to delete sample type");
        }
    };

    return (
        <div className="max-w-md p-4 bg-white rounded shadow-md mx-auto">
            <h2 className="text-xl font-bold mb-4">Add Sample Type</h2>

            <form onSubmit={handleSubmit}>
                <input
                    className="border border-black w-full p-2 rounded text-black"
                    type="text"
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    placeholder="Enter Sample Type"
                />

                <button className="bg-blue-600 text-white py-2 px-4 rounded mt-2 w-full">
                    Add Type
                </button>
            </form>

            {loading && <p>Loading...</p>}
            {error && <p className="text-red-500 mt-2">{error}</p>}

            {sampleTypes.length > 0 && (
                <div className="mt-4 text-black">
                    <h3 className="text-lg font-semibold">Available Sample Types</h3>

                    <ul className="mt-2 space-y-2">
                        {sampleTypes.map((t) => (
                            <li
                                key={t.id}
                                className="flex items-center justify-between border p-2 rounded"
                            >
                                <span>{t.sample_type}</span>

                                <button
                                    onClick={() => handleDelete(t.id)}
                                    className="bg-red-600 text-white px-3 py-1 rounded"
                                >
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default AddSampleTypes;
