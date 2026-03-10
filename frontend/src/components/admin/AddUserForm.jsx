import { useState, useRef } from "react";
import axios from "axios";
import { UserPlus, ArrowLeft } from "lucide-react";

export default function AddUserForm({ setShowForm }) {

const topRef = useRef(null);

const [formData, setFormData] = useState({
name: "",
email: "",
password: "",
company_name: "",
identification_number: "",
address1: "",
address2: "",
address3: "",
country: "",
postal_code: "",
contact1: "",
contact2: "",
fax: "",
roc: "",
licence_number: "",
base_currency: "",
capital: "",
});

const [errors, setErrors] = useState({});
const [success, setSuccess] = useState("");

const handleChange = (e) => {

setFormData({
...formData,
[e.target.name]: e.target.value,
});

setErrors({
...errors,
[e.target.name]: "",
});
};

const validateForm = () => {

let newErrors = {};

if (!formData.name.trim()) newErrors.name = "Name is required";

if (!formData.email.trim()) {
newErrors.email = "Email is required";
} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
newErrors.email = "Invalid email format";
}

if (!formData.password.trim()) {
newErrors.password = "Password is required";
} else if (formData.password.length < 6) {
newErrors.password = "Password must be at least 6 characters";
}

if (!formData.company_name.trim()) newErrors.company_name = "Company name required";

if (!formData.identification_number.trim()) newErrors.identification_number = "Identification number required";

if (!formData.country.trim()) newErrors.country = "Country required";

if (!formData.address1.trim()) newErrors.address1 = "Address required";

if (!formData.contact1.trim()) {
newErrors.contact1 = "Contact number required";
} else if (!/^[0-9]{8,15}$/.test(formData.contact1)) {
newErrors.contact1 = "Invalid contact number";
}

if (!formData.fax.trim()) newErrors.fax = "Fax required";

if (!formData.roc.trim()) newErrors.roc = "ROC required";

if (!formData.licence_number.trim()) newErrors.licence_number = "Licence number required";

if (!formData.base_currency.trim()) newErrors.base_currency = "Currency required";

if (!formData.capital.trim()) {
newErrors.capital = "Capital required";
} else if (isNaN(formData.capital)) {
newErrors.capital = "Capital must be a number";
}

setErrors(newErrors);

if(Object.keys(newErrors).length > 0){
topRef.current?.scrollIntoView({behavior:"smooth"});
}

return Object.keys(newErrors).length === 0;
};

const handleSubmit = async (e) => {

e.preventDefault();

if (!validateForm()) return;

try {

const token = localStorage.getItem("token");

await axios.post(
"http://localhost:5000/api/add-user",
formData,
{
headers:{
Authorization:`Bearer ${token}`,
},
}
);

setSuccess("User created successfully!");

topRef.current?.scrollIntoView({behavior:"smooth"});

setTimeout(()=>{
setShowForm(false);
},3000);

} catch (error) {

if (error.response?.data?.message === "Email already exists") {

setErrors({
...errors,
email: "Email already exists"
});

topRef.current?.scrollIntoView({behavior:"smooth"});

} else {

alert(error.response?.data?.message || "Server error");

}

}

};

return (

<div
ref={topRef}
className="max-w-6xl mx-auto backdrop-blur-lg bg-white/80 border border-white/40 rounded-2xl shadow-xl p-6 sm:p-10"
>

{/* HEADER */}

<div className="flex flex-wrap gap-4 justify-between items-center mb-8">

<div className="flex items-center gap-2">
<UserPlus className="text-indigo-600"/>
<h2 className="text-2xl font-bold text-gray-800">
Add New User
</h2>
</div>

<button
onClick={()=>setShowForm(false)}
className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg transition"
>
<ArrowLeft size={16}/>
Back
</button>

</div>


{/* SUCCESS MESSAGE */}

{success && (
<div className="mb-6 bg-green-100 border border-green-300 text-green-700 px-4 py-3 rounded-lg">
{success}
</div>
)}

<form
onSubmit={handleSubmit}
className="grid grid-cols-1 sm:grid-cols-2 gap-5"
>

<Input label="Name*" name="name" value={formData.name} onChange={handleChange} error={errors.name}/>
<Input label="Email*" name="email" value={formData.email} onChange={handleChange} error={errors.email}/>
<Input label="Password*" name="password" type="password" value={formData.password} onChange={handleChange} error={errors.password}/>
<Input label="Company Name*" name="company_name" value={formData.company_name} onChange={handleChange} error={errors.company_name}/>

<Input label="Identification Number*" name="identification_number" value={formData.identification_number} onChange={handleChange} error={errors.identification_number}/>
<Input label="Country*" name="country" value={formData.country} onChange={handleChange} error={errors.country}/>

<Input label="Address 1*" name="address1" value={formData.address1} onChange={handleChange} error={errors.address1} full/>
<Input label="Address 2" name="address2" value={formData.address2} onChange={handleChange} full/>
<Input label="Address 3" name="address3" value={formData.address3} onChange={handleChange} full/>

<Input label="Postal Code" name="postal_code" value={formData.postal_code} onChange={handleChange}/>
<Input label="Contact 1*" name="contact1" value={formData.contact1} onChange={handleChange} error={errors.contact1}/>

<Input label="Contact 2" name="contact2" value={formData.contact2} onChange={handleChange}/>
<Input label="Fax*" name="fax" value={formData.fax} onChange={handleChange} error={errors.fax}/>

<Input label="ROC*" name="roc" value={formData.roc} onChange={handleChange} error={errors.roc}/>
<Input label="Licence Number*" name="licence_number" value={formData.licence_number} onChange={handleChange} error={errors.licence_number}/>

<Input label="Base Currency*" name="base_currency" value={formData.base_currency} onChange={handleChange} error={errors.base_currency}/>
<Input label="Capital*" name="capital" value={formData.capital} onChange={handleChange} error={errors.capital}/>

<div className="sm:col-span-2 flex justify-end gap-4 pt-4">

<button
type="button"
onClick={()=>setShowForm(false)}
className="px-5 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg transition"
>
Cancel
</button>

<button
type="submit"
className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-105 text-white rounded-lg transition"
>
Save User
</button>

</div>

</form>

</div>

);
}

function Input({ label, name, value, onChange, type="text", error, full }) {

return (

<div className={`${full ? "sm:col-span-2" : ""}`}>

<label className="block text-sm font-semibold text-gray-600 mb-1">
{label}
</label>

<input
type={type}
name={name}
value={value}
onChange={onChange}
className={`w-full border rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2
${error ? "border-red-500 focus:ring-red-400" : "border-gray-200 focus:ring-indigo-500"}`}
placeholder={`Enter ${label}`}
/>

{error && (
<p className="text-red-500 text-sm mt-1">
{error}
</p>
)}

</div>

);
}