"use client";
import { Geist } from "next/font/google";
import "../assets/styles/login-placeholder-style.css";

interface props {
  className?: string;
  title?: string;
}

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

function Placeholder({ className, title }: props) {
  return (
    <div className={`placeholder-body ${className}`}>
      <div className="placeholder">
        <div className="el"></div>
        {title && (
          <h1 className="placeholder-title text-[#010101] dark:text-[#e5e5e5]!">
            {title}
          </h1>
        )}
      </div>
    </div>
  );
}

export default Placeholder;
