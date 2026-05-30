import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

const CATEGORIES = ['Food', 'Rent', 'Travel', 'Shopping', 'Bills', 'Education', 'Healthcare', 'Entertainment', 'Other'];
const currentMonth = new Date().toISOString().slice(0, 7); // e.g., "2026-05"

const Budget = () => {
  const [budgets, setBudgets] = useState([]);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [limit, setLimit] = useState('');

  const fetchBudgets = async () => {
    const res = await api.get('/budgets');
    setBudgets(res.data);
  };

  useEffect(() => { fetchBudgets(); }, []);

  const handleSetBudget = async (e) => {
    e.preventDefault();
    try {
      await api.post('/budgets', { category, month: currentMonth, limit: Number(limit) });
      toast.success('Budget set');
      setLimit('');
      fetchBudgets();
    } catch (err) {
      toast.error('Failed to set budget');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Monthly Budget</h1>
      <form onSubmit={handleSetBudget} className="bg-white p-6 rounded shadow flex space-x-4">
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2 rounded">
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <input type="number" placeholder="Limit (₹)" value={limit} onChange={(e) => setLimit(e.target.value)} className="border p-2 rounded w-40" required />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Set</button>
      </form>

      <div className="space-y-4">
        {budgets.map(b => {
          const percent = b.spent > 0 ? Math.min((b.spent / b.limit) * 100, 100) : 0;
          return (
            <div key={b._id} className="bg-white p-4 rounded shadow">
              <div className="flex justify-between mb-1">
                <span className="font-semibold">{b.category}</span>
                <span>₹{b.spent} / ₹{b.limit}</span>
              </div>
              <div className="w-full bg-gray-200 rounded h-4">
                <div className={`h-4 rounded ${percent >= 90 ? 'bg-red-500' : percent >= 70 ? 'bg-yellow-500' : 'bg-green-500'}`} style={{ width: `${percent}%` }}></div>
              </div>
              {percent >= 90 && <p className="text-red-600 mt-1 text-sm">⚠️ Budget almost exceeded!</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Budget;