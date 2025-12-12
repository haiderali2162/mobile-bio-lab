// import LoginForm from "./components/LoginForm"
// import RegisterForm from "./components/RegisterForm"

import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import RootLayout from "./Layout/RootLayout";
import Home from "./pages/Home";
import DashboardLayout from "./Layout/DashboardLayout";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import SampleCollectionForm from './components/SampleCollectionForm';
import Dashboard from "./pages/Dashboard";
import Logout from "./components/Logout";
import PostedSamples from "./pages/PostedSamples";
import OWBLAccess from "./pages/OWBLAccess";
import Profile from "./pages/Profile";
import AdminDashboardLayout from "./Layout/AdminDashboardLayout";
import AdminDashboard from "./pages/AdminDashboard";
import AddEditUser from "./components/AddEditUser";
import UpdateReservation from "./pages/UpdateReservation";
import AddSampleTypes from "./pages/AddSampleTypes";


function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path='login' element={<LoginForm />} />
        <Route path="register" element={<RegisterForm />} />
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />

        <Route path="dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="sample-collection-form" element={<SampleCollectionForm />} />
          <Route path="logout" element={<Logout />} />
          <Route path="user-posted-samples" element={<PostedSamples />} />
          <Route path="owbl-request" element={<OWBLAccess />} />
          <Route path="profile" element={<Profile />} />
          <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        </Route>

        <Route path="admindashboard" element={<AdminDashboardLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="*" element={<h1>404 - Page Not Found</h1>} />
          <Route path="user/add" element={<AddEditUser />} />
          <Route path="user/edit/:id" element={<AddEditUser />} />
          <Route path="reservations/edit/:id" element={<UpdateReservation />} />
          <Route path="add-sample-types" element={<AddSampleTypes />} />
        </Route>
      </Route>
    )
  );

  return (
    <div className="bg-fill">
      <RouterProvider router={router} />
    </div>
  )
}

export default App
