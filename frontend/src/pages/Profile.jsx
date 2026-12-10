import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { updateUser } from "../services/userService";
import { changePassword } from "../services/authService";

const roleLabel = { user: "User", adviser: "Adviser", admin: "Admin" };

// Same page for every role: edit your own details and change your own password.
const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user.name || "", email: user.email || "", phone: user.phone || "",
    qualification: user.qualification || "", specialization: user.specialization || "",
    experience: user.experience || "", bio: user.bio || "", availability: user.availability || "available",
  });
  const [profileMsg, setProfileMsg] = useState({ type: "", text: "" });
  const [savingProfile, setSavingProfile] = useState(false);

  const [pw, setPw] = useState({ currentPassword: "", newPassword: "", confirm: "" });
  const [pwMsg, setPwMsg] = useState({ type: "", text: "" });
  const [savingPw, setSavingPw] = useState(false);

  const isAdviser = user.role === "adviser";

  const saveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg({ type: "", text: "" });
    try {
      const payload = { name: form.name, email: form.email, phone: form.phone };
      if (isAdviser) {
        ["qualification", "specialization", "experience", "bio", "availability"].forEach((f) => (payload[f] = form[f]));
      }
      const saved = await updateUser(user.id, payload);
      updateProfile(saved);
      setProfileMsg({ type: "ok", text: "Profile updated successfully" });
    } catch (err) {
      setProfileMsg({ type: "error", text: err.response?.data?.message || "Unable to update profile" });
    } finally {
      setSavingProfile(false);
    }
  };

  const savePassword = async (e) => {
    e.preventDefault();
    setPwMsg({ type: "", text: "" });
    if (pw.newPassword !== pw.confirm) {
      return setPwMsg({ type: "error", text: "Passwords do not match" });
    }
    setSavingPw(true);
    try {
      await changePassword({ currentPassword: pw.currentPassword, newPassword: pw.newPassword });
      setPw({ currentPassword: "", newPassword: "", confirm: "" });
      setPwMsg({ type: "ok", text: "Password changed successfully" });
    } catch (err) {
      setPwMsg({ type: "error", text: err.response?.data?.message || "Unable to change password" });
    } finally {
      setSavingPw(false);
    }
  };

  const field = (obj, setObj, name, label, props = {}) => (
    <div>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        value={obj[name]}
        onChange={(e) => setObj({ ...obj, [name]: e.target.value })}
        className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
        {...props}
      />
    </div>
  );

  const banner = (m) =>
    m.text && (
      <div className={`text-sm px-3 py-2 rounded-md ${m.type === "ok" ? "bg-primary-50 text-primary-700" : "bg-red-50 text-red-600"}`}>
        {m.text}
      </div>
    );

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
        <p className="text-gray-500 text-sm">Signed in as {roleLabel[user.role]}.</p>
      </div>

      <form onSubmit={saveProfile} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
        <h2 className="font-semibold text-gray-800">Personal Details</h2>
        {field(form, setForm, "name", "Name", { required: true })}
        {field(form, setForm, "email", "Email", { type: "email", required: true })}
        {field(form, setForm, "phone", "Phone")}
        {isAdviser && (
          <>
            {field(form, setForm, "specialization", "Specialization")}
            {field(form, setForm, "qualification", "Qualification")}
            {field(form, setForm, "experience", "Experience")}
            <div>
              <label className="text-sm font-medium text-gray-700">Bio</label>
              <textarea
                rows={3} value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Availability</label>
              <select
                value={form.availability}
                onChange={(e) => setForm({ ...form, availability: e.target.value })}
                className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
              >
                <option value="available">Available</option>
                <option value="busy">Busy</option>
                <option value="unavailable">Unavailable</option>
              </select>
            </div>
          </>
        )}
        {banner(profileMsg)}
        <button disabled={savingProfile} className="px-5 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:opacity-60">
          {savingProfile ? "Saving..." : "Save Changes"}
        </button>
      </form>

      <form onSubmit={savePassword} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
        <h2 className="font-semibold text-gray-800">Change Password</h2>
        {field(pw, setPw, "currentPassword", "Current Password", { type: "password", required: true })}
        {field(pw, setPw, "newPassword", "New Password", { type: "password", required: true, minLength: 6 })}
        {field(pw, setPw, "confirm", "Confirm New Password", { type: "password", required: true, minLength: 6 })}
        {banner(pwMsg)}
        <button disabled={savingPw} className="px-5 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:opacity-60">
          {savingPw ? "Saving..." : "Change Password"}
        </button>
      </form>
    </div>
  );
};

export default Profile;
