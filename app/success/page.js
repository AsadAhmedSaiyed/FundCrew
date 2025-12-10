import { Suspense } from "react";
import SuccessContent from "./SuccessContent";

export default function Success() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center px-4">
          <div className="w-20 h-20 relative">
            <div className="absolute inset-0 rounded-full border-4 border-violet-500/30 border-t-violet-400 animate-spin"></div>
          </div>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
