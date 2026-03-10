import { useState } from "react";
import Sidebar from "../components/admin/Sidebar";
import Header from "../components/admin/Header";
import UserTable from "../components/admin/UserTable";
import AddUserForm from "../components/admin/AddUserForm";

export default function AdminDashboard() {

  const [showForm, setShowForm] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">

      <Sidebar active="home" />

      <div className="flex-1 flex flex-col overflow-hidden">

        <Header setShowForm={setShowForm} />

        <main className="flex-1 overflow-y-auto p-4 md:p-6">

          {showForm ? (
            <AddUserForm setShowForm={setShowForm} />
          ) : (
            <UserTable />
          )}

        </main>

      </div>

    </div>
  );
}