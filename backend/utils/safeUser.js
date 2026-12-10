// Shape of the user object sent to the frontend (never includes the password hash).
const toSafeUser = (u) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  phone: u.phone || "",
  role: u.role,
  profileImage: u.profileImage || "",
  qualification: u.qualification || "",
  specialization: u.specialization || "",
  experience: u.experience || "",
  bio: u.bio || "",
  availability: u.availability || "available",
  createdAt: u.createdAt,
});

module.exports = toSafeUser;
