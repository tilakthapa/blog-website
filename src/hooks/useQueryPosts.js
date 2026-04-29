import { useState, useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { graphcms } from '../Graphql/client';
import { useMyContext } from '../context/store';

/**
 * Custom hook to fetch posts or a single post from Hygraph.
 * Handles pagination, errors, and global loading state.
 */
function useQueryPosts({ query, limit = 6, variables = {}, single = false }) {
    const { slug } = useParams();
    const { search, pathname } = useLocation();

    const page = Number(new URLSearchParams(search).get('page')) || 1;
    const skip = (page - 1) * limit;

    const { setLoading, setTotalPage } = useMyContext();
    const [data, setData] = useState(single ? null : []);
    const [error, setError] = useState(null);
    const [localLoading, setLocalLoading] = useState(false);

    // Reset total pages when pathname changes
    useEffect(() => {
        setTotalPage(1);
    }, [pathname, setTotalPage]);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        setLocalLoading(true);

        const queryVariables = {
            limit,
            skip,
            ...(slug && { slug }),
            ...variables,
        };

        graphcms
            .request(query, queryVariables)
            .then((res) => {
                if (!isMounted) return;

                const count = res?.countConnection?.aggregate?.count || 0;
                setTotalPage(Math.ceil(count / limit));

                const key = Object.keys(res).find(
                    (k) => k !== 'countConnection' && res[k]
                );
                setData(res[key] || (single ? null : []));
                setError(null);
            })
            .catch((err) => {
                if (!isMounted) return;
                setError(err.message || 'Something went wrong while fetching data.');
                setData(single ? null : []);
                setTotalPage(1);
            })
            .finally(() => {
                if (!isMounted) return;
                setLoading(false);
                setLocalLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, [query, slug, limit, skip, JSON.stringify(variables), setLoading, single]);

    return { data, error, loading: localLoading };
}

export default useQueryPosts;
