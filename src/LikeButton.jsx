function LikeButton({handleLike,likes,isLiked}){
    return <>
    
    Like:{likes}
    <button style ={{color:isLiked? "blue":"black"}} onClick={handleLike}><i class="fa-solid fa-thumbs-up"></i></button>
    </>
}
export default LikeButton;