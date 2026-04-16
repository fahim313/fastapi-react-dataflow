import React, { useState, useEffect } from 'react';

const Home = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch(import.meta.env.VITE_API_URL);
        if (!response.ok) throw new Error("Server error");
        const data = await response.json();
        setTodos(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("data load failed,please check the backend server");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 md:px-10">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-slate-800 mb-2">
            📋 Todo Dashboard
          </h1>
          <p className="text-slate-500">FastAPI backend থেকে প্রাপ্ত সরাসরি ডেটা</p>
        </div>

        {/* Status Messages */}
        {loading && (
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <span className="ml-3 text-indigo-600 font-medium">Loading data...</span>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded shadow-sm">
            <p className="text-red-700 font-bold">⚠️ Error: {error}</p>
          </div>
        )}

        {/* Stylish Table */}
        {!loading && !error && (
          <div className="overflow-hidden bg-white rounded-xl shadow-lg border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-800">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">ID</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">Task Details</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">Description</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {todos.length > 0 ? (
                  todos.map((item) => (
                    <tr key={item.id} className="hover:bg-indigo-50 transition-colors duration-200">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-indigo-600">
                        #{item.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-semibold text-slate-700">{item.title}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {item.description}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                          item.completed 
                          ? 'bg-green-100 text-green-700 border border-green-200' 
                          : 'bg-amber-100 text-amber-700 border border-amber-200'
                        }`}>
                          <span className={`w-2 h-2 mr-2 rounded-full ${item.completed ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                          {item.completed ? 'Completed' : 'Pending'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-10 text-center text-slate-400 italic">
                      No data available in the system.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer */}
        <p className="mt-8 text-center text-slate-400 text-sm">
          React + Tailwind + FastAPI Stack
        </p>
      </div>
    </div>
  );
};

export default Home;