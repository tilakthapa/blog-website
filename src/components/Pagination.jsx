import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Pagination({ totalPage }) {
    const { search } = useLocation();
    const [pageNumbers, setPageNumbers] = useState([]);
    const page = Number(new URLSearchParams(search).get('page')) || 1;

    useEffect(() => {
        if (totalPage <= 1) return;

        let newArr = [];

        if (totalPage <= 5) {
            newArr = Array.from({ length: totalPage }, (_, i) => i + 1);
        } else if (page <= 2) {
            newArr = [1, 2, 3, 4, 5];
        } else if (page >= totalPage - 2) {
            newArr = Array.from({ length: 5 }, (_, i) => totalPage - 4 + i);
        } else {
            newArr = [page - 2, page - 1, page, page + 1, page + 2];
        }

        setPageNumbers(newArr);
    }, [totalPage, page]);

    if (totalPage <= 1) return null;

    return (
        <div className="flex items-center justify-center gap-3 py-6">
            <Link
                to={`?page=${page - 1 <= 1 ? 1 : page - 1}`}
                className="text-gray-700 hover:text-blue-500 flex items-center gap-1"
            >
                <i className="fa-solid fa-arrow-left" /> Prev
            </Link>

            <ul className="flex gap-2">
                {pageNumbers.map((num) => (
                    <Link key={num} to={`?page=${num}`}>
                        <li
                            className={`px-3 py-1 rounded-md border ${page === num
                                    ? 'bg-blue-500 text-white border-blue-500'
                                    : 'hover:bg-blue-100 border-gray-300'
                                }`}
                        >
                            {num}
                        </li>
                    </Link>
                ))}
            </ul>

            <Link
                to={`?page=${page + 1 >= totalPage ? totalPage : page + 1}`}
                className="text-gray-700 hover:text-blue-500 flex items-center gap-1"
            >
                Next <i className="fa-solid fa-arrow-right" />
            </Link>
        </div>
    );
}

export default Pagination;
