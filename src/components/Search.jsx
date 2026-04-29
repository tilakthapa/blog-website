import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { FaSearch } from "react-icons/fa"

function Search() {
    const navigate = useNavigate()
    const [search, setSearch] = useState('')

    function handleSearch(e) {
        e.preventDefault()
        const value = search.trim().replace(/\s+/g, '-').toLowerCase()
        if (!value) return
        navigate(`/search/${value}`)
        setSearch('')
    }

    return (
        <form
            onSubmit={handleSearch}
            className="flex items-center justify-center w-full max-w-md mx-auto mt-8"
        >
            <div className="flex justify-between w-full bg-white rounded-full shadow-md overflow-hidden border border-gray-200 focus-within:ring-2 focus-within:ring-blue-500 transition-all duration-300">
                <input
                    type="search"
                    placeholder="Search articles, topics..."
                    required
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="flex px-5 py-3 text-gray-700 placeholder-gray-400 focus:outline-none"
                />
                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 flex items-center justify-center transition-all duration-200"
                >
                    <FaSearch className="text-lg" />
                </button>
            </div>
        </form>
    )
}

export default Search
