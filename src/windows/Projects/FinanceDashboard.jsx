import React, { useState } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  PieChart, 
  Pie, 
  Cell
} from 'recharts';
import { ArrowUpRight, ArrowDownRight, DollarSign, Wallet, CreditCard, PlusCircle } from 'lucide-react';
import { useOSStore } from '../../store/useOSStore';

const trendData = [
  { name: 'Mon', Balance: 2400, Expenses: 400 },
  { name: 'Tue', Balance: 3000, Expenses: 300 },
  { name: 'Wed', Balance: 2800, Expenses: 800 },
  { name: 'Thu', Balance: 3500, Expenses: 200 },
  { name: 'Fri', Balance: 4300, Expenses: 500 },
  { name: 'Sat', Balance: 4100, Expenses: 900 },
  { name: 'Sun', Balance: 5420, Expenses: 150 },
];

const categoryData = [
  { name: 'Rent', value: 500, color: '#6366f1' },
  { name: 'Food', value: 300, color: '#10b981' },
  { name: 'Shopping', value: 250, color: '#f59e0b' },
  { name: 'Utilities', value: 200, color: '#ef4444' },
];

const initialTransactions = [
  { id: 1, name: 'AWS Cloud Hosting', category: 'Infrastructure', amount: -45.00, date: 'June 18', type: 'expense' },
  { id: 2, name: 'Stripe Payout', category: 'Income', amount: 850.00, date: 'June 17', type: 'income' },
  { id: 3, name: 'Github Copilot', category: 'Tools', amount: -10.00, date: 'June 15', type: 'expense' },
  { id: 4, name: 'Figma Pro Subscription', category: 'Design', amount: -15.00, date: 'June 12', type: 'expense' },
];

export default function FinanceDashboard() {
  const { theme } = useOSStore();
  const isDarkMode = theme === 'dark';

  const [transactions, setTransactions] = useState(initialTransactions);
  const [newTxName, setNewTxName] = useState('');
  const [newTxAmount, setNewTxAmount] = useState('');
  const [newTxCategory, setNewTxCategory] = useState('Tools');

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!newTxName || !newTxAmount) return;
    
    const amountNum = parseFloat(newTxAmount);
    const newTx = {
      id: Date.now(),
      name: newTxName,
      category: newTxCategory,
      amount: amountNum,
      date: 'Today',
      type: amountNum >= 0 ? 'income' : 'expense'
    };

    setTransactions([newTx, ...transactions]);
    setNewTxName('');
    setNewTxAmount('');
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 select-none overflow-y-auto">
      {/* Upper stats summary */}
      <div className={`p-4 border-b flex flex-wrap gap-4 items-center justify-between shrink-0 ${
        isDarkMode ? 'border-white/5 bg-zinc-950/20' : 'border-black/5 bg-white/40'
      }`}>
        <div className="flex flex-col">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Project 3 Showcase</span>
          <h2 className="text-sm font-bold text-gray-900 dark:text-white my-0.5">Personal Finance Dashboard</h2>
          <span className="text-[10px] text-gray-600 dark:text-gray-400 font-mono">React, Node.js, Recharts</span>
        </div>

        {/* Small stats cards */}
        <div className="flex gap-4.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Wallet size={16} />
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] text-gray-600 dark:text-gray-400 font-semibold uppercase">Total Balance</span>
              <span className="text-xs font-bold text-gray-900 dark:text-white">$5,420.00</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-600 dark:text-rose-400">
              <CreditCard size={16} />
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] text-gray-600 dark:text-gray-400 font-semibold uppercase">Weekly Expenses</span>
              <span className="text-xs font-bold text-gray-900 dark:text-white">$1,250.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main grids */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Trend Area Chart (Recharts) */}
        <div className={`p-4 rounded-xl border md:col-span-2 flex flex-col gap-2 ${
          isDarkMode ? 'bg-zinc-900/30 border-white/5' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300 uppercase">Balance & Spending Trends</span>
          <div className="h-44 w-full text-[9px] font-semibold font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#888" tickLine={false} />
                <YAxis stroke="#888" tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? '#18181b' : '#fff',
                    borderColor: isDarkMode ? '#27272a' : '#e4e4e7',
                    borderRadius: '8px',
                    fontSize: '10px'
                  }} 
                />
                <Area type="monotone" dataKey="Balance" stroke="#10b981" fillOpacity={1} fill="url(#colorBalance)" strokeWidth={2} />
                <Area type="monotone" dataKey="Expenses" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpenses)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expenses Pie Chart */}
        <div className={`p-4 rounded-xl border flex flex-col gap-2 ${
          isDarkMode ? 'bg-zinc-900/30 border-white/5' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300 uppercase">Expense Categories</span>
          <div className="h-32 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={30}
                  outerRadius={50}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {/* Pie Legends */}
          <div className="grid grid-cols-2 gap-1.5 text-[9px] text-gray-600 dark:text-gray-400">
            {categoryData.map((item, idx) => (
              <span key={idx} className="flex items-center gap-1.5 font-medium truncate">
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: item.color }}></span>
                {item.name}: ${item.value}
              </span>
            ))}
          </div>
        </div>

        {/* Transactions ledger */}
        <div className={`p-4 rounded-xl border md:col-span-2 flex flex-col gap-3 ${
          isDarkMode ? 'bg-zinc-900/30 border-white/5' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300 uppercase">Recent Transactions</span>
          
          <div className="flex flex-col gap-2 max-h-48 overflow-y-auto no-scrollbar">
            {transactions.map((tx) => (
              <div 
                key={tx.id} 
                className={`p-2.5 rounded-lg border flex items-center justify-between transition-colors ${
                  isDarkMode ? 'bg-black/10 border-white/5 hover:bg-black/20' : 'bg-slate-50 border-slate-200 hover:bg-slate-100 shadow-sm'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-900 dark:text-gray-100">{tx.name}</span>
                  <span className="text-[9px] text-gray-600 dark:text-gray-400 mt-0.5">{tx.category} • {tx.date}</span>
                </div>
                <div className={`text-[11px] font-bold flex items-center gap-0.5 ${
                  tx.amount >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                }`}>
                  {tx.amount >= 0 ? (
                    <>
                      <ArrowUpRight size={12} /> +${tx.amount.toFixed(2)}
                    </>
                  ) : (
                    <>
                      <ArrowDownRight size={12} /> -${Math.abs(tx.amount).toFixed(2)}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Form: Mock Input Transaction */}
        <div className={`p-4 rounded-xl border flex flex-col gap-3 ${
          isDarkMode ? 'bg-zinc-900/30 border-white/5' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300 uppercase">Add Transaction</span>
          
          <form onSubmit={handleAddTransaction} className="flex flex-col gap-2.5">
            <input 
              type="text" 
              placeholder="Merchant Name"
              value={newTxName}
              onChange={(e) => setNewTxName(e.target.value)}
              className={`px-2.5 py-1.5 rounded-lg text-xs border focus:outline-none focus:border-emerald-500 ${
                isDarkMode ? 'bg-black/20 border-white/5 text-white' : 'bg-white border-black/5 text-gray-800'
              }`}
            />
            <input 
              type="number" 
              step="0.01"
              placeholder="Amount (Negative for Expense)"
              value={newTxAmount}
              onChange={(e) => setNewTxAmount(e.target.value)}
              className={`px-2.5 py-1.5 rounded-lg text-xs border focus:outline-none focus:border-emerald-500 ${
                isDarkMode ? 'bg-black/20 border-white/5 text-white' : 'bg-white border-black/5 text-gray-800'
              }`}
            />
            <select 
              value={newTxCategory}
              onChange={(e) => setNewTxCategory(e.target.value)}
              className={`px-2 py-1.5 rounded-lg text-xs border focus:outline-none focus:border-emerald-500 ${
                isDarkMode ? 'bg-zinc-900 border-white/5 text-white' : 'bg-white border-black/5 text-gray-800'
              }`}
            >
              <option value="Tools">Tools</option>
              <option value="Infrastructure">Infrastructure</option>
              <option value="Design">Design</option>
              <option value="Income">Income</option>
            </select>
            
            <button 
              type="submit"
              className="py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1 shadow-md"
            >
              <PlusCircle size={12} /> Post Transaction
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
