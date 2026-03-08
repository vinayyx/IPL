import { useState } from "react";
import { Phone, Lock, Eye, EyeOff, LogIn } from "lucide-react";
import InputField from "./InputField";

function LoginForm({ onSwitch }) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="flex flex-col gap-4">

      {/* Phone */}
      <InputField
        icon={Phone}
        placeholder="Phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      {/* Password */}
      <InputField
        icon={Lock}
        placeholder="Password"
        type={showPass ? "text" : "password"}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        right={
          <button
            onClick={() => setShowPass(!showPass)}
            className="text-slate-400 hover:text-white transition"
          >
            {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        }
      />

      {/* Forgot */}
      <div className="flex justify-end text-[12px] text-slate-400">
        <button className="hover:text-blue-400 transition">
          Forgot password?
        </button>
      </div>

      {/* Login Button */}
      <button
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        style={{
          background: "linear-gradient(135deg,#1a8fff,#0d6fd4)",
          boxShadow: "0 8px 24px rgba(26,143,255,0.35)",
        }}
      >
        <LogIn size={18} />
        Log In 
      </button>

      {/* Divider */}
      <div className="flex items-center gap-3 my-1">
        <div className="flex-1 h-[1px] bg-white/10"></div>
        <span className="text-[11px] text-slate-500">OR</span>
        <div className="flex-1 h-[1px] bg-white/10"></div>
      </div>

      {/* Register Switch */}
      <p className="text-center text-[13px] text-slate-400">
        Don't have an account?{" "}
        <button
          onClick={onSwitch}
          className="text-green-400 font-semibold hover:text-green-300 transition"
        >
          Register Now
        </button>
      </p>

    </div>
  );
}

export default LoginForm;