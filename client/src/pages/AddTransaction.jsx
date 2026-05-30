import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const CATEGORIES = ['Food', 'Rent', 'Travel', 'Shopping', 'Bills', 'Education', 'Healthcare', 'Entertainment', 'Other'];

const AddTransaction = () => {
  const navigate = useNavigate();
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [transactions, setTransactions] = useState([]);
  const [editId, setEditId] = useState(null);

  const fetchTransactions = async () => {
    const res = await api.get('/transactions');
    setTransactions(res.data);
  };

  useEffect(() => { fetchTransactions(); }, []);

  const resetForm = () => {
    setType('expense');
    setAmount('');
    setCategory(CATEGORIES[0]);
    setDate(new Date().toISOString().split('T')[0]);
    setDescription('');
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { type, amount: Number(amount), category, date, description };
    try {
      if (editId) {
        await api.put(`/transactions/${editId}`, payload);
        toast.success('Transaction updated');
      } else {
        await api.post('/transactions', payload);
        toast.success('Transaction added');
      }
      resetForm();
      fetchTransactions();
    } catch (err) {
      toast.error('Failed to save transaction');
    }
  };

  const handleEdit = (t) => {
    setEditId(t._id);
    setType(t.type);
    setAmount(t.amount);
    setCategory(t.category);
    setDate(new Date(t.date).toISOString().split('T')[0]);
    setDescription(t.description);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this transaction?')) {
      await api.delete(`/transactions/${id}`);
      toast.success('Deleted');
      fetchTransactions();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">{editId ? 'Edit' : 'Add'} Transaction</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow space-y-4">
        <div className="flex space-x-4">
          <select value={type} onChange={(e) => setType(e.target.value)} className="border p-2 rounded">
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} className="border p-2 rounded w-full" required />
        </div>
        <div className="flex space-x-4">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2 rounded">
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border p-2 rounded" />
        </div>
        <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="border p-2 rounded w-full" />
        <div className="flex space-x-2">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">{editId ? 'Update' : 'Add'}</button>
          {editId && <button type="button" onClick={resetForm} className="bg-gray-400 text-white px-4 py-2 rounded">Cancel</button>}
        </div>
      </form>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Transaction List</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead><tr className="bg-gray-100"><th className="p-2">Date</th><th>Type</th><th>Category</th><th>Amount</th><th>Description</th><th>Actions</th></tr></thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t._id} className="border-b">
                  <td className="p-2">{new Date(t.date).toLocaleDateString()}</td>
                  <td className={`capitalize ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>{t.type}</td>
                  <td>{t.category}</td>
                  <td>₹{t.amount}</td>
                  <td>{t.description}</td>
                  <td>
                    <button onClick={() => handleEdit(t)} className="text-blue-600 mr-2">Edit</button>
                    <button onClick={() => handleDelete(t._id)} className="text-red-600">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AddTransaction;