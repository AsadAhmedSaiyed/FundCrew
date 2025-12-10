"use client";
import { signIn } from "next-auth/react";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import Card from "../components/Card";
import Button from "../components/Button";

function Profile() {
  const [success, setSuccess] = useState(false);
  const { data: session } = useSession();
  const router = useRouter();
  const [details, setDetails] = useState({
    name: "",
    username: "",
    email: "",
    profilePic: "",
  });

  useEffect(() => {
    if (success) {
      toast.success("Profile Updated!", {
        position: "top-center",
        theme: "dark",
        transition: Bounce,
      });
      setSuccess(false);
    }
  }, [success]);

  useEffect(() => {
    if (!session && session !== undefined) {
      router.push("/login");
    }
  }, [session, router]);

  useEffect(() => {
    if (session?.user) {
      setDetails({
        name: "", // name not in default session often, user creates it
        username: session.user.name || "",
        email: session.user.email || "",
        profilePic: session.user.image || "",
      });
    }
  }, [session]);

  const handleInputChange = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch("/api/updateProfile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          newData: details,
          oldusername: session.user.name
        }),
      });
      const result = await res.json();
      if (result.success) {
        setSuccess(true);
        await signIn('github', { redirect: false });
      } else {
        toast.error("Update failed");
      }
    } catch (e) {
      console.error(e);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10 w-full">
      <ToastContainer />

      <Card className="p-10">
        <h1 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
          Edit Your Profile
        </h1>

        <div className="flex flex-col gap-6">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Display Name</label>
            <input
              type="text"
              name="name"
              value={details.name}
              onChange={handleInputChange}
              placeholder="Enter display name"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Username</label>
            <input
              type="text"
              name="username"
              value={details.username}
              onChange={handleInputChange}
              placeholder="Enter username"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={details.email}
              disabled
              className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-gray-500 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Profile Picture URL</label>
            <input
              type="text"
              name="profilePic"
              value={details.profilePic}
              onChange={handleInputChange}
              placeholder="https://..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors"
            />
          </div>

          <Button variant="primary" onClick={handleSubmit} className="mt-4 w-full">
            Save Changes
          </Button>
        </div>
      </Card>

    </div>
  );
}

export default Profile;
