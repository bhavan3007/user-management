import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/admin/Sidebar";
import Header from "../components/admin/Header";

import {
PieChart,
Pie,
Tooltip,
Cell,
BarChart,
Bar,
XAxis,
YAxis,
CartesianGrid,
LineChart,
Line,
ResponsiveContainer
} from "recharts";

import { motion } from "framer-motion";

const COLORS = ["#6366f1","#22c55e","#f59e0b","#ef4444","#14b8a6"];

export default function Analytics(){

const [data,setData] = useState(null);

useEffect(()=>{
fetchAnalytics();
},[]);

const fetchAnalytics = async ()=>{

const token = localStorage.getItem("token");

const res = await axios.get(
"http://localhost:5000/api/analytics",
{
headers:{ Authorization:`Bearer ${token}` }
}
);

setData(res.data);

};

if(!data) return <div className="p-10">Loading...</div>;

const fadeUp = {
hidden:{ opacity:0, y:40 },
visible:{ opacity:1, y:0, transition:{ duration:0.6 } }
};

return(

<div className="flex h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden">

<Sidebar active="analytics"/>

<div className="flex-1 flex flex-col overflow-hidden">

<Header/>

<main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

{/* TITLE */}

<motion.div
variants={fadeUp}
initial="hidden"
animate="visible"
>

<h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
Analytics Dashboard
</h1>

<p className="text-gray-500">
Overview of system users, companies and growth.
</p>

</motion.div>


{/* STAT CARDS */}

<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

<motion.div
variants={fadeUp}
initial="hidden"
whileInView="visible"
viewport={{ once:true }}
className="backdrop-blur-lg bg-white/80 border border-white/40 p-6 rounded-2xl shadow-lg hover:shadow-xl transition"
>

<p className="text-gray-500 text-sm">
Total Registered Users
</p>

<p className="text-3xl font-bold text-indigo-600 mt-2">
{data.totalUsers}
</p>

</motion.div>


<motion.div
variants={fadeUp}
initial="hidden"
whileInView="visible"
viewport={{ once:true }}
className="backdrop-blur-lg bg-white/80 border border-white/40 p-6 rounded-2xl shadow-lg hover:shadow-xl transition"
>

<p className="text-gray-500 text-sm">
Total Registered Companies
</p>

<p className="text-3xl font-bold text-green-600 mt-2">
{data.totalCompanies}
</p>

</motion.div>

</div>


{/* CHART GRID */}

<div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

{/* USERS BY COUNTRY */}

<motion.div
variants={fadeUp}
initial="hidden"
whileInView="visible"
viewport={{ once:true }}
className="backdrop-blur-lg bg-white/80 border border-white/40 p-6 rounded-2xl shadow-lg"
>

<h3 className="text-lg font-semibold text-gray-800 mb-2">
Users by Country
</h3>

<p className="text-sm text-gray-500 mb-4">
Distribution of registered users based on country.
</p>

<ResponsiveContainer width="100%" height={300}>

<PieChart>

<Pie
data={data.countryData}
dataKey="count"
nameKey="country"
outerRadius={110}
label
>

{data.countryData.map((entry,index)=>(
<Cell key={index} fill={COLORS[index % COLORS.length]}/>
))}

</Pie>

<Tooltip/>

</PieChart>

</ResponsiveContainer>

</motion.div>


{/* CAPITAL CHART */}

<motion.div
variants={fadeUp}
initial="hidden"
whileInView="visible"
viewport={{ once:true }}
className="backdrop-blur-lg bg-white/80 border border-white/40 p-6 rounded-2xl shadow-lg"
>

<h3 className="text-lg font-semibold text-gray-800 mb-2">
Company Capital Comparison
</h3>

<p className="text-sm text-gray-500 mb-4">
Shows top companies based on their registered capital amount.
</p>

<ResponsiveContainer width="100%" height={300}>

<BarChart data={data.capitalData}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="company_name"/>

<YAxis/>

<Tooltip/>

<Bar dataKey="capital" fill="#6366f1"/>

</BarChart>

</ResponsiveContainer>

</motion.div>

</div>


{/* USER GROWTH */}

<motion.div
variants={fadeUp}
initial="hidden"
whileInView="visible"
viewport={{ once:true }}
className="backdrop-blur-lg bg-white/80 border border-white/40 p-6 rounded-2xl shadow-lg"
>

<h3 className="text-lg font-semibold text-gray-800 mb-2">
User Registration Growth
</h3>

<p className="text-sm text-gray-500 mb-4">
Shows how many users registered each month.
</p>

<ResponsiveContainer width="100%" height={320}>

<LineChart data={data.userGrowth}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Line
type="monotone"
dataKey="users"
stroke="#22c55e"
strokeWidth={3}
/>

</LineChart>

</ResponsiveContainer>

</motion.div>

</main>

</div>

</div>

);

}