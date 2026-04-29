import { useParams } from 'react-router-dom';
import { QUERY_SEARCH_POSTS } from '../Graphql/Queries';
import Posts from '../components/Posts';
import useQueryPosts from '../hooks/useQueryPosts';

function SearchResult() {
    const { slug } = useParams(); // get the search term from URL
    const { data: posts, error } = useQueryPosts({
        query: QUERY_SEARCH_POSTS, limit: 5,
        variables: { search: slug }, // must match GraphQL variable name
    });

    if (error)
        return <h2 className="text-center py-10 text-red-500">{error}</h2>;

    return <Posts posts={posts} />;
}

export default SearchResult;
