export default function UserProfile({name, mutualFriends, avatar}){
    return <div classNmae="user">
        <img src={avatar} style={{marginRight: "20px"}} />
        <div>
            <h2>{name}</h2>
            <h6>{mutualFriends} mutual friends</h6>
        </div>
    </div>
}