import { React, useState } from "react";
const Button = ({ text, onClick, extraClass = "" }) => {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    try {
      onClick();
    } catch (error) {
      console.error("Button click error:", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <button
      className={`w-160 h-12 opacity-1 px-4 py-2 bg-[#515DEF]  font-Poppins text-[#F3F3F3] rounded-[4px] hover:bg-blue-700 transition ${extraClass}`}
      onClick={handleClick}
      disabled={loading}
    >
      {loading ? "Loading..." : text}
    </button>
  );
};

export default Button;
