const API_URL = `${import.meta.env.VITE_API_URL}/transactions`;

// Get the login token
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

// Get all transactions
export const getTransactions = async () => {
  const response = await fetch(API_URL, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to load transactions.");
  }

  return data;
};

// Add or update a transaction
export const saveTransaction = async (transactionData, editingId) => {
  const response = await fetch(
    editingId ? `${API_URL}/${editingId}` : API_URL,
    {
      method: editingId ? "PUT" : "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(transactionData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not save transaction.");
  }

  return data;
};

// Delete a transaction
export const deleteTransaction = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not delete transaction.");
  }

  return data;
};
