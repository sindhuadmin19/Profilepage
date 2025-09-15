"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [formData, setFormData] = useState({});
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
  });
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      const parsed = JSON.parse(userData);
      setUser(parsed);
      setFormData(parsed);
    } else {
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  // ✅ Update profile info
  const handleSaveProfile = () => {
    localStorage.setItem("user", JSON.stringify(formData));
    setUser(formData);
    setIsEditing(false);
    setMessage("Profile updated successfully ✅");
    setTimeout(() => setMessage(""), 2000);
  };

  // ✅ Change password
  const handleChangePassword = () => {
    if (passwordData.oldPassword !== user.password) {
      setMessage("❌ Old password is incorrect");
      return;
    }
    if (passwordData.newPassword.length < 3) {
      setMessage("❌ Password must be at least 3 characters");
      return;
    }
    const updatedUser = { ...user, password: passwordData.newPassword };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setIsChangingPassword(false);
    setPasswordData({ oldPassword: "", newPassword: "" });
    setMessage("✅ Password updated successfully!");
    setTimeout(() => setMessage(""), 2000);
  };

  if (!user) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-blue-100 via-blue-200 to-blue-300 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* Profile Section */}
        <div className="flex flex-col items-center mb-6">
          <img
            src={user.avatar || "/default-avatar.png"}
            alt="Profile Avatar"
            className="w-24 h-24 rounded-full border-4 border-blue-400 shadow-md mb-4"
          />
          <h1 className="text-2xl font-bold">{user.name}</h1>
          <p className="text-gray-600">{user.bio || "No bio available"}</p>
        </div>

        {/* Show message */}
        {message && (
          <p className="text-center text-sm text-green-600 mb-3">{message}</p>
        )}

        {/* Basic Info or Edit Form */}
        {!isEditing ? (
          <div className="text-left space-y-2 mb-6">
            <p><span className="font-semibold">Username:</span> {user.username}</p>
            <p><span className="font-semibold">Email:</span> {user.email}</p>
            <p><span className="font-semibold">Phone:</span> {user.phone || "Not provided"}</p>
            <p><span className="font-semibold">Role:</span> {user.role || "Member"}</p>
            <p><span className="font-semibold">Address:</span> {user.address || "Not provided"}</p>
          </div>
        ) : (
          <div className="space-y-3 mb-6">
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full border p-2 rounded"
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full border p-2 rounded"
            />
            <input
              type="text"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full border p-2 rounded"
            />
            <input
              type="text"
              placeholder="Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full border p-2 rounded"
            />
            <textarea
              placeholder="Bio"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full border p-2 rounded"
            />
            <button
              onClick={handleSaveProfile}
              className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
            >
              Save Changes
            </button>
          </div>
        )}

        {/* Change Password Form */}
        {isChangingPassword && (
          <div className="space-y-3 mb-6">
            <input
              type="password"
              placeholder="Old Password"
              value={passwordData.oldPassword}
              onChange={(e) =>
                setPasswordData({ ...passwordData, oldPassword: e.target.value })
              }
              className="w-full border p-2 rounded"
            />
            <input
              type="password"
              placeholder="New Password"
              value={passwordData.newPassword}
              onChange={(e) =>
                setPasswordData({ ...passwordData, newPassword: e.target.value })
              }
              className="w-full border p-2 rounded"
            />
            <button
              onClick={handleChangePassword}
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              Update Password
            </button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => setIsChangingPassword(!isChangingPassword)}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {isChangingPassword ? "Cancel" : "Change Password"}
          </button>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="w-full bg-green-400 text-white py-2 rounded-lg hover:bg-green-500 transition"
          >
            {isEditing ? "Cancel" : "Edit Profile"}
          </button>
          <button
            onClick={handleLogout}
            className="w-full bg-red-400 text-white py-2 rounded-lg hover:bg-red-500 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
