import  { useEffect, useState } from "react";
import axios from "axios";
import styles from './App.module.scss'
const App = () => {

    const API="https://jsonplaceholder.typicode.com/posts"
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(undefined);
    const [newPost, setNewPost] = useState({ userId: "", title: "" });
 
    useEffect(()=>{
    const fetchViaAsync = async () =>{
      try {
          const response = await axios.get(API);
          console.log(response.data);
    setLoading(false);
    setData(response.data);
} catch (error) {
    console.error("Error:", error);
      setLoading(false)
      setError(error.message)
    }
}
fetchViaAsync();
},[])

if (loading) return <div>Loading...</div>;
if (error) return <div>Error: {error}</div>;

return (
    <div className={styles.container}>
            <h1>Posts</h1>
            <div>
                {
                data.map((post) => (
                    <li key={post.id}><div> {post.title} </div>   <span> {post.body}</span  > </li>
                ))
                }
            </div>
        </div>
    );
};

export default App;


// useEffect(() => {
    
//     axios
//         .get("https://jsonplaceholder.typicode.com/posts")
//         .then((response) => {
//             setData(response.data);
//             setLoading(false);
//             console.log(response);
            
//         })
//         // axios error 
//         .catch((err) => {
//           console.log(err+' err console logged ');
          
//             setError(err.message);
//             setLoading(false);
//         });
// }, []);