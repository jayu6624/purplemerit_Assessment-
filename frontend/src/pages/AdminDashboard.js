import React, { useState, useEffect } from 'react';
import { userAPI } from '../services/api';
import { toast } from 'react-toastify';
import Modal from 'react-modal';
import './AdminDashboard.css';

Modal.setAppElement('#root');

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  });
  const [loading, setLoading] = useState(true);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionType, setActionType] = useState('');

  useEffect(() => {
    fetchUsers();
  }, [pagination.page]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await userAPI.getAllUsers(pagination.page, pagination.limit);
      setUsers(response.data.users);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const openModal = (user, action) => {
    setSelectedUser(user);
    setActionType(action);
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
    setSelectedUser(null);
    setActionType('');
  };

  const handleAction = async () => {
    try {
      if (actionType === 'activate') {
        await userAPI.activateUser(selectedUser._id);
        toast.success(`User ${selectedUser.email} activated successfully`);
      } else if (actionType === 'deactivate') {
        await userAPI.deactivateUser(selectedUser._id);
        toast.success(`User ${selectedUser.email} deactivated successfully`);
      }
      fetchUsers();
      closeModal();
    } catch (error) {
      const message = error.response?.data?.error || 'Action failed';
      toast.error(message);
    }
  };

  const handlePageChange = (newPage) => {
    setPagination({ ...pagination, page: newPage });
  };

  if (loading && users.length === 0) {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <div className="spinner"></div>
        <p className="loading-text">Loading users...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>User Management Dashboard</h1>
        <p className="dashboard-subtitle">
          Manage user accounts and permissions
        </p>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Email</th>
              <th>Full Name</th>
              <th>Role</th>
              <th>Status</th>
              <th>Last Login</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '30px' }}>
                  No users found
                </td>
              </tr>
            ) : (
              users
                .filter((user) => user.role !== 'admin') // Don't show admin users
                .map((user) => (
                  <tr key={user._id}>
                    <td>{user.email}</td>
                    <td>{user.fullName}</td>
                    <td>
                      <span className={`badge badge-${user.role}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span className={`badge badge-${user.status}`}>
                        {user.status}
                      </span>
                    </td>
                    <td>
                      {user.lastLogin
                        ? new Date(user.lastLogin).toLocaleDateString()
                        : 'Never'}
                    </td>
                    <td>
                      <div className="action-buttons">
                        {user.status === 'inactive' ? (
                          <button
                            className="btn btn-success btn-sm"
                            onClick={() => openModal(user, 'activate')}
                          >
                            Activate
                          </button>
                        ) : (
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => openModal(user, 'deactivate')}
                          >
                            Deactivate
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
            )}
          </tbody>
        </table>
      </div>

      {pagination.pages > 1 && (
        <div className="pagination">
          <button
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={pagination.page === 1}
          >
            Previous
          </button>
          <span>
            Page {pagination.page} of {pagination.pages}
          </span>
          <button
            onClick={() => handlePageChange(pagination.page + 1)}
            disabled={pagination.page === pagination.pages}
          >
            Next
          </button>
        </div>
      )}

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        contentLabel="Confirm Action"
      >
        <div className="modal-header">
          <h2>Confirm {actionType === 'activate' ? 'Activation' : 'Deactivation'}</h2>
        </div>
        <div className="modal-body">
          <p>
            Are you sure you want to {actionType} user{' '}
            <strong>{selectedUser?.email}</strong>?
          </p>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={closeModal}>
            Cancel
          </button>
          <button
            className={`btn ${actionType === 'activate' ? 'btn-success' : 'btn-danger'}`}
            onClick={handleAction}
          >
            Confirm
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
