// src/components/Navlinks.jsx
import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navlinks({ categories = [] }) {
    const { pathname } = useLocation()

    // Helper function to check if link is active
    const isActive = (path) => pathname === path

    return (
        <ul className="flex flex-col md:flex-row gap-4 md:gap-6 items-center font-medium">
            {/* ❌ Close Menu Button for mobile (optional toggle) */}
            <li className="md:hidden self-end">
                <label htmlFor="menu-btn" className="fa-solid fa-xmark text-xl cursor-pointer" />
            </li>

            {/* 🏠 "All" Link */}
            <li>
                <Link
                    to="/"
                    className={`transition-colors duration-200 ${isActive('/') ? 'text-blue-400 font-semibold' : 'hover:text-blue-400'
                        }`}
                >
                    All
                </Link>
            </li>

            {/* 📚 Dynamic Categories */}
            {categories.map((category) => {
                const categoryPath = `/posts/${category.slug}`
                const active = isActive(categoryPath)

                return (
                    <li key={category.slug}>
                        <Link
                            to={categoryPath}
                            className={`transition-colors duration-200 ${active ? 'text-blue-400 font-semibold' : 'hover:text-blue-400'
                                }`}
                        >
                            {category.name}
                        </Link>
                    </li>
                )
            })}
        </ul>
    )
}

export default Navlinks
