import React, { useEffect, useState } from 'react';
import { biologicalDetailsForm } from '../generator/BiologicalDetails';
import axios from 'axios';

type BioDetails = Record<string, string>;

const SampleCollectionForm = () => {
    const [userId, setUserId] = useState<number | null>(null);
    const [sampleTypes, setSampleTypes] = useState<{ id: number, sample_type: string }[]>([]);

    const getInitialBioDetails = (): BioDetails => {
        return biologicalDetailsForm.reduce((acc, field) => {
            acc[field.id] = '';
            return acc;
        }, {} as BioDetails);
    };

    const [bioDetails, setBioDetails] = useState<BioDetails>(getInitialBioDetails());

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setBioDetails(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async () => {
        const token = localStorage.getItem("token");

        try {
            const res = await axios.post(
                "http://localhost:3000/samplecollection/add",
                { bioDetails, userId },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            console.log("Submitted sample collection:", res);
        } catch (err) {
            console.log(err);
        }

        setBioDetails(getInitialBioDetails());
    };

    const fetchUserId = async () => {
        const token = localStorage.getItem("token");

        try {
            const response = await axios.get("http://localhost:3000/auth/dashboard", {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.status === 201) {
                setUserId(response.data.user.id);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const fetchSampleTypes = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.get("http://localhost:3000/admin/sampletypes", {
                headers: { Authorization: `Bearer ${token}` }
            });

            setSampleTypes(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchUserId();
        fetchSampleTypes();
    }, []);

    return (
        <div className='w-full min-h-full p-5 text-white bio-details-form'>
            <div className='w-[80%] mx-auto'>
                <h1 className='text-3xl text-center text-purple-800 my-5'>
                    Sample Collection - Enter Biological Details
                </h1>

                <div className='w-[50%] mx-auto'>
                    {biologicalDetailsForm.map((item, index) => (
                        <div className='w-full' key={index}>
                            <label htmlFor={item.id} className='block text-2xl my-1 text-purple-800'>
                                {item.label}
                            </label>

                            {item.type === 'select' ? (
                                <select
                                    className='block w-full border border-purple-900 pl-3 h-10 rounded-2xl text-xl text-black bg-purple-500'
                                    name={item.id}
                                    value={bioDetails[item.id]}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">-- Select Sample Type --</option>
                                    {sampleTypes.map(t => (
                                        <option key={t.id} value={t.sample_type}>
                                            {t.sample_type}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                <input
                                    type={item.type}
                                    placeholder={item.placeholder}
                                    className='block w-full border border-purple-900 pl-3 h-10 rounded-2xl text-xl'
                                    name={item.id}
                                    value={bioDetails[item.id] || ""}
                                    onChange={handleChange}
                                    required
                                />
                            )}
                        </div>
                    ))}

                    <button
                        className='w-full h-10 rounded-2xl bg-purple-900 my-5'
                        onClick={handleSubmit}
                    >
                        Submit
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SampleCollectionForm;
