import { MoveLeft, MoveRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-[#030303] text-white flex items-center justify-center px-4 sm:px-6">
      <div className="w-full max-w-[560px]">
        {/* Home */}
        <div className="mb-6 flex justify-center items-center">
          <button className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition font-semibold">
            <MoveLeft size={16} />
            Home
          </button>
        </div>

        <Card
          className="overflow-hidden rounded-xl bg-[#0B0B0B] p-0 mx-auto"
          style={{ border: "0.75px solid #525252", width: "434px" }}
        >
          <div className="px-6 py-6 sm:px-8 sm:py-7">
            {/* Title */}
            <h1 className="mb-6 text-center text-xl font-bold sm:text-3xl">
              Create an account
            </h1>

            {/* Email */}
            <div className="mb-4 space-y-1.5">
              <label className="text-sm font-medium">Email</label>
              <Input
                type="email"
                placeholder="example@gmail.com"
                className="h-11 border-[#3b3b3b] bg-transparent placeholder:text-gray-500 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>

            {/* Username */}
            <div className="mb-4 space-y-1.5">
              <label className="text-sm font-medium">Username</label>
              <Input
                type="text"
                placeholder="Enter username"
                className="h-11 border-[#3b3b3b] bg-transparent placeholder:text-gray-500 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>

            {/* Password */}
            <div className="mb-4 space-y-1.5">
              <label className="text-sm font-medium">Password</label>
              <Input
                type="password"
                placeholder="Enter password"
                className="h-11 border-[#3b3b3b] bg-transparent placeholder:text-gray-500 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>

            {/* Cloudflare Turnstile Placeholder */}
            <div className="mb-5 flex justify-center">
              <div className="w-full max-w-[300px] rounded bg-white p-2">
                <div className="flex h-[52px] items-center px-3">
                  <div className="mr-3 h-6 w-6 rounded border border-gray-500" />
                  <span className="text-sm text-black">
                    Verify you are human
                  </span>

                  <div className="ml-auto text-[10px] font-semibold text-gray-500">
                    CLOUDFLARE
                  </div>
                </div>
              </div>
            </div>

            {/* Create Account Button */}
            <Button className="h-12 w-full justify-center items-center rounded-lg bg-gradient-to-r from-violet-600 to-purple-500 text-white hover:from-violet-500 hover:to-purple-400">
              Create an account
              <MoveRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Footer */}
          <div className="bg-[#1D1D1D] px-6 py-4 text-center text-xs text-gray-400">
            By using this website, you agree to our{" "}
            <span className="cursor-pointer text-violet-500 hover:underline">
              Terms of Use
            </span>{" "}
            and our{" "}
            <span className="cursor-pointer text-violet-500 hover:underline">
              Privacy Policy
            </span>
            .
          </div>
        </Card>
      </div>
    </div>
  );
}
