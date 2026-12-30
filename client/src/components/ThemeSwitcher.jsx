import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

const ThemeSwitcher = ({ inline = false }) => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleStorageChange = () => {
      const savedTheme = localStorage.getItem("theme") || "light";
      setTheme(savedTheme);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    window.dispatchEvent(new Event("storage"));
  };

  const isDark = theme === "dark";

  if (inline) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        className="relative inline-flex items-center justify-between w-16 h-[34px] p-[3px] rounded-full bg-zinc-200 dark:bg-[#191919] border border-black/10 dark:border-[#363532] cursor-pointer transition-colors duration-300"
      >
        <span
          className={`absolute top-[3px] left-[3px] w-[26px] h-[26px] rounded-full bg-white dark:bg-[#262624] shadow-sm transition-transform duration-300 ${
            isDark ? "translate-x-[30px]" : "translate-x-0"
          }`}
        />

        <span
          className={`relative z-10 flex items-center justify-center w-[26px] h-[26px] transition-colors ${
            !isDark ? "text-zinc-900" : "text-zinc-500 dark:text-[#9e9d96]"
          }`}
        >
          <Sun size={15} strokeWidth={2.2} />
        </span>

        <span
          className={`relative z-10 flex items-center justify-center w-[26px] h-[26px] transition-colors ${
            isDark ? "text-[#ecebe4]" : "text-zinc-500"
          }`}
        >
          <Moon size={14} strokeWidth={2.2} />
        </span>
      </button>
    );
  }


  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="hidden md:flex fixed right-4 top-1/2 -translate-y-1/2 z-50 flex-col items-center justify-between w-10 h-[118px] p-1 rounded-full bg-[#ebebeb] dark:bg-[#191919] border border-black/10 dark:border-[#363532] shadow-md cursor-pointer transition-colors duration-300"
    >
    
      <span
        className={`absolute left-1 top-1 w-[30px] h-[62px] rounded-full bg-white dark:bg-[#262624] shadow transition-transform duration-300 ${
          isDark ? "translate-y-0" : "translate-y-[46px]"
        }`}
      />

      <span
        className={`relative z-10 flex flex-col items-center justify-center gap-1 w-full flex-1 text-xs transition-colors ${
          isDark
            ? "text-[#ecebe4] font-semibold"
            : "text-zinc-600 dark:text-[#9e9d96] font-medium"
        }`}
      >
        {isDark && <Moon size={13} strokeWidth={2.2} />}
        <span className="[writing-mode:vertical-rl] rotate-180 leading-none">
          Dark
        </span>
      </span>

      <span
        className={`relative z-10 flex flex-col items-center justify-center gap-1 w-full flex-1 text-xs transition-colors ${
          !isDark
            ? "text-zinc-900 font-semibold"
            : "text-zinc-600 dark:text-[#9e9d96] font-medium"
        }`}
      >
        {!isDark && <Sun size={14} strokeWidth={2.2} />}
        <span className="[writing-mode:vertical-rl] rotate-180 leading-none">
          Light
        </span>
      </span>
    </button>
  );
};

export default ThemeSwitcher;
