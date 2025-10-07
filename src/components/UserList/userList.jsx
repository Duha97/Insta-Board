import axios from 'axios';
import { useEffect, useState } from "react";
import UserCard from '../UserCard/userCard';
import './userList.css';

export default function UserList(){
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadMore, setLoadMore] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(()=>{
        axios
        .get('https://randomuser.me/api/?results=12')
        .then((res) => {
            setUsers(res.data.results);
            setLoading(false);
        })

        .catch((error) => {
            alert("Error fetching users");
            setLoading(false);
        })
    },[]);

    function loadMoreUsers(){
        setLoadMore(true);
        axios
        .get('https://randomuser.me/api/?results=6')
        .then((res) => {
            setUsers((prevUsers) => [...prevUsers, ...res.data.results]);
            setLoadMore(false);
        })
        .catch((error) => {
            alert("Error loading more users");
            setLoading(false);
        })
    }
    const toggleTheme = () => {
    setDarkMode(prev => !prev);
      };

    const filteredUsers = users.filter(user =>
    user.name.first.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    if (loading) return <p className="loading">Loading...</p>;
    return(
       <div className={`user-list-container ${darkMode ? 'dark' : 'light'}`}>
        <div className="toolbar">
        <button onClick={toggleTheme} className="theme-toggle">
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>

        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

       <h1>Users cards</h1>
       <div className="card-grid">
       {filteredUsers.map((user) => (
        <UserCard name={user.name.first}
        picture={user.picture.large}
        email={user.email} />

       ))}
       </div>
       <button className="load-more-btn" onClick={loadMoreUsers}>Load more</button>
       </div>
    );
}