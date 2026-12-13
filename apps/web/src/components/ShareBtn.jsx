import Button from "./Button";

function ShareBtn(postId) {

    const sharePost = async () => {
        const url = `${window.location.origin}/post/${postId.id}`;
        console.log(postId.id)

        if(navigator.share){
            await navigator.share({
                title : "Check Out This Post Bitch!!!", 
                url : url
            })
        } else {
            await navigator.clipboard.writeText(url);
            alert("Link Copied, You Better Share This!!!")
        }
    }

    return (
        <Button onClick={sharePost}>Share</Button>
    )
}

export default ShareBtn