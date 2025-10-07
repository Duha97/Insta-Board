import { useState } from "react";
import './userCard.css';

export default function UserCard({picture,name,email}){
    const [likes, setLikes] = useState(0);
    const [showEmail, setShowEmail] = useState(true);

    const likeMe = () =>{
        setLikes(likes +1);
    };

    const toggleEmail = () =>{
        setShowEmail(prev => !prev);
    };

    return(
        <div className="user-card">
        <img src={picture}/>
        <h3>Name: {name}</h3>
        {showEmail && <p>Email: {email}</p>}
        <button onClick={toggleEmail}>{showEmail ? "Hide Email" : "Show Email"}</button>
        <button onClick={likeMe}>Like</button>
        <p>Likes: {likes}</p>
        </div>
    );
}
