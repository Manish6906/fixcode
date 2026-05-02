import React from "react";

export default function GradientBorderButton() {
  return (
    <div className="flex items-center bg-black">
      <button className="relative rounded-md p-[1.5px] overflow-hidden">
        
        {/* Bigger Gradient Layer */}
        <span className="absolute -inset-[250%] animate-[spin_6s_linear_infinite] bg-[conic-gradient(#3A1C71,#DF7A78,#DF7A78,#3A1C71)]"></span>

        {/* Inner Button */}
        <span className="relative z-10 flex items-center justify-center px-6 py-2 rounded-md bg-[#05070d] text-white text-[12px] font-medium">
          Available for work
        </span>

      </button>
    </div>
  );
}