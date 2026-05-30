import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF4560'];

const Dashboard = () => {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const [summaryRes, transRes] = await Promise.all([
        api.get('/dashboard/summary'),
        api.get('/transactions')
      ]);
      setSummary(summaryRes.data);
      setTransactions(transRes.data);
    };
    fetchData();
  }, []);

  if (!summary) return <div>Loading...</div>;

  const pieData = summary.categoryBreakdown.map(cat => ({ name: cat._id, value: cat.total }));

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500">Total Income</p>
          <p className="text-2xl font-bold text-green-600">₹{summary.totalIncome}</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500">Total Expense</p>
          <p className="text-2xl font-bold text-red-600">₹{summary.totalExpense}</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500">Balance</p>
          <p className={`text-2xl font-bold ${summary.balance >= 0 ? 'text-blue-600' : 'text-red-600'}`}>₹{summary.balance}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Expense by Category</h2>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                  {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : <p className="text-gray-500">No expense data</p>}
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Monthly Spending Trend</h2>
          {summary.monthlyTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={summary.monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" fill="#8884d8" name="Spent" />
              </BarChart>
            </ResponsiveContainer>
          ) : <p className="text-gray-500">No monthly data</p>}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead><tr className="bg-gray-100"><th className="p-2">Date</th><th>Type</th><th>Category</th><th>Amount</th><th>Description</th></tr></thead>
            <tbody>
              {transactions.slice(0, 5).map(t => (
                <tr key={t._id} className="border-b">
                  <td className="p-2">{new Date(t.date).toLocaleDateString()}</td>
                  <td className={`capitalize ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>{t.type}</td>
                  <td>{t.category}</td>
                  <td>₹{t.amount}</td>
                  <td>{t.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;