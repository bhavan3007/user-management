import { useState, useEffect } from "react";
import axios from "axios";
import EditUserModal from "./EditUserModal";
import { Search, Pencil, Trash2 } from "lucide-react";

export default function UserTable() {

const [users, setUsers] = useState([]);
const [search, setSearch] = useState("");

const [editingUser, setEditingUser] = useState(null);
const [showEditModal, setShowEditModal] = useState(false);

useEffect(() => {
fetchUsers();
}, []);

const fetchUsers = async () => {

try {

const token = localStorage.getItem("token");

const res = await axios.get(
"http://localhost:5000/api/users",
{
headers:{ Authorization:`Bearer ${token}` }
}
);

setUsers(res.data);

} catch (error) {
console.error("Error fetching users", error);
}

};

const openEdit = (user) => {
setEditingUser(user);
setShowEditModal(true);
};

const closeEdit = () => {
setShowEditModal(false);
setEditingUser(null);
};

const deleteUser = async (id) => {

if (!window.confirm("Are you sure to delete this user?")) return;

try {

const token = localStorage.getItem("token");

await axios.delete(
`http://localhost:5000/api/delete-user/${id}`,
{
headers:{ Authorization:`Bearer ${token}` }
}
);

fetchUsers();

} catch (error) {

console.error(error);
alert("Delete failed");

}

};

const filteredUsers = users.filter((user) =>
user.name?.toLowerCase().includes(search.toLowerCase()) ||
user.email?.toLowerCase().includes(search.toLowerCase())
);

return (

<div className="backdrop-blur-lg bg-white/80 border border-white/40 rounded-2xl shadow-xl p-4 sm:p-6">

{/* HEADER */}

<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

<h2 className="text-xl font-bold text-gray-800">
Users Management
</h2>

<div className="relative w-full md:w-80">

<Search className="absolute left-3 top-2.5 text-gray-400" size={18}/>

<input
type="text"
placeholder="Search by name or email..."
className="border border-gray-200 rounded-xl pl-10 pr-4 py-2 w-full text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 outline-none"
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

</div>

</div>


{/* TABLE */}

<div className="overflow-x-auto rounded-xl border border-gray-200">

<table className="min-w-[1100px] w-full text-sm text-gray-700">

<thead className="bg-gray-50 text-gray-700">

<tr className="text-left">

<th className="p-3 font-semibold">Company</th>
<th className="p-3 font-semibold">Name</th>
<th className="p-3 font-semibold">Email</th>
<th className="p-3 font-semibold">ID Number</th>
<th className="p-3 font-semibold">Country</th>
<th className="p-3 font-semibold">Address</th>
<th className="p-3 font-semibold">Contact</th>
<th className="p-3 font-semibold">Fax</th>
<th className="p-3 font-semibold">ROC</th>
<th className="p-3 font-semibold">Licence</th>
<th className="p-3 font-semibold">Currency</th>
<th className="p-3 font-semibold">Capital</th>
<th className="p-3 text-center font-semibold">Actions</th>

</tr>

</thead>

<tbody>

{filteredUsers.length > 0 ? (

filteredUsers.map((user) => (

<tr
key={user.id}
className="border-t hover:bg-indigo-50 transition"
>

<td className="p-3">{user.company_name || "N/A"}</td>
<td className="p-3 font-medium">{user.name || "N/A"}</td>
<td className="p-3">{user.email || "N/A"}</td>
<td className="p-3">{user.identification_number || "N/A"}</td>
<td className="p-3">{user.country || "N/A"}</td>
<td className="p-3">{user.address1 || "N/A"}</td>
<td className="p-3">{user.contact1 || "N/A"}</td>
<td className="p-3">{user.fax || "N/A"}</td>
<td className="p-3">{user.roc || "N/A"}</td>
<td className="p-3">{user.licence_number || "N/A"}</td>
<td className="p-3">{user.base_currency || "N/A"}</td>
<td className="p-3">{user.capital || "N/A"}</td>

<td className="p-3">

<div className="flex justify-center gap-2">

<button
onClick={()=>openEdit(user)}
className="flex items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-xs transition"
>
<Pencil size={14}/>
Edit
</button>

<button
onClick={()=>deleteUser(user.id)}
className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs transition"
>
<Trash2 size={14}/>
Delete
</button>

</div>

</td>

</tr>

))

) : (

<tr>

<td colSpan="13" className="text-center p-8 text-gray-500">
No users found
</td>

</tr>

)}

</tbody>

</table>

</div>


{/* MODAL */}

{showEditModal && (
<EditUserModal
user={editingUser}
closeModal={closeEdit}
refreshUsers={fetchUsers}
/>
)}

</div>

);

}