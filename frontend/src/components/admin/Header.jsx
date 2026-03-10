export default function Header({ setShowForm }) {
  return (
    <div className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">

      <h1 className="text-lg md:text-xl font-semibold text-gray-800">
        User Management
      </h1>

      {setShowForm && (
        <button
          onClick={() => setShowForm(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm"
        >
          + Add User
        </button>
      )}

    </div>
  );
}