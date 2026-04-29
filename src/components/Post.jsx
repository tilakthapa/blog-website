import React from 'react'

function Post({ post }) {
    return (
        <article className="bg-white shadow-lg rounded-xl p-6 mb-8">
            <h1 className="text-3xl font-bold mb-4">{post.title}</h1>

            {/* Published date */}
            <div className="flex items-center text-gray-500 mb-4">
                <i className="far fa-clock mr-2"></i>
                <span>{new Date(post.updatedAt).toDateString()}</span>
            </div>

            {/* Categories */}
            <div className="flex gap-2 mb-6 flex-wrap">
                {post.categories?.map(category => (
                    <span
                        key={category.id}
                        className="px-2 py-1 text-sm rounded-md text-white"
                        style={{ background: category.color?.css || '#333' }}
                    >
                        {category.name}
                    </span>
                ))}
            </div>

            {/* Cover Image */}
            {post.coverPhoto?.url && (
                <img
                    src={post.coverPhoto.url}
                    alt={post.title}
                    className="w-full h-96 object-cover rounded-lg mb-6"
                />
            )}

            {/* Content */}
            <div
                className="prose max-w-none mb-8"
                dangerouslySetInnerHTML={{ __html: post.content.html }}
            />
        </article>
    )
}

export default Post
