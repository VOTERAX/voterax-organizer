import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const Navbar = ({ className }) => {
  const navigate = useNavigate();

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 h-20 border-b border-white/10 bg-[#020202]/80 backdrop-blur-xl flex items-center px-8 justify-between",
        className,
      )}
    >
      {/* Logo Section */}
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <div className="h-9 w-9 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
          <img
            src="/logo1.png"
            alt="Voterax Logo"
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold tracking-tight font-display text-white leading-none">
            Voterax
          </span>
          <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">
            Coordination OS
          </span>
        </div>
      </div>

      {/* Sign In / Sign Up */}
      <div className="flex items-center gap-3">
        <Button
          onClick={() => navigate("/signin")}
          className="rounded-lg bg-[#6F32EB] text-white hover:bg-[#5f28cc] font-medium px-6 h-10 transition-transform hover:scale-105 active:scale-95"
        >
          Sign In
        </Button>
        <Button
          onClick={() => navigate("/signup")}
          className="rounded-lg bg-gray-700 text-white hover:bg-gray-600 font-medium px-6 h-10 transition-transform hover:scale-105 active:scale-95"
        >
          Sign Up
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
