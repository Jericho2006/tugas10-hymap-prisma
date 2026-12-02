import React, { useEffect, useState } from 'react';
import {
  getAllPelanggan,
  createPelanggan,
  updatePelanggan,
  deletePelanggan,
} from './services/pelangganService';

export default function KelolaPelanggan() {
  const [pelangganList, setPelangganList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    region: '',
  });

  const loadPelanggan = async () => {
    try {
      setLoading(true);
      const data = await getAllPelanggan();
      setPelangganList(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPelanggan();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updatePelanggan(editingId, formData);
        setEditingId(null);
      } else {
        await createPelanggan(formData);
      }
      setFormData({ name: '', phone: '', address: '', region: '' });
      await loadPelanggan(); 
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (pelanggan) => {
    setEditingId(pelanggan.id);
    setFormData({
      name: pelanggan.name,
      phone: pelanggan.phone,
      address: pelanggan.address,
      region: pelanggan.region,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus data pelanggan ini?')) return;
    try {
      await deletePelanggan(id);
      await loadPelanggan();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container-fluid p-4">
      <h3 className="mb-4">Kelola Pelanggan HYMAP</h3>

      {/* Form Tambah / Edit Data Pelanggan */}
      <div className="card mb-4">
        <div className="card-header fw-bold">
          {editingId ? 'Edit Data Pelanggan' : 'Tambah Data Pelanggan Baru'}
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-3">
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Nama Pelanggan"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                name="phone"
                className="form-control"
                placeholder="No. Telepon / WhatsApp"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                name="address"
                className="form-control"
                placeholder="Alamat Lengkap"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                name="region"
                className="form-control"
                placeholder="Daerah Kiriman (mis. Ketintang)"
                value={formData.region}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-12">
              <button type="submit" className="btn btn-primary me-2">
                {editingId ? 'Simpan Perubahan' : '+ Tambah Pelanggan'}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setEditingId(null);
                    setFormData({ name: '', phone: '', address: '', region: '' });
                  }}
                >
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading ? (
        <p>Memuat data pelanggan...</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th>No</th>
                <th>Nama Pelanggan</th>
                <th>No. Telepon</th>
                <th>Alamat</th>
                <th>Daerah Kiriman</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {pelangganList.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">
                    Belum ada data pelanggan di database.
                  </td>
                </tr>
              ) : (
                pelangganList.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.name}</td>
                    <td>{item.phone}</td>
                    <td>{item.address}</td>
                    <td>{item.region}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(item.id)}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}