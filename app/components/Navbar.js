"use client";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
function Navbar() {
  const { data: session } = useSession();
  console.log("Session : ", session);
  return (
    <nav className="bg-black text-lg text-white flex justify-between items-center h-16 px-4">
      <div className="logo font-bold">
        <Link href={"/"}>Get Me a Chai!</Link>
      </div>
      {/* <ul className="flex justify-between gap-6">
                <li>Home</li>
                <li>About</li>
                <li>Projects</li>
                <li>Sign Up</li>
                <li>Login</li>
            </ul> */}
      <div>
        
       {session && (
          <Link href={`/${session.user.name}`}>
            <button className="rounded-2xl text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">
              Your Page
            </button>
          </Link>
       )}
        {session && (
          <Link href={"/profile"}>
            <button className="rounded-2xl text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">
              Profile
            </button>
          </Link>
        )}
        {session && (
          <button
            onClick={() => signOut()}
            className="rounded-2xl text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"
          >
            Logout
          </button>
        )}
        {!session && (
          <Link href={"/login"}>
            <button className="rounded-2xl text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">
              Login
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
