import { useState } from "react";
import { useParams } from "react-router-dom";
import { graphcms } from "../Graphql/client";
import { CREATE_COMMENT, PUBLISH_COMMENT } from "../Graphql/Mutations";
import { TiUser } from "react-icons/ti";

function Comments({ comments }) {
    const { slug } = useParams();

    const [name, setName] = useState(localStorage.getItem("name") || "");
    const [email, setEmail] = useState(localStorage.getItem("email") || "");
    const [comment, setComment] = useState("");
    const [save, setSave] = useState(true);
    const [loading, setLoading] = useState(false);

    async function handleComment(e) {
        e.preventDefault();

        const variables = { name, email, comment, slug };

        if (save) {
            localStorage.setItem("name", name);
            localStorage.setItem("email", email);
        } else {
            localStorage.removeItem("name");
            localStorage.removeItem("email");
        }

        try {
            setLoading(true);

            const res = await graphcms.request(CREATE_COMMENT, variables);
            const id = res?.createComment?.id;

            if (id) {
                await graphcms.request(PUBLISH_COMMENT, { id });
            }

            setComment(""); // clear comment box
            alert("Comment Posted!");

        } catch (err) {
            console.error(err);
            alert("Something went wrong!");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="max-w-2xl mx-auto my-10 p-6 bg-white shadow-md rounded-2xl">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-b pb-2">Leave a Reply</h2>

            <form onSubmit={handleComment} className="space-y-4">
                <input
                    type="text"
                    required
                    placeholder="Your Name"
                    autoComplete="off"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500"
                />

                <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500"
                />

                <textarea
                    rows="4"
                    required
                    placeholder="Write your comment..."
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                    className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 resize-none"
                ></textarea>

                <div className="flex items-start gap-2">
                    <input
                        type="checkbox"
                        id="chk"
                        onChange={e => setSave(e.target.checked)}
                        className="mt-1 accent-blue-600"
                    />
                    <label htmlFor="chk" className="text-sm text-gray-600">
                        Save my name and email for next time
                    </label>
                </div>

                <button
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700"
                >
                    {loading ? "Posting..." : "Post Comment"}
                </button>
            </form>

            <div className="mt-10">
                <h3 className="text-lg font-semibold mb-4">
                    {comments?.length > 0 ? "Comments" : "No Comments Yet"}
                </h3>

                <div className="space-y-4">
                    {comments?.map(c => (
                        <div key={c.id} className="p-4 border rounded-xl bg-gray-50">
                            <strong className="flex flex-row items-center mb-1">
                                <TiUser className="mr-1.5 text-blue-500 text-md" />
                                {c.name} <span className="text-sm text-gray-500">({c.email})</span>
                            </strong>
                            <p>{c.comment}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Comments;
