import { QUERY_POSTS } from '../Graphql/Queries'
import Posts from '../components/Posts'
import useQueryPosts from '../hooks/useQueryPosts'

const Home = () => {
    const { data: posts, error } = useQueryPosts({ query: QUERY_POSTS }) // default limit 6\

    if (error) return <h2 className="text-center py-10 text-red-500">{error}</h2>

    return <Posts posts={posts} />
}

export default Home
