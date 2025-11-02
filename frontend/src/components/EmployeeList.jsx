export default function EmployeeList({ employees, loading, searchTerm, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">⏳</div>
        <p className="text-gray-500">Loading employees...</p>
      </div>
    );
  }

  if (employees.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">👥</div>
        <p className="text-gray-500 text-lg">No employees found</p>
        <p className="text-gray-400 mt-2">
          {searchTerm ? 'Try a different search term' : 'Add your first employee to get started'}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-4 px-4 font-semibold text-gray-700">Image</th>
            <th className="text-left py-4 px-4 font-semibold text-gray-700">Name</th>
            <th className="text-left py-4 px-4 font-semibold text-gray-700">Employee ID</th>
            <th className="text-left py-4 px-4 font-semibold text-gray-700">Department</th>
            <th className="text-left py-4 px-4 font-semibold text-gray-700">Role</th>
            <th className="text-left py-4 px-4 font-semibold text-gray-700">Contact</th>
            <th className="text-right py-4 px-4 font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id} className="border-b border-gray-100 hover:bg-gray-50 transition">
              <td className="py-4 px-4">
                {emp.image ? (
                  <img
                    src={emp.image}
                    alt={`${emp.name}'s profile`}
                    className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-lg">
                    👤
                  </div>
                )}
              </td>
              <td className="py-4 px-4 font-medium text-gray-900">{emp.name}</td>
              <td className="py-4 px-4 text-gray-600">{emp.employeeId}</td>
              <td className="py-4 px-4">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {emp.department}
                </span>
              </td>
              <td className="py-4 px-4 text-gray-600">{emp.role}</td>
              <td className="py-4 px-4 text-gray-600">{emp.contact}</td>
              <td className="py-4 px-4">
                <div className="flex justify-end space-x-2">
                  <button
                    onClick={() => onEdit(emp)}
                    className="bg-yellow-500 text-white px-3 py-2 rounded hover:bg-yellow-600 transition"
                    title="Edit"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => onDelete(emp._id)}
                    className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 transition"
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}