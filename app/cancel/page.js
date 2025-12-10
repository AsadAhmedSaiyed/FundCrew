import Link from "next/link";
import Card from "../components/Card";
import Button from "../components/Button";

export default function Cancel() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <Card className="p-12 flex flex-col items-center justify-center text-center max-w-lg w-full border-red-500/30">
        <div className="w-20 h-20 mb-6 bg-red-500/10 rounded-full flex items-center justify-center text-4xl text-red-500">
          ❌
        </div>

        <h1 className="text-3xl font-bold text-white mb-2">
          Payment Cancelled
        </h1>
        <p className="text-gray-400 mb-8">
          The payment process was not completed. You haven't been charged.
        </p>

        <Link href="/">
          <Button variant="outline" className="!px-8 !py-3">
            Return Home
          </Button>
        </Link>
      </Card>
    </div>
  );
}
