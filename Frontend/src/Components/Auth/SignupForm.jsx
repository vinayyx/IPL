import { useState } from "react";
import { Phone, Lock, User, Eye, EyeOff, UserPlus } from "lucide-react";
import InputField from "./InputField";

function SignupForm({ onSwitch }) {

  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="flex flex-col gap-4">

      <InputField
        icon={Phone}
        placeholder="Phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <InputField
        icon={User}
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <InputField
        icon={Lock}
        placeholder="Password"
        type={showPass ? "text" : "password"}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        right={
          <button onClick={() => setShowPass(!showPass)}>
            {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        }
      />

      <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-green-500 text-white font-bold">
        <UserPlus size={16} />
        Create Account
      </button>

      <p className="text-center text-xs text-gray-400">
        Already have an account?{" "}
        <button onClick={onSwitch} className="text-blue-400 font-bold">
          Login
        </button>
      </p>

    </div>
  );
}

export default SignupForm;