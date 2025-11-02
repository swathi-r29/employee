import { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const API_URL = 'http://localhost:5000/api/employees';

const api = {
  async getEmployees() {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to fetch employees');
    return response.json();
  },
  async createEmployee(employee) {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(employee),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create employee');
    }
    return response.json();
  },
  async updateEmployee(id, employee) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(employee),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to update employee');
    }
    return response.json();
  },
  async deleteEmployee(id) {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Failed to delete employee');
    return response.json();
  },
};

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    employeeId: '',
    department: '',
    role: '',
    contact: '',
    image: '',
  });

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await api.getEmployees();
      setEmployees(data);
    } catch (err) {
      setError('Failed to load employees. Make sure the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      setLoading(true);
      if (editingEmployee) {
        await api.updateEmployee(editingEmployee._id, formData);
        toast.success('Employee updated successfully!');
      } else {
        await api.createEmployee(formData);
        toast.success('Employee added successfully!');
      }
      await loadEmployees();
      closeModal();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (emp) => {
    setEditingEmployee(emp);
    setFormData({ ...emp });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        setLoading(true);
        setError('');
        await api.deleteEmployee(id);
        await loadEmployees();
        toast.success('Employee deleted successfully!');
      } catch (err) {
        setError('Failed to delete employee');
      } finally {
        setLoading(false);
      }
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingEmployee(null);
    setFormData({
      name: '',
      employeeId: '',
      department: '',
      role: '',
      contact: '',
      image: '',
    });
    setError('');
  };

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getDepartmentColor = (dept) => {
    const colors = {
      Engineering: { bg: '#dbeafe', text: '#1e40af', icon: '💻' },
      Marketing: { bg: '#fce7f3', text: '#be185d', icon: '📢' },
      Sales: { bg: '#dcfce7', text: '#166534', icon: '💰' },
      HR: { bg: '#fef3c7', text: '#92400e', icon: '👥' },
      Finance: { bg: '#e0e7ff', text: '#3730a3', icon: '💵' },
      Operations: { bg: '#f3e8ff', text: '#6b21a8', icon: '⚙️' },
    };
    return colors[dept] || { bg: '#f3f4f6', text: '#374151', icon: '📁' };
  };

  return (
    <>
      <div className="app-wrapper" style={{ padding: '40px', fontFamily: 'sans-serif', background: '#f5f5f5', minHeight: '100vh' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '24px' }}>Employee Directory</h1>
        <div style={{ marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '10px 16px', borderRadius: '8px', width: '300px', border: '1px solid #ccc' }}
          />
          <button onClick={() => setIsModalOpen(true)} style={{ marginLeft: '12px', padding: '10px 16px', borderRadius: '8px', background: '#667eea', color: '#fff', border: 'none', cursor: 'pointer' }}>
            Add Employee
          </button>
        </div>

        {error && <div style={{ background: '#fee', padding: '12px', borderRadius: '8px', marginBottom: '16px' }}>{error}</div>}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '20px' }}>
          {filteredEmployees.map((emp) => {
            const deptColor = getDepartmentColor(emp.department);
            return (
              <div key={emp._id} style={{ background: '#fff', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 10px rgba(0,0,0,0.08)', textAlign: 'center', position: 'relative' }}>
                
                {/* Employee Image */}
                {emp.image && (
                  <img
                    src={emp.image}
                    alt={emp.name}
                    style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', marginBottom: '16px' }}
                  />
                )}

                <h2 style={{ fontSize: '20px', marginBottom: '4px' }}>{emp.name}</h2>
                <p style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>ID: {emp.employeeId}</p>
                
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
                  <button onClick={() => handleEdit(emp)} style={{ padding: '6px 10px', borderRadius: '8px', border: 'none', background: '#fcd34d', cursor: 'pointer' }}>Edit</button>
                  <button onClick={() => handleDelete(emp._id)} style={{ padding: '6px 10px', borderRadius: '8px', border: 'none', background: '#fca5a5', cursor: 'pointer' }}>Delete</button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span style={{ background: deptColor.bg, color: deptColor.text, padding: '4px 8px', borderRadius: '8px' }}>{deptColor.icon} {emp.department}</span>
                  <span>💼 {emp.role}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', width: '100%', maxWidth: '500px', position: 'relative' }}>
              <button onClick={closeModal} style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '24px', border: 'none', background: 'transparent', cursor: 'pointer' }}>×</button>
              <h2 style={{ marginBottom: '16px' }}>{editingEmployee ? 'Edit Employee' : 'Add Employee'}</h2>

              {/* Form Fields */}
              {['name','employeeId','role','contact'].map((field) => (
                <div key={field} style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', marginBottom: '4px' }}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                  <input
                    type="text"
                    value={formData[field]}
                    onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                    style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #ccc' }}
                  />
                </div>
              ))}

              {/* Department */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '4px' }}>Department</label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #ccc' }}
                >
                  <option value="">Select</option>
                  {['Engineering','Marketing','Sales','HR','Finance','Operations'].map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              {/* Image Upload */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '4px' }}>Profile Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => setFormData({ ...formData, image: reader.result });
                      reader.readAsDataURL(file);
                    }
                  }}
                  style={{ width: '100%' }}
                />
                {formData.image && (
                  <img
                    src={formData.image}
                    alt="Preview"
                    style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', marginTop: '8px' }}
                  />
                )}
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button onClick={closeModal} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: 'none', background: '#ccc', cursor: 'pointer' }}>Cancel</button>
                <button onClick={handleSubmit} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: 'none', background: '#667eea', color: '#fff', cursor: 'pointer' }}>
                  {editingEmployee ? 'Update' : 'Add'}
                </button>
              </div>
            </div>
          </div>
        )}

        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </>
  );
}

      