import Sidebar from "../components/user/Sidebar";
import Header from "../components/user/Header";
import { useState, useEffect } from "react";
import axios from "axios";
import { User, Shield, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function UserSettings(){

const navigate = useNavigate();

const [password,setPassword]=useState({
currentPassword:"",
newPassword:"",
confirmPassword:""
});

const [profile,setProfile]=useState({
name:"",
email:""
});

useEffect(()=>{
fetchProfile();
},[]);

const fetchProfile = async () => {

const token = localStorage.getItem("token");

const res = await axios.get(
"http://localhost:5000/api/user-profile",
{
headers:{ Authorization:`Bearer ${token}` }
}
);

setProfile({
name:res.data.name,
email:res.data.email
});

};

const changePassword = async () => {

try{

if(password.newPassword !== password.confirmPassword){
alert("Passwords do not match");
return;
}

const token = localStorage.getItem("token");

await axios.put(
"http://localhost:5000/api/change-password",
{
currentPassword: password.currentPassword,
newPassword: password.newPassword
},
{
headers:{ Authorization:`Bearer ${token}` }
}
);

alert("Password updated successfully");

setPassword({
currentPassword:"",
newPassword:"",
confirmPassword:""
});

}catch(error){

console.error(error);

alert(
error.response?.data?.message || "Password update failed"
);

}

};

const logout = () => {
localStorage.removeItem("token");
navigate("/");
};

return(

<div className="flex h-screen bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100 overflow-hidden">

<Sidebar/>

<div className="flex-1 flex flex-col overflow-hidden">

<Header/>

<main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-center">

<div className="w-full max-w-3xl space-y-6">

{/* PROFILE INFORMATION */}

<div className="backdrop-blur-lg bg-white/80 p-5 sm:p-8 rounded-2xl shadow-xl border border-white/40">

<div className="flex items-center justify-between flex-wrap gap-3 mb-6">

<div className="flex items-center gap-2">
<User className="text-indigo-600"/>
<h2 className="text-xl sm:text-2xl font-bold text-gray-800">
Profile Information
</h2>
</div>

<button
onClick={logout}
className="flex items-center gap-2 text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition"
>
<LogOut size={16}/>
Logout
</button>

</div>

<p className="text-sm text-gray-500 mb-6">
Your basic account details.
</p>

<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

<div>
<label className="text-sm font-semibold text-gray-600">
Full Name
</label>
<input
value={profile.name || ""}
disabled
className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 bg-gray-100 text-gray-800"
/>
</div>

<div>
<label className="text-sm font-semibold text-gray-600">
Email Address
</label>
<input
value={profile.email || ""}
disabled
className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 bg-gray-100 text-gray-800"
/>
</div>

</div>

</div>


{/* SECURITY SECTION */}

<div className="backdrop-blur-lg bg-white/80 p-5 sm:p-8 rounded-2xl shadow-xl border border-white/40">

<div className="flex items-center gap-2 mb-6">
<Shield className="text-indigo-600"/>
<h2 className="text-xl sm:text-2xl font-bold text-gray-800">
Security
</h2>
</div>

<p className="text-sm text-gray-500 mb-6">
Change your password regularly for better security.
</p>

<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

<input
type="password"
placeholder="Current Password"
value={password.currentPassword}
onChange={(e)=>
setPassword({...password,currentPassword:e.target.value})
}
className="border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-indigo-500"
/>

<input
type="password"
placeholder="New Password"
value={password.newPassword}
onChange={(e)=>
setPassword({...password,newPassword:e.target.value})
}
className="border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-indigo-500"
/>

<input
type="password"
placeholder="Confirm Password"
value={password.confirmPassword}
onChange={(e)=>
setPassword({...password,confirmPassword:e.target.value})
}
className="border border-gray-200 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-indigo-500 sm:col-span-2"
/>

</div>

<button
onClick={changePassword}
className="mt-6 w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-105 hover:shadow-lg text-white px-6 py-3 rounded-xl transition-all duration-300"
>
Save Changes
</button>

</div>

</div>

</main>

</div>

</div>

);

}