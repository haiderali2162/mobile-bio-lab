import React, { useEffect, useState } from 'react';
import axios from 'axios';

type UserProfile = {
    fullname: string;
    username: string;
    user_profession: string;
    user_bio: string;
    profile_picture: string;
};

const Profile: React.FC = () => {
    const [profile, setProfile] = useState<UserProfile>({
        fullname: '',
        username: '',
        user_profession: '',
        user_bio: '',
        profile_picture: '',
    });
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [message, setMessage] = useState('');

    const fetchProfile = async () => {
        const token = localStorage.getItem('token');
        console.log("before the get request inside the profile.tsx");

        const res = await axios.get('http://localhost:3000/user/profile', {
            headers: { "Authorization": `Bearer ${token}` },
        });
        console.log("after the get request inside the profile.tsx");

        console.log(res.data);
        setProfile(res.data);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const handleSubmit = async () => {
        const token = localStorage.getItem('token');
        const formData = new FormData();
        formData.append('fullname', profile.fullname);
        formData.append('username', profile.username);
        formData.append('user_profession', profile.user_profession);
        formData.append('user_bio', profile.user_bio);
        if (selectedFile) {
            formData.append('profile_picture', selectedFile);
        }

        try {
            const res = await axios.put('http://localhost:3000/user/profile', formData, {
                headers: {
                    "Authorization": `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (res.status !== 200) {
                throw new Error(res.data.message);
                // throw new Error(res.response.data.message);
            }

            setMessage('Profile updated successfully!');
            fetchProfile();
            setProfile(res.data);
        } catch (err) {
            setMessage('Error updating profile');
            console.error(err);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    return (
        <div className="max-w-xl mx-auto p-4 bg-white shadow-md rounded-md">
            <h2 className="text-2xl mb-4 font-bold text-purple-800">User Profile</h2>
            {profile.profile_picture && (
                <img
                    src={`http://localhost:3000/uploads/${profile.profile_picture}`}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover mb-4"
                />
            )}
            <input type="file" onChange={handleFileChange} className="mb-4" />
            <input name="fullname" placeholder="Name" value={profile.fullname} onChange={handleChange} className="block w-full p-2 mb-2 border rounded" />
            <input name="username" disabled placeholder="Username" value={profile.username} onChange={handleChange} className="block w-full p-2 mb-2 border rounded" />
            <input name="user_profession" placeholder="Profession" value={profile.user_profession} onChange={handleChange} className="block w-full p-2 mb-2 border rounded" />
            <textarea name="user_bio" placeholder="User Bio" value={profile.user_bio} onChange={handleChange} className="block w-full p-2 mb-2 border rounded" />
            <button onClick={handleSubmit} className="bg-purple-800 text-white px-4 py-2 rounded">Update Profile</button>
            {message && <p className="mt-2 text-sm">{message}</p>}
        </div>
    );
};

export default Profile;
