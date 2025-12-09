"use client";
import { useState } from "react";
import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
  import { ToastContainer, toast } from 'react-toastify';
import { Bounce } from "react-toastify";


function Profile() {
    const [success, setSuccess] = useState(false);
  const { data: session } = useSession();
  const router = useRouter(); // ✅ always at top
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
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  }
}, [success]);



  useEffect(() => {
    if (!session) {
      router.push("/login"); // ✅ safe, happens after render
    }
  }, [session, router]);

  useEffect(() => {
    if (session?.user) {
      setDetails({
        name: "",
        username: session.user.name || "",
        email: session.user.email || "",
        profilePic: session.user.image || "",
      });
    }
  }, [session]);

  const handleInputChange = (e) => {
    setDetails((prevData) => {
      return { ...prevData, [e.target.name]: e.target.value };
    });
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch("/api/updateProfile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          newData: details,
          oldusername:session.user.name
        }),
      });
      const result = await res.json();
      if (result.success) {
        console.log("Profile Updated!");
        setSuccess(true);
        setDetails({
          name: "",
          username: "",
          email: "",
          profilePic: "",
        });
      } else {
        console.log("Error in update!");
      }
    
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="bg-slate-300 p-2 text-black flex flex-col">
      
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <h1>Welcome to your profile</h1>
      <div className="bg-green-700 w-1/2 flex m-1 flex-col">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          value={details.name}
          onChange={handleInputChange}
          placeholder="Enter name"
          id="name"
        />
      </div>
      <div className="bg-green-700 w-1/2 flex m-1 flex-col">
        <label htmlFor="username">Username</label>
        <input
          type="text"
          name="username"
          value={details.username}
          onChange={handleInputChange}
          placeholder="Enter user name"
          id="username"
        />
      </div>
      <div className="bg-green-700 w-1/2 m-1 flex flex-col">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          value={details.email}
          onChange={handleInputChange}
          placeholder="Enter email"
          id="email"
        />
      </div>
      <div className="bg-green-700 w-1/2 m-1 flex flex-col">
        <label htmlFor="pict">Profile Picture</label>
        <input
          type="text"
          name="profilePic"
          value={details.profilePic}
          onChange={handleInputChange}
          placeholder="Enter URL"
          id="pict"
        />
      </div>
      <button onClick={handleSubmit} className="bg-blue-500 w-1/4 m-auto">
        Save
      </button>
    </div>
  );
}

export default Profile;
