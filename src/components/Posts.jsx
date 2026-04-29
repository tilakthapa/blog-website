import React from 'react'
import { Link } from 'react-router-dom'

function Posts({ posts = [] }) {
    if (!Array.isArray(posts) || posts.length === 0) {
        return <p className="text-center text-gray-500 py-10">No posts available yet.</p>
    }

    return (
        <div className="posts-container grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
                const postCategories = Array.isArray(post.categories) ? post.categories : []

                return (
                    <div
                        className="posts-box bg-white shadow hover:shadow-lg rounded-2xl overflow-hidden transition-all duration-300"
                        key={post.id}
                    >
                        {/* --- Post Image --- */}
                        <div className="posts-img relative">
                            <Link to={`/article/${post.slug}`}>
                                <img
                                    src={post.coverPhoto?.url || '/placeholder.jpg'}
                                    alt={post.title}
                                    className="w-full h-64 object-cover"
                                />
                            </Link>

                            {/* --- Category badges over image --- */}
                            <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                                {postCategories.map((category) => (
                                    <Link
                                        to={`/posts/${category.slug}`}
                                        key={category.id}
                                        className="text-xs text-white px-2 py-1 rounded-md"
                                        style={{ background: category.color?.css || '#775858' }}
                                    >
                                        {category.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* --- Post Text --- */}
                        <div className="posts-text p-4 flex flex-col gap-2">
                            <div className="category-time flex justify-between items-center text-sm text-gray-500">
                                <div className="flex gap-2 flex-wrap">
                                    {postCategories.map((category) => (
                                        <Link
                                            to={`/posts/${category.slug}`}
                                            key={category.id}
                                            className="px-2 py-1 rounded-md text-xs"
                                            style={{ background: category.color?.css || '#a32121', color: '#ffffff' }}
                                        >
                                            {category.name}
                                        </Link>
                                    ))}
                                </div>
                                <span className="published-time">
                                    {post.updatedAt ? new Date(post.updatedAt).toDateString() : ''}
                                </span>
                            </div>

                            <Link to={`/article/${post.slug}`}>
                                <h3 className="text-lg font-semibold hover:text-blue-600">{post.title}</h3>
                            </Link>

                            <p className="excerpt text-gray-600 text-sm">{post.description}</p>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default Posts
