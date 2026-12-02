import axios from "axios";
import cookies from "js-cookie";
import { useState, useEffect } from "react";

const Dashboard = () => {
  const API_URL = import.meta.env.VITE_API_URL
  const [messages, setMessages] = useState([]);
  // Placeholder numbers, replace with real data from your backend later
  const [analytics, setAnalytics] = useState({
    totalusers: 0,

    totalMessages: 0,

    totalAdmin: 0,
  });
  const token = cookies.get("token");

  useEffect(() => {
    const fetchMessages = async () => {
      const response = await axios.get(`${API_URL}/api/contact`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessages(response.data.data);
    };

    fetchMessages();
  }, [API_URL, token]);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/api/user/analytics`,

          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        console.log(response.data);

        setAnalytics(response.data.data);
      } catch (error) {
        console.log(error.response?.data?.message || error.message);
      }
    };

    fetchAnalytics();
  }, [API_URL, token]);
  const totalUsers = analytics.totalusers;

const totalMessages = analytics.totalMessages;

const totalAdmins = analytics.totalAdmin;

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>

      {/* Totals */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">Total Users</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{totalUsers}</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">Total Messages</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">
            {totalMessages}
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">Total Admins</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{totalAdmins}</p>
        </div>
      </div>

      {/* Recent messages */}
      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <h2 className="font-semibold text-gray-800">Recent Messages</h2>

        <div className="mt-4 divide-y divide-gray-100">
          {messages.length === 0 && <p>Loading...</p>}
          {messages.slice(0, 4).map((message) => (
            <div key={message._id} className="py-3">
              <div className="flex justify-between">
                <p className="text-sm font-medium text-gray-800">
                  {message.fullName}
                </p>
                <span className="text-xs text-gray-400">{message.email}</span>
              </div>
              <p className="text-sm text-gray-500">{message.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
