import React from 'react'
import { motion } from 'framer-motion'
import { FaExclamationTriangle } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function NotFound() {
    return (
        <div className="w-full min-h-screen flex flex-col items-center justify-center bg-[#fafafa] text-black px-6">
            {/* Animated Icon */}
            <motion.div
                initial={{ scale: 0, rotate: -180, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 1, type: 'spring' }}
                className="mb-6"
            >
                <FaExclamationTriangle className="text-yellow-400 text-8xl drop-shadow-lg" />
            </motion.div>

            {/* Animated Text */}
            <motion.h1
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-5xl font-bold mb-3"
            >
                404 - Page Not Found
            </motion.h1>

            <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="text-gray-400 mb-8 text-center max-w-md"
            >
                Oops! The page you’re looking for doesn’t exist or may have been moved.
            </motion.p>

            {/* Button Animation */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
            >
                <Link
                    to="/"
                    className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-all duration-200 shadow-md hover:shadow-yellow-400/30"
                >
                    Go Back Home
                </Link>
            </motion.div>
        </div>
    )
}

export default NotFound
