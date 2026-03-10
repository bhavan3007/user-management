import { useState } from "react";
import axios from "axios";
import { X, Save } from "lucide-react";

export default function EditUserModal({ user, closeModal, refreshUsers }) {

const [formData, setFormData] = useState({
...user,
password: ""
});

const handleChange = (e) => {

setFormData({
...formData,
[e.target.name]: e.target.value
});

};

const handleUpdate = async () => {

try {

const token = localStorage.getItem("token");

await axios.put(
`http://localhost:5000/api/update-user/${user.id}`,
formData,
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

alert("User updated successfully");

closeModal();
refreshUsers();

} catch (error) {

console.error("Update error:", error.response?.data || error.message);
alert(error.response?.data?.message || "Update failed");

}

};

return (

<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">

<div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">

{/* HEADER */}

<div className="flex items-center justify-between px-6 py-4 border-b">

<h2 className="text-xl font-semibold text-gray-800">
Edit User
</h2>

<button
onClick={closeModal}
className="text-gray-500 hover:text-red-500 transition"
>
<X size={22}/>
</button>

</div>


{/* BODY */}

<div className="p-6 overflow-y-auto max-h-[65vh]">

<div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

{/* Name */}
<div>
<label className="text-sm font-medium text-gray-600">
Name
</label>
<input
name="name"
value={formData.name}
onChange={handleChange}
className="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 text-gray-800 focus:ring-2 focus:ring-indigo-500"
/>
</div>

{/* Email */}
<div>
<label className="text-sm font-medium text-gray-600">
Email
</label>
<input
name="email"
value={formData.email}
onChange={handleChange}
className="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 text-gray-800 focus:ring-2 focus:ring-indigo-500"
/>
</div>

{/* Password */}
<div className="sm:col-span-2">
<label className="text-sm font-medium text-gray-600">
Password (Leave empty to keep current password)
</label>
<input
name="password"
value={formData.password}
onChange={handleChange}
className="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 text-gray-800 focus:ring-2 focus:ring-indigo-500"
/>
</div>

{/* Company */}
<div>
<label className="text-sm font-medium text-gray-600">
Company Name
</label>
<input
name="company_name"
value={formData.company_name}
onChange={handleChange}
className="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 text-gray-800"
/>
</div>

{/* Identification */}
<div>
<label className="text-sm font-medium text-gray-600">
Identification Number
</label>
<input
name="identification_number"
value={formData.identification_number}
onChange={handleChange}
className="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 text-gray-800"
/>
</div>

{/* Country */}
<div>
<label className="text-sm font-medium text-gray-600">
Country
</label>
<input
name="country"
value={formData.country}
onChange={handleChange}
className="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 text-gray-800"
/>
</div>

{/* Address */}
<div>
<label className="text-sm font-medium text-gray-600">
Address
</label>
<input
name="address1"
value={formData.address1}
onChange={handleChange}
className="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 text-gray-800"
/>
</div>

{/* Contact */}
<div>
<label className="text-sm font-medium text-gray-600">
Contact
</label>
<input
name="contact1"
value={formData.contact1}
onChange={handleChange}
className="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 text-gray-800"
/>
</div>

{/* Fax */}
<div>
<label className="text-sm font-medium text-gray-600">
Fax
</label>
<input
name="fax"
value={formData.fax}
onChange={handleChange}
className="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 text-gray-800"
/>
</div>

{/* ROC */}
<div>
<label className="text-sm font-medium text-gray-600">
ROC
</label>
<input
name="roc"
value={formData.roc}
onChange={handleChange}
className="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 text-gray-800"
/>
</div>

{/* Licence */}
<div>
<label className="text-sm font-medium text-gray-600">
Licence Number
</label>
<input
name="licence_number"
value={formData.licence_number}
onChange={handleChange}
className="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 text-gray-800"
/>
</div>

{/* Currency */}
<div>
<label className="text-sm font-medium text-gray-600">
Base Currency
</label>
<input
name="base_currency"
value={formData.base_currency}
onChange={handleChange}
className="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 text-gray-800"
/>
</div>

{/* Capital */}
<div>
<label className="text-sm font-medium text-gray-600">
Capital
</label>
<input
name="capital"
value={formData.capital}
onChange={handleChange}
className="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 text-gray-800"
/>
</div>

</div>

</div>


{/* FOOTER */}

<div className="flex justify-end gap-3 px-6 py-4 border-t">

<button
onClick={closeModal}
className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition"
>
Cancel
</button>

<button
onClick={handleUpdate}
className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition"
>
<Save size={16}/>
Save Changes
</button>

</div>

</div>

</div>

);
}