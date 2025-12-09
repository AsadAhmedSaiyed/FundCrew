"use client"
import { useEffect } from "react";
import { useSession, signIn, signOut } from "next-auth/react"
import { useRouter} from "next/navigation";

function LoginPage() {
  const {data : session} = useSession()
 const router = useRouter()             // ✅ always at top

  useEffect(() => {
    if (session) {
      router.push("/profile") // ✅ safe, happens after render
    }
  }, [session, router])
  
  return (
    <div className="text-white text-center mx-autocpy-14">
      <h1 className="font-bold text-3xl">
        Login/Signup to get your fans support
      </h1>
      <div className="flex justify-center flex-col items-center">
        <button className="flex items-center bg-white border border-gray-300 rounded-lg shadow-md max-w-xs px-6 py-2 text-sm font-medium text-gray-800 hover:bg-gray-200 focus:outline-none">
          <svg
            className="h-6 w-6 mr-2"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="-0.5 0 48 48"
          >
            <g fill="none" fillRule="evenodd">
              <path
                d="M9.827 24c0-1.524.253-2.986.705-4.356L2.623 13.604A23.77 23.77 0 0 0 .214 24c0 3.737.868 7.262 2.407 10.388l7.905-6.051A14.14 14.14 0 0 1 9.827 24"
                fill="#FBBC05"
              />
              <path
                d="M23.714 10.133c3.311 0 6.302 1.173 8.652 3.093L39.202 6.4C35.036 2.773 29.695.533 23.714.533c-9.287 0-17.268 5.311-21.09 13.071l7.909 6.039c1.822-5.532 7.017-9.51 13.181-9.51"
                fill="#EB4335"
              />
              <path
                d="M23.714 37.867c-6.165 0-11.36-3.979-13.182-9.511l-7.909 6.038C6.445 42.156 14.427 47.467 23.714 47.467c5.732 0 11.204-2.035 15.312-5.848l-7.507-5.804c-2.118 1.334-4.785 2.052-7.805 2.052"
                fill="#34A853"
              />
              <path
                d="M46.145 24c0-1.387-.213-2.88-.534-4.267H23.714v9.067h12.605c-.63 3.091-2.345 5.468-4.8 7.014l7.507 5.804C43.339 37.614 46.145 31.65 46.145 24"
                fill="#4285F4"
              />
            </g>
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* LINKEDIN */}
        <button className="flex items-center bg-white border border-gray-300 rounded-lg shadow-md max-w-xs px-6 py-2 text-sm font-medium text-gray-800 hover:bg-gray-200">
          <svg
            className="h-6 w-6 mr-2"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 -2 44 44"
          >
            <path
              fill="#007EBB"
              d="M746 305h-9.725v-14.062c0-3.68-1.521-6.193-4.866-6.193-2.559 0-3.982 1.696-4.644 3.33-.248.587-.209 1.404-.209 2.221V305h-9.634s.124-24.909 0-27.173h9.634v4.265c.569-1.864 3.647-4.525 8.56-4.525 6.095 0 10.883 3.908 10.883 12.325V305zM707.18 274.428c-3.104 0-5.117-2.077-5.117-4.71 0-2.684 2.072-4.718 5.238-4.718 3.164 0 5.109 2.029 5.171 4.71 0 2.633-2.007 4.718-5.292 4.718zm-4.07 3.399h8.576V305h-8.576V277.827z"
              transform="translate(-702 -265)"
            />
          </svg>
          <span>Continue with LinkedIn</span>
        </button>

        {/* TWITTER */}
        <button className="flex items-center bg-white border border-gray-300 rounded-lg shadow-md max-w-xs px-6 py-2 text-sm font-medium text-gray-800 hover:bg-gray-200">
          <svg
            className="h-6 w-6 mr-2"
            viewBox="0 -4 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#00AAEC"
              d="M348 168.735c-1.764.803-3.663 1.346-5.655 1.589 2.034-1.248 3.595-3.227 4.33-5.585-1.905 1.156-4.01 1.997-6.258 2.448-1.792-1.962-4.353-3.187-7.187-3.187-5.435 0-9.844 4.522-9.844 10.098 0 .792.085 1.561.254 2.3-8.185-.422-15.439-4.438-20.299-10.554-.848 1.497-1.333 3.233-1.333 5.082 0 3.502 1.738 6.593 4.381 8.405-1.611-.05-3.132-.509-4.462-1.26v.124c0 4.894 3.395 8.977 7.903 9.902-.825.237-1.696.356-2.594.356-.634 0-1.254-.06-1.854-.178 1.254 4.01 4.888 6.931 9.199 7.009-3.37 2.71-7.618 4.325-12.23 4.325-.794 0-1.58-.046-2.349-.138 4.359 2.86 9.538 4.533 15.096 4.533 18.116 0 28.019-15.385 28.019-28.73 0-.439-.009-.878-.026-1.308 1.924-1.424 3.595-3.201 4.911-5.226"
              transform="translate(-300 -164)"
            />
          </svg>
          <span>Continue with Twitter</span>
        </button>

        {/* FACEBOOK */}
        <button className="flex items-center bg-white border border-gray-300 rounded-lg shadow-md max-w-xs px-6 py-2 text-sm font-medium text-gray-800 hover:bg-gray-200">
          <svg
            className="h-6 w-6 mr-2"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#4460A0"
              d="M225.638 208H202.65A2.65 2.65 0 0 1 200 205.35v-42.7A2.65 2.65 0 0 1 202.65 160h42.702A2.65 2.65 0 0 1 248 162.65v42.7A2.65 2.65 0 0 1 245.351 208h-12.232v-18.588h6.239l.934-7.244h-7.173v-4.625c0-2.098.583-3.527 3.59-3.527h3.836v-6.479c-.663-.088-2.94-.286-5.59-.286-5.53 0-9.316 3.376-9.316 9.576v4.342h-6.255v7.244h6.255V208z"
              transform="translate(-200 -160)"
            />
          </svg>
          <span>Continue with Facebook</span>
        </button>

        {/* GITHUB */}
        <button onClick={()=>signIn("github")} className="flex items-center bg-white border border-gray-300 rounded-lg shadow-md max-w-xs px-6 py-2 text-sm font-medium text-gray-800 hover:bg-gray-200">
          <svg
            className="h-6 w-6 mr-2"
            viewBox="0 0 73 73"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="1"
              y="1"
              width="71"
              height="71"
              rx="14"
              fill="#000"
              stroke="#000"
              strokeWidth="2"
            />
            <path
              fill="#fff"
              d="M36.5 15c-11.598 0-21 9.402-21 21 0 9.281 6.016 17.147 14.36 19.907 1.051.195 1.44-.457 1.44-1.016 0-.503-.018-1.835-.028-3.601-5.842 1.268-7.075-2.816-7.075-2.816-.957-2.43-2.339-3.077-2.339-3.077-1.912-1.307.144-1.28.144-1.28 2.115.149 3.228 2.173 3.228 2.173 1.878 3.219 4.924 2.289 6.126 1.75.19-1.36.735-2.289 1.337-2.815-4.663-.53-9.566-2.332-9.566-10.377 0-2.291.82-4.165 2.165-5.637-.218-.53-.94-2.664.206-5.552 0 0 1.766-.565 5.79 2.154 1.68-.467 3.48-.7 5.27-.71 1.791.01 3.59.243 5.27.71 4.02-2.719 5.784-2.154 5.784-2.154 1.15 2.888.428 5.022.21 5.552 1.35 1.472 2.162 3.346 2.162 5.637 0 8.067-4.91 9.84-9.588 10.36.75.647 1.43 1.922 1.43 3.873 0 2.795-.027 5.043-.027 5.728 0 .565.382 1.22 1.45 1.01C50 53.14 57 45.273 57 36c0-11.598-9.402-21-21-21z"
            />
          </svg>
          <span>Continue with GitHub</span>
        </button>
      </div>
    </div>
  );
}

export default LoginPage;
