import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Appbar } from "../components/Appbar";
import { Button } from "../components/Button";

export const Dashboard = () => {
  const navigate = useNavigate();

  // State
  const [firstName, setFirstName] = useState("");
  const [balance, setBalance] = useState(0);
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("");

  const currentUserId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  // Fetch user info
  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/v1/user/bulk", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const currentUser = res.data.user.find(u => u._id === currentUserId);
        if (currentUser) setFirstName(currentUser.firstName);
      } catch (err) {
        console.log("Error fetching user info", err);
      }
    };
    fetchUserInfo();
  }, [currentUserId, token]);

  // Fetch balance
  const fetchBalance = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/v1/account/balance", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBalance(res.data.balance);
    } catch (err) {
      console.log("Error fetching balance", err);
    }
  };
  useEffect(() => { fetchBalance(); }, []);

  // Fetch users list
  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/v1/user/bulk?filter=${filter}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(response => {
        const otherUsers = response.data.user.filter(u => u._id !== currentUserId);
        setUsers(otherUsers);
      })
      .catch(err => console.log(err));
  }, [filter, currentUserId, token]);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Appbar */}
      <Appbar firstName={firstName} />

      {/* Dashboard Container */}
      <div className="max-w-5xl mx-auto p-6">

        {/* Balance Card */}
        <div className="bg-white shadow-md rounded-lg p-6 mb-6 flex flex-col sm:flex-row sm:justify-between sm:items-center">
          <div className="text-gray-700 font-semibold text-lg">Your Balance</div>
          <div className="text-green-600 font-bold text-2xl mt-2 sm:mt-0">
            ₹ {balance.toFixed(2)}
          </div>
        </div>

        {/* User Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search users..."
            className="w-full sm:w-80 px-4 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>

        {/* Users List */}
        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user._id}
              className="bg-white shadow rounded-lg p-4 flex justify-between items-center hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center space-x-4">
                <div className="rounded-full h-12 w-12 bg-blue-200 flex justify-center items-center text-xl font-bold text-blue-800">
                  {user.firstName[0].toUpperCase()}
                </div>
                <div className="font-medium text-gray-800">
                  {user.firstName} {user.lastName}
                </div>
              </div>
              <Button
                label="Send Money"
                onClick={() => navigate(`/send?id=${user._id}&name=${user.firstName}`)}
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};