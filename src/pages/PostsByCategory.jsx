import { QUERY_POST_BY_CATEGORY } from '../Graphql/Queries'
import Posts from '../components/Posts'
import useQueryPosts from '../hooks/useQueryPosts'

function PostsByCategory() {
    const { data: posts, error } = useQueryPosts({ query: QUERY_POST_BY_CATEGORY, limit: 2 })

    if (error) return <h2 className="text-center py-10 text-red-500">{error}</h2>

    return <Posts posts={posts} />
}

export default PostsByCategory
