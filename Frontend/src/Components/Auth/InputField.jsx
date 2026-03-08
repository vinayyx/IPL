import React from "react";

function InputField({ icon: Icon, placeholder, type = "text", value, onChange, right }) {
  return (
    <div className="relative flex items-center">
      <div className="absolute left-3 z-10">
        <Icon size={16} strokeWidth={2} style={{ color: "#4a5a72" }} />
      </div>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full pl-10 pr-10 py-3 text-sm font-medium rounded-xl outline-none text-white"
        style={{
          background: "#0d1420",
          border: "1.5px solid rgba(255,255,255,0.07)",
        }}
      />

      {right && <div className="absolute right-3">{right}</div>}
    </div>
  );
}

export default InputField;