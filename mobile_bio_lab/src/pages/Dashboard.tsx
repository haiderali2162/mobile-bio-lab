import axios from "axios";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";


const Dashboard = () => {

    const navigate = useNavigate();

    const fetchUser = async () => {
        try {
            const token = localStorage.getItem("token");
            console.log("token inside dashboard", token);

            if (!token) {
                navigate("/login");
                return;
            }

            const response = await axios.get("http://localhost:3000/auth/dashboard", {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            // console.log("Axios Response inside Dashboard", response);

            if (response.status !== 201) {
                console.log("inside the if of dahsboard with error if status is not 201", response);
                localStorage.removeItem("token");
                navigate("/login");
                return;
            }

            console.log('token verified successfully res = ', response);
        }
        catch (err) {
            console.log("inside the catch of dahsboard with error", err);
            // navigate("/login");
        }
    }

    useEffect(() => {
        fetchUser();
    });

    return (
        <div className="w-full text-txt p-5">
            <h1 className="text-4xl font-bold text-heading text-center">Dashboard</h1>
            <div className="flex justify-center my-5">
                <Link to="/dashboard/user-posted-samples" className="p-2 bg-heading text-txt rounded-2xl text-2xl hover:text-fill hover:border-white border-2 border-transparent hover:border-2 mx-2">My Samples</Link>

                <Link to="/dashboard/owbl-request" className="p-2 bg-heading text-txt rounded-2xl text-2xl hover:text-fill hover:border-white border-2 border-transparent hover:border-2 mx-2" title="Request for Access On Wheel Bio Lab">Request OWBL</Link>

                <Link to="/dashboard/profile" className="p-2 bg-heading text-txt rounded-2xl text-2xl hover:text-fill hover:border-white border-2 border-transparent hover:border-2 mx-2" title="Request for Access On Wheel Bio Lab">User Profile</Link>
            </div>
        </div>
    )
}

export default Dashboard