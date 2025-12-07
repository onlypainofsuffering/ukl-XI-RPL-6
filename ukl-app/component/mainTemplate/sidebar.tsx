"use client";

// Import React hooks dan komponen
import { useState } from "react";
import MenuItem from "./menuItem";
import Image from "next/image";

export default function Sidebar() {
    // STATE untuk membuka / menutup sidebar
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div>
            {/* ================= SIDEBAR ================= */}
            <aside
                className={`
          fixed top-0 left-0 h-full w-64 bg-[#113965]
          text-gray-50 shadow-lg p-5
          transform transition-transform duration-300 z-40
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
            >
                {/* Tombol Close (X) ketika sidebar terbuka */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="absolute top-3 right-3 text-gray-50 focus:outline-none"
                >
                    {isOpen ? (
                        // ICON CLOSE
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-8 h-8"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    ) : null}
                </button>

                {/* ================= LOGO + TITLE ================= */}
                <div className="flex items-center gap-1 mb-8 mt-12">
                    {/* Judul sidebar */}
                    <h1 className="font-poppins font-semibold text-2xl">
                        Digital Library
                    </h1>
                </div>

                {/* ================= MENU LIST ================= */}
                <MenuItem label="Home" href="/manager/home" />
                <MenuItem label="Reading Book" href="/manager/readingBook" />
                <MenuItem label="Writer" href="/manager/writers" />
            </aside>

            {/* Tombol Hamburger ketika sidebar tertutup */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed top-3 left-3 z-50 text-[#113965]"
                >
                    {/* ICON HAMBURGER */}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-8 h-8"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 6h16M4 12h16M4 18h16"
                        />
                    </svg>
                </button>
            )}
        </div>
    );
}
