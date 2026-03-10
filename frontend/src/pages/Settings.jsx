import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/admin/Sidebar";
import Header from "../components/admin/Header";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Shield, LogOut } from "lucide-react";

export default function Settings(){

const navigate = useNavigate();

const [profile,setProfile]=useState({
name:"",
email:""
});

const [passwordData,setPasswordData]=useState({
currentPassword:"",
newPassword:"",
confirmPassword:""
});

useEffect(()=>{
fetchProfile();
},[]);

const fetchProfile=async()=>{

const token=localStorage.getItem("token");

const res=await axios.get(
"http://localhost:5000/api/admin-profile",
{
headers:{Authorization:`Bearer ${token}`}
}
);

setProfile(res.data);

};

const updateProfile=async()=>{

const token=localStorage.getItem("token");

await axios.put(
"http://localhost:5000/api/update-admin-profile",
profile,
{
headers:{Authorization:`Bearer ${token}`}
}
);

alert("Profile updated successfully");

};

const changePassword=async()=>{

if(passwordData.newPassword !== passwordData.confirmPassword){
alert("Passwords do not match");
return;
}

const token=localStorage.getItem("token");

await axios.put(
"http://localhost:5000/api/change-password",
passwordData,
{
headers:{Authorization:`Bearer ${token}`}
}
);

alert("Password changed successfully");

setPasswordData({
currentPassword:"",
newPassword:"",
confirmPassword:""
});

};

const logout=()=>{
localStorage.removeItem("token");
localStorage.removeItem("role");
navigate("/");
};

return(

<div className="flex h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden">

<Sidebar active="settings"/>

<div className="flex-1 flex flex-col overflow-hidden">

<Header/>

<main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

{/* PAGE TITLE */}

<motion.div
initial={{opacity:0,y:20}}
animate={{opacity:1,y:0}}
transition={{duration:0.4}}
>

<h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
Admin Settings
</h1>

<p className="text-gray-500">
Manage your profile information and account security.
</p>

</motion.div>


{/* PROFILE CARD */}

<motion.div
initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.5}}
viewport={{once:true}}
className="backdrop-blur-lg bg-white/80 border border-white/40 rounded-2xl shadow-lg p-6"
>

<div className="flex items-center gap-2 mb-4">

<User className="text-indigo-600"/>

<h2 className="text-lg font-semibold text-gray-800">
Profile Information
</h2>

</div>

<p className="text-sm text-gray-500 mb-5">
Update your name and email details.
</p>

<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

<div>

<label className="text-sm font-medium text-gray-600">
Full Name
</label>

<input
value={profile.name}
onChange={(e)=>setProfile({...profile,name:e.target.value})}
className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-indigo-500"
/>

</div>

<div>

<label className="text-sm font-medium text-gray-600">
Email Address
</label>

<input
value={profile.email}
onChange={(e)=>setProfile({...profile,email:e.target.value})}
className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-indigo-500"
/>

</div>

</div>

<div className="mt-6 flex justify-end">

<button
onClick={updateProfile}
className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition"
>
Save Profile
</button>

</div>

</motion.div>


{/* SECURITY CARD */}

<motion.div
initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
transition={{duration:0.5}}
viewport={{once:true}}
className="backdrop-blur-lg bg-white/80 border border-white/40 rounded-2xl shadow-lg p-6"
>

<div className="flex items-center gap-2 mb-4">

<Shield className="text-indigo-600"/>

<h2 className="text-lg font-semibold text-gray-800">
Security
</h2>

</div>

<p className="text-sm text-gray-500 mb-5">
Change your password regularly for better security.
</p>

<div className="grid grid-cols-1 md:grid-cols-3 gap-4">

<input
type="password"
placeholder="Current Password"
value={passwordData.currentPassword}
onChange={(e)=>setPasswordData({...passwordData,currentPassword:e.target.value})}
className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-indigo-500"
/>

<input
type="password"
placeholder="New Password"
value={passwordData.newPassword}
onChange={(e)=>setPasswordData({...passwordData,newPassword:e.target.value})}
className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-indigo-500"
/>

<input
type="password"
placeholder="Confirm Password"
value={passwordData.confirmPassword}
onChange={(e)=>setPasswordData({...passwordData,confirmPassword:e.target.value})}
className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-indigo-500"/>

</div>

<div className="flex justify-end mt-6">

<button
onClick={changePassword}
className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-2 rounded-lg transition"
>
Update Password
</button>

</div>

</motion.div>


{/* LOGOUT */}

<motion.div
initial={{opacity:0}}
animate={{opacity:1}}
transition={{delay:0.3}}
className="flex justify-end"
>

<button
onClick={logout}
className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
>
<LogOut size={18}/>
Logout
</button>

</motion.div>

</main>

</div>

</div>

);

}