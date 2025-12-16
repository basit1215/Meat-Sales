// js/admin-api.js
// Helper functions to call backend API endpoints.
// Edit base URL if needed (e.g. const BASE = 'https://your-domain.com';)
const BASE = '';

async function apiGetBranches() {
  const res = await fetch(BASE + '/api/branches');
  if (!res.ok) throw new Error('Failed to load branches');
  return res.json();
}

async function apiGetBranch(branchId) {
  const res = await fetch(BASE + `/api/branches/${branchId}`);
  if (!res.ok) throw new Error('Failed to load branch');
  return res.json();
}

async function apiGetMeats(branchId) {
  // Expected response: [{id, name, price, available}, ...]
  const res = await fetch(BASE + `/api/branches/${branchId}/meat-types`);
  if (!res.ok) throw new Error('Failed to load meats');
  return res.json();
}

async function apiUpdatePrice(meatId, body) {
  // body: { price: number }
  const res = await fetch(BASE + `/api/meats/${meatId}/price`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    const text = await res.text().catch(()=>null);
    throw new Error('Price update failed: ' + (text || res.status));
  }
  return res.json().catch(()=>null);
}

async function apiUpdateAvailability(meatId, body) {
  // body: { available: boolean }
  const res = await fetch(BASE + `/api/meats/${meatId}/availability`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    const text = await res.text().catch(()=>null);
    throw new Error('Availability update failed: ' + (text || res.status));
  }
  return res.json().catch(()=>null);
}

// Export small helpers for pages that expect functions
window.apiGetBranches = apiGetBranches;
window.apiGetBranch = apiGetBranch;
window.apiGetMeats = apiGetMeats;
window.apiUpdatePrice = apiUpdatePrice;
window.apiUpdateAvailability = apiUpdateAvailability;
