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
      className={`w-[412px] mx-auto justify-center h-12  p-auto py-2 bg-[#FF8D28]  font-Poppins text-[#F3F3F3] rounded-[4px] htransition ${extraClass}`}
      onClick={handleClick}
      disabled={loading}
    >
      {loading ? "Loading..." : text}
    </button>
  );
};

export default Button;
