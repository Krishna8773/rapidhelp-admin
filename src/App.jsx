import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // stop page refresh
    setError("");
    setSuccess("");

    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    // Dummy credentials check
    if (username === "admin" && password === "admin123") {
      setSuccess("Login successful!");
      // later you can redirect to dashboard
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen bg-[#e8dfc8] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-yellow-400 rounded-2xl flex items-center justify-center shadow-md text-3xl">
            🔒
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Admin Login
        </h2>
        <p className="text-center text-gray-500 mt-2 mb-6">
          Access the Rapid Help dashboard
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter username"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          {/* Success Message */}
          {success && (
            <p className="text-green-600 text-sm">{success}</p>
          )}

          <button
            type="submit"
            className="w-full bg-yellow-400 text-gray-800 font-semibold py-3 rounded-2xl shadow-md hover:bg-yellow-500 transition duration-200"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Default credentials: <span className="font-medium">admin / admin123</span>
        </p>

      </div>
    </div>
  );
}

export default App;