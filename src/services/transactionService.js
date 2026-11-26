
const API_URL = "http://localhost:5000/api/transactions";

// Get all transactions
export const getTransactions = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Unable to load transactions.");
  }

  return response.json();
};

// Add or update a transaction
export const saveTransaction = async (transactionData, editingId) => {
  const response = await fetch(
    editingId ? `${API_URL}/${editingId}` : API_URL,
    {
      method: editingId ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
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
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not delete transaction.");
  }

  return data;
};
