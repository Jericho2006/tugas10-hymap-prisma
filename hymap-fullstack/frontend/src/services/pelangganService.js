const API_URL = 'http://localhost:3000/customers';

export async function getAllPelanggan(region = '') {
  const url = region
    ? `${API_URL}?region=${encodeURIComponent(region)}`
    : API_URL;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Gagal mengambil data pelanggan');
  return response.json();
}

export async function createPelanggan(dataPelanggan) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataPelanggan),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Gagal menambah pelanggan');
  }
  return response.json();
}

export async function updatePelanggan(id, dataPelanggan) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataPelanggan),
  });
  if (!response.ok) throw new Error('Gagal memperbarui data pelanggan');
  return response.json();
}

export async function deletePelanggan(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Gagal menghapus pelanggan');
}