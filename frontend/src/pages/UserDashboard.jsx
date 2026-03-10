import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/user/Sidebar";
import Header from "../components/user/Header";
import { User, Building2, MapPin } from "lucide-react";

export default function UserDashboard() {

const [data,setData]=useState({
name:"",
email:"",
company_name:"",
identification_number:"",
country:"",
contact1:"",
fax:"",
roc:"",
licence_number:"",
base_currency:"",
capital:"",
address1:"",
address2:"",
address3:"",
postal_code:""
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

setData(res.data);

};

const updateAddress = async () => {

const token = localStorage.getItem("token");

await axios.put(
"http://localhost:5000/api/update-user-address",
{
address1:data.address1,
address2:data.address2,
address3:data.address3,
postal_code:data.postal_code
},
{
headers:{ Authorization:`Bearer ${token}` }
}
);

alert("Address updated successfully");

};

const display = (value)=> value ? value : "N/A";

return(

<div className="flex h-screen bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100 overflow-hidden">

<Sidebar/>

<div className="flex-1 flex flex-col overflow-hidden">

<Header/>

<main className="flex-1 overflow-y-auto p-8 space-y-8">

{/* USER INFORMATION */}

<div className="backdrop-blur-lg bg-white/70 p-8 rounded-2xl shadow-xl border border-white/40">

<div className="flex items-center gap-3 mb-6">
<User className="text-indigo-600"/>
<h2 className="text-2xl font-bold text-gray-800">
User Information
</h2>
</div>

<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

<Field label="Name" value={display(data.name)} />
<Field label="Email" value={display(data.email)} />
<Field label="Company Name" value={display(data.company_name)} />
<Field label="Identification Number" value={display(data.identification_number)} />
<Field label="Country" value={display(data.country)} />
<Field label="Contact Number" value={display(data.contact1)} />
<Field label="Fax" value={display(data.fax)} />
<Field label="ROC" value={display(data.roc)} />
<Field label="Licence Number" value={display(data.licence_number)} />
<Field label="Base Currency" value={display(data.base_currency)} />
<Field label="Capital" value={display(data.capital)} />

</div>

</div>


{/* ADDRESS UPDATE */}

<div className="backdrop-blur-lg bg-white/70 p-8 rounded-2xl shadow-xl border border-white/40">

<div className="flex items-center gap-3 mb-3">
<MapPin className="text-indigo-600"/>
<h2 className="text-2xl font-bold text-gray-800">
Update Address
</h2>
</div>

<p className="text-sm text-gray-500 mb-6">
You can update only your address and postal code.
</p>

<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

<InputField
label="Address Line 1"
value={data.address1}
onChange={(e)=>setData({...data,address1:e.target.value})}
/>

<InputField
label="Address Line 2"
value={data.address2}
onChange={(e)=>setData({...data,address2:e.target.value})}
/>

<InputField
label="Address Line 3"
value={data.address3}
onChange={(e)=>setData({...data,address3:e.target.value})}
/>

<InputField
label="Postal Code"
value={data.postal_code}
onChange={(e)=>setData({...data,postal_code:e.target.value})}
/>

</div>

<button
onClick={updateAddress}
className="mt-8 bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-105 hover:shadow-lg text-white px-8 py-3 rounded-xl transition-all duration-300"
>
Save Address
</button>

</div>

</main>

</div>

</div>

);

}



/* READ ONLY FIELD */

function Field({label,value}){

return(

<div className="flex flex-col">

<label className="text-sm font-semibold text-gray-600">
{label}
</label>

<input
value={value}
disabled
className="mt-2 w-full border border-gray-200 rounded-lg px-4 py-2 text-gray-800 bg-gray-100 shadow-sm"
/>

</div>

);

}



/* EDITABLE INPUT */

function InputField({label,value,onChange}){

return(

<div className="flex flex-col">

<label className="text-sm font-semibold text-gray-600">
{label}
</label>

<input
value={value || ""}
onChange={onChange}
className="mt-2 w-full border border-gray-200 rounded-lg px-4 py-2 text-gray-900 bg-white focus:ring-2 focus:ring-indigo-500 shadow-sm"
/>

</div>

);

}