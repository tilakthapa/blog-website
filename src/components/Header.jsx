// src/components/Header.jsx
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navlinks from './NavLinks'
import { graphcms } from '../Graphql/client'
import { QUERY_SLUG_CATEGORIES } from '../Graphql/Queries'

function Header() {
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await graphcms.request(QUERY_SLUG_CATEGORIES)
                setCategories(res.categories || [])
            } catch (err) {
                console.error('Error fetching categories:', err)
                setError('Failed to load categories')
            } finally {
                setLoading(false)
            }
        }

        fetchCategories()
    }, [])

    return (
        <header className="bg-[#ffc1c1] text-black px-4 py-3 shadow-md sticky top-0 z-50">
            <nav className="flex items-center justify-between max-w-6xl mx-auto">
                <Link to="/" className="text-2xl font-bold tracking-wide hover:text-gray-600">
                    Hygraph Blog
                </Link>

                <input type="checkbox" id="menu-btn" hidden />
                {loading ? (
                    <p className="text-gray-400 text-sm">Loading...</p>
                ) : error ? (
                    <p className="text-red-400 text-sm">{error}</p>
                ) : (
                    <Navlinks categories={categories} />
                )}

                <label
                    htmlFor="menu-btn"
                    className="fa-solid fa-bars text-xl cursor-pointer md:hidden bg-black"
                />
            </nav>
        </header>
    )
}

export default Header
