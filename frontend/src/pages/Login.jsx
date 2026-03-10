import { useState } from "react";
import { Eye, EyeOff, User, Shield, Loader2 } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {

const navigate = useNavigate();

const [role,setRole] = useState("user");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [showPassword,setShowPassword] = useState(false);
const [loading,setLoading] = useState(false);
const [error,setError] = useState("");
const [remember,setRemember] = useState(false);

const handleLogin = async (e)=>{
e.preventDefault();
setError("");
setLoading(true);

try{

const res = await axios.post(
"http://localhost:5000/api/login",
{
email,
password,
role
}
);

localStorage.setItem("token",res.data.token);
localStorage.setItem("role",res.data.user.role);

const userRole = res.data.user.role;

if(userRole === "admin"){
navigate("/admin-dashboard");
}else{
navigate("/user-dashboard");
}

}catch(error){

if(error.response){
setError(error.response.data.message);
}else{
setError("Server error");
}

}

setLoading(false);
};

return(

<div className="min-h-screen flex items-center justify-center relative overflow-hidden">

{/* VIDEO BACKGROUND */}

<video
autoPlay
loop
muted
playsInline
className="absolute w-full h-full object-cover"
>
<source src="/src/assets/login.mp4" type="video/mp4"/>
</video>

{/* DARK OVERLAY */}

<div className="absolute inset-0 bg-black/40"></div>

{/* CSS PARTICLES */}

<div className="particles"></div>

{/* LOGIN CARD */}

<div className="relative backdrop-blur-xl bg-white/85 shadow-2xl rounded-3xl p-8 w-full max-w-md mx-4 border border-white/30 animate-fadeIn">

<h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
Welcome Back
</h2>

<p className="text-center text-gray-500 mb-6">
Login to access your dashboard
</p>

{/* ERROR */}

{error && (
<div className="bg-red-100 text-red-600 px-4 py-2 rounded-lg mb-4 text-sm">
{error}
</div>
)}

{/* ROLE SWITCH */}

<div className="flex mb-6 bg-gray-200 rounded-xl overflow-hidden">

<button
type="button"
className={`flex-1 flex items-center justify-center gap-2 py-2 font-semibold transition
${role==="admin"
? "bg-indigo-600 text-white"
: "text-gray-700 hover:bg-gray-300"}`}
onClick={()=>setRole("admin")}
>
<Shield size={18}/> Admin
</button>

<button
type="button"
className={`flex-1 flex items-center justify-center gap-2 py-2 font-semibold transition
${role==="user"
? "bg-indigo-600 text-white"
: "text-gray-700 hover:bg-gray-300"}`}
onClick={()=>setRole("user")}
>
<User size={18}/> User
</button>

</div>

<form onSubmit={handleLogin} className="space-y-5">

{/* EMAIL */}

<div className="relative">

<input
type="email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
className="peer w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-transparent focus:ring-2 focus:ring-indigo-500 outline-none"
/>

<label className="absolute left-3 -top-2 text-sm text-gray-500 bg-white px-1
peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base transition-all">
Email
</label>

</div>

{/* PASSWORD */}

<div className="relative">

<input
type={showPassword ? "text":"password"}
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
className="peer w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-transparent focus:ring-2 focus:ring-indigo-500 outline-none"
/>

<label className="absolute left-3 -top-2 text-sm text-gray-500 bg-white px-1
peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base transition-all">
Password
</label>

<span
className="absolute right-3 top-3 cursor-pointer text-gray-500"
onClick={()=>setShowPassword(!showPassword)}
>
{showPassword ? <EyeOff size={20}/> : <Eye size={20}/>}
</span>

</div>

{/* REMEMBER */}

<div className="flex items-center justify-between text-sm">

<label className="flex items-center gap-2 text-gray-600">
<input
type="checkbox"
checked={remember}
onChange={()=>setRemember(!remember)}
/>
Remember me
</label>



</div>

{/* LOGIN BUTTON */}

<button
type="submit"
disabled={loading}
className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-xl font-semibold transition hover:scale-[1.02] flex justify-center items-center gap-2"
>

{loading ? (
<>
<Loader2 className="animate-spin" size={18}/>
Logging in...
</>
) : (
"Login"
)}

</button>

</form>

</div>

</div>

);

}