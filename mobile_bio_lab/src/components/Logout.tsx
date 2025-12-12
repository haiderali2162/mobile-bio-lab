// src/components/Logout.tsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Logout() {
    const navigate = useNavigate();

    useEffect(() => {
        // 1. Remove the token from storage
        localStorage.removeItem('token');               // MDN: localStorage API 
        // If using cookies:
        document.cookie = 'token=; Max-Age=0; path=/;';     // MDN: document.cookie API 

        // 2. Redirect to login
        navigate('/login', { replace: true });              // React Router redirect 
    }, [navigate]);

    return (<>
        <h1>Loging You Out......</h1>
    </>)
}
