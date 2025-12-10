import { Suspense } from "react";
import LoginContent from "./LoginContent";

function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[70vh]">
          <div className="w-12 h-12 rounded-full border-4 border-violet-500/30 border-t-violet-500 animate-spin"></div>
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}

export default LoginPage;
