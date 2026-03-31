import React from "react";

const UserInfoSideBar = () => {
  const handleNameClick = () => {
    window.open("https://labelsbank.vercel.app", "_blank");
  };
  const handleLogoClick = () => {
    window.open("https://labelsbank.vercel.app", "_blank");
  };

  return (
    <div>
      <div className="flex flex-col items-center justify-center p-3 text-center">
        {" "}
        <img
          src="/logo.png"
          alt="Labels Bank Logo"
          className="cursor-pointer max-h-[60px] mb-2 "
          onClick={handleLogoClick}
        />{" "}
        <h1
          onClick={handleNameClick}
          className="cursor-pointer text-xl font-bold text-gray-800 dark:text-gray-200 hover:text-blue-600 transition"
        >
          Labels Bank
        </h1>
        <p className="text-sm italic text-gray-500 dark:text-gray-400 mt-1">
          --- Powered by Hat Tech Media ---
        </p>
      </div>
    </div>
  );
};

export default UserInfoSideBar;
