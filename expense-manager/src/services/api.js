const BASE = '/api/expenses';

export async function addEntry(data) {
    const res = await fetch(BASE, {
        method: 'POST',
        headers: { 'CONTENT-TYPE': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return res.json();
}

export async function getEntries() {
    const res = await fetch(BASE);
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return res.json();
}

export async function deleteEntry(id) {
    const res = await fetch(`${BASE}/${id}`, {
        method: 'DELETE'
    });
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
}