import { QUERY_ONE_POST } from '../Graphql/Queries'
import Post from '../components/Post'
import Comments from '../components/Comments'
import useQueryPosts from '../hooks/useQueryPosts'

function Article() {
    const { data: post, error } = useQueryPosts({ query: QUERY_ONE_POST, limit: 2, single: true })

    if (error) return <p className="text-center py-10 text-red-500">{error}</p>
    if (!post) return <p className="text-center py-10">No post found</p>

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <Post post={post} />
            {post.comments?.length > 0 && <Comments comments={post.comments} />}
        </div>
    )
}

export default Article
