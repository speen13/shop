"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="w-full bg-white/80 backdrop-blur-md shadow-md fixed top-0 left-0 z-50">
            <div className="max-w-6xl mx-auto flex items-center justify-between p-4">

                {/* Logo */}
                <Link href="/" className="dark:text-black  text-xl font-bold">
                    LOGO
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden md:flex gap-6 text-lg text-gray-700">
                    <Link href="/about" className="hover:underline">
                        О нас
                    </Link>
                    <Link href="/contacts" className="hover:underline">
                        Контакты
                    </Link>
                </nav>

                {/* Mobile burger */}
                <button
                    className="md:hidden"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle Menu"
                >
                    {open ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile panel */}
            {open && (
                <div className="md:hidden bg-white/95 backdrop-blur-sm w-full shadow-md p-4 flex flex-col gap-4 text-lg text-gray-700">
                    <Link href="/about" onClick={() => setOpen(false)}>
                        О нас
                    </Link>
                    <Link href="/contacts" onClick={() => setOpen(false)}>
                        Контакты
                    </Link>
                </div>
            )}
        </header>
    );
}