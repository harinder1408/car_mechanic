import { useState, useEffect } from 'react'
import api from '../services/api'
import './Admin.css'

function Admin() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicle_make: '',
    vehicle_model: '',
    license_plate: '',
    issue_description: ''
  })
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    fetchCustomers()
  }, [])

  const fetchCustomers = async () => {
    setLoading(true)
    try {
      const response = await api.get('/customers')
      setCustomers(response.data)
    } catch (error) {
      console.error('Error fetching customers:', error)
      alert('Error loading customers. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (editingId) {
        await api.put(`/customers/${editingId}`, formData)
      } else {
        await api.post('/customers', formData)
      }
      resetForm()
      fetchCustomers()
    } catch (error) {
      console.error('Error saving customer:', error)
      alert('Error saving customer. Please check all required fields.')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (customer) => {
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      vehicle_make: customer.vehicle_make || '',
      vehicle_model: customer.vehicle_model || '',
      license_plate: customer.license_plate || '',
      issue_description: customer.issue_description || ''
    })
    setEditingId(customer.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this customer?')) {
      return
    }
    setLoading(true)
    try {
      await api.delete(`/customers/${id}`)
      fetchCustomers()
    } catch (error) {
      console.error('Error deleting customer:', error)
      alert('Error deleting customer.')
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      vehicle_make: '',
      vehicle_model: '',
      license_plate: '',
      issue_description: ''
    })
    setEditingId(null)
  }

  return (
    <div className="admin">
      <div className="admin-container">
        <h1>Customer Management</h1>

        <div className="admin-section">
          <h2>{editingId ? 'Edit Customer' : 'Add New Customer'}</h2>
          <form onSubmit={handleSubmit} className="customer-form">
            <div className="form-row">
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Vehicle Make</label>
                <input
                  type="text"
                  value={formData.vehicle_make}
                  onChange={(e) => setFormData({ ...formData, vehicle_make: e.target.value })}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Vehicle Model</label>
                <input
                  type="text"
                  value={formData.vehicle_model}
                  onChange={(e) => setFormData({ ...formData, vehicle_model: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>License Plate</label>
                <input
                  type="text"
                  value={formData.license_plate}
                  onChange={(e) => setFormData({ ...formData, license_plate: e.target.value })}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Issue Description</label>
              <textarea
                rows="4"
                value={formData.issue_description}
                onChange={(e) => setFormData({ ...formData, issue_description: e.target.value })}
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Saving...' : (editingId ? 'Update Customer' : 'Add Customer')}
              </button>
              {editingId && (
                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="admin-section">
          <h2>Customer List</h2>
          {loading && customers.length === 0 ? (
            <div className="loading">Loading customers...</div>
          ) : customers.length === 0 ? (
            <div className="no-data">No customers found. Add your first customer above.</div>
          ) : (
            <div className="customers-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Vehicle</th>
                    <th>License Plate</th>
                    <th>Issue</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((customer) => (
                    <tr key={customer.id}>
                      <td>{customer.name}</td>
                      <td>{customer.email}</td>
                      <td>{customer.phone}</td>
                      <td>
                        {customer.vehicle_make && customer.vehicle_model
                          ? `${customer.vehicle_make} ${customer.vehicle_model}`
                          : customer.vehicle_make || customer.vehicle_model || '-'}
                      </td>
                      <td>{customer.license_plate || '-'}</td>
                      <td className="issue-cell">
                        {customer.issue_description ? (
                          <span title={customer.issue_description}>
                            {customer.issue_description.length > 30
                              ? `${customer.issue_description.substring(0, 30)}...`
                              : customer.issue_description}
                          </span>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td>
                        <button
                          className="btn-edit"
                          onClick={() => handleEdit(customer)}
                          disabled={loading}
                        >
                          Edit
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDelete(customer.id)}
                          disabled={loading}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Admin
