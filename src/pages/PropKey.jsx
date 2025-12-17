import http from "@/utils/http";
import truncateByWords from "@/utils/string";
import { useEffect, useState } from "react";
import { ReactSortable } from "react-sortablejs";

function KeyProp() {
    const [todos, setTodos] = useState([]);
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        async function fetchTodos() {
            const response = await http.get("/todos");
            setTodos(response.data.slice(0, 10));
        }
        fetchTodos();
    }, []);

    useEffect(() => {
        async function fetchPosts() {
            const response = await http.get("/posts");
            setPosts(response.data.slice(0, 10));
        }
        fetchPosts();
    }, []);

    return (
        <div>
            <h2>Todo List</h2>
            <ul>
                {todos.map((todo, index) => (
                    <li key={todo.id}>
                        {index + 1} - {todo.title}
                    </li>
                ))}
            </ul>

            <h2>Post List</h2>
            <ReactSortable list={posts} setList={setPosts}>
                {posts.map((post) => (
                    <div
                        key={post.id}
                        style={{
                            padding: "8px",
                            border: "1px solid #ccc",
                            marginBottom: "6px",
                            cursor: "grab",
                        }}
                    >
                        {truncateByWords(post.title, 10)}
                    </div>
                ))}
            </ReactSortable>
        </div>
    );
}

export default KeyProp;
