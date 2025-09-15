"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const users = [
  {
    id: 1,
    username: "User One",
    password: "234567",
    name: "Ramya",
    email: "user1@example.com",
    phone: "9876543210",
    role: "Admin",
    address: "123 Main St, Cityville",
    bio: "Passionate developer and tech enthusiast.",
    avatar: "/avatar1.png",
  },
  {
    id: 2,
    username: "User Two",
    password: "789012",
    name: "Suma",
    email: "user2@example.com",
    phone: "9876543220",
    role: "User",
    address: "456 Park Ave, Townsville",
    bio: "Loves traveling and photography.",
    avatar: "/avatar2.png",
  },
   {
    id: 3,
    username: "User Three",
    password: "805514",
    name: "sahil",
    email: "user3@example.com",
    phone: "9876543220",
    role: "User",
    address: "456 Park Ave, Townsville",
    bio: "Loves traveling and photography.",
    avatar: "/avatar2.png",
  },
   {
    id: 4,
    username: "User Four",
    password: "789015",
    name: "karthik",
    email: "user4@example.com",
    phone: "9876543220",
    role: "User",
    address: "456 Park Ave, Townsville",
    bio: "Loves traveling and photography.",
    avatar: "/avatar2.png",
  },
];

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) router.push("/profile");
  }, [router]);

  const handleLogin = () => {
    const user = users.find((u) => u.username === username && u.password === password);
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      router.push("/profile");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-center mb-6">Login</h1>
        
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        
        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>

        {error && <p className="mt-4 text-red-500 text-center">{error}</p>}
      </div>
    </div>
  );
}
