const reels = [
  {
    id: 1,
    username: "john_doe",
    userPic: "https://randomuser.me/api/portraits/men/11.jpg",
    mainVideo: "./video1.mp4.mp4",
    likeCount: 1200,
    commentCount: 340,
    shareCount: 89,
    isLiked: true,
    isFollow: false,
    userCaption: "Exploring the city vibes 🌆✨",
    isMuted: true
  },
  {
    id: 2,
    username: "emma_watson",
    userPic: "https://randomuser.me/api/portraits/women/21.jpg",
    mainVideo: "./video2.mp4.mp4",
    
    likeCount: 890,
    commentCount: 120,
    shareCount: 44,
    isLiked: false,
    isFollow: true,
    userCaption: "Weekend mood activated 😍🔥",
    isMuted: true
  },
  {
    id: 3,
    username: "travel_with_me",
    userPic: "https://randomuser.me/api/portraits/men/31.jpg",
    mainVideo: "./video3.mp4.mp4",

    likeCount: 5600,
    commentCount: 780,
    shareCount: 310,
    isLiked: true,
    isFollow: true,
    userCaption: "Travel is the only therapy I need ✈️🌍",
    isMuted: true
  },
  {
    id: 4,
    username: "coding_guy",
    userPic: "https://randomuser.me/api/portraits/men/44.jpg",
    likeCount: 430,
    mainVideo: "./video5.mp4.mp4",

    commentCount: 55,
    shareCount: 12,
    isLiked: false,
    isFollow: false,
    userCaption: "Debugging life one line at a time 😅💻",
    isMuted: true
  },
  {
    id: 5,
    username: "fitness_queen",
    userPic: "https://randomuser.me/api/portraits/women/56.jpg",
    mainVideo: "./video6.mp4.mp4",

    likeCount: 3100,
    commentCount: 420,
    shareCount: 150,
    isLiked: true,
    isFollow: true,
    userCaption: "Stronger every single day 💪🔥",
    isMuted: true
  },
  {
    id: 6,
    username: "chef_life",
    userPic: "https://randomuser.me/api/portraits/men/67.jpg",
    mainVideo: "./video1.mp4.mp4",

    likeCount: 980,
    commentCount: 132,
    shareCount: 60,
    isLiked: false,
    isFollow: true,
    userCaption: "Cooking is my happy place 🍳❤️",
    isMuted: true
  },
  {
    id: 7,
    username: "street_style",
    userPic: "https://randomuser.me/api/portraits/women/75.jpg",
    mainVideo: "./video2.mp4.mp4",

    likeCount: 2200,
    commentCount: 310,
    shareCount: 95,
    isLiked: true,
    isFollow: false,
    userCaption: "Street vibes hit different 😎🖤",
    isMuted: true
  },
  {
    id: 8,
    username: "nature_lover",
    userPic: "https://randomuser.me/api/portraits/men/85.jpg",
    mainVideo: "./video3.mp4.mp4",

    likeCount: 1500,
    commentCount: 260,
    shareCount: 70,
    isLiked: false,
    isFollow: true,
    userCaption: "Nature is my peace 🍃🌿",
    isMuted: true
  },
  {
    id: 9,
    username: "funny_memes",
    userPic: "https://randomuser.me/api/portraits/women/95.jpg",
    mainVideo: "./video5.mp4.mp4",

    likeCount: 8000,
    commentCount: 1100,
    shareCount: 420,
    isLiked: true,
    isFollow: true,
    userCaption: "If you laughed, follow me 😂🔥",
    isMuted: true
  },
  {
    id: 10,
    username: "dance_vibes",
    userPic: "https://randomuser.me/api/portraits/women/10.jpg",
    mainVideo: "./video6.mp4.mp4",

    likeCount: 3900,
    commentCount: 540,
    shareCount: 180,
    isLiked: false,
    isFollow: false,
    userCaption: "Dance is my language 💃✨",
    isMuted: true
  }
];




let all = document.querySelector(".allreel");

function chalu(){

    let sum = "";
    
    reels.forEach((e,i) => {
      sum += `
        <div class="reel">
          <div class="image">
            <video  src="${e.mainVideo}" autoplay loop ${e.isMuted?"muted":""}></video>
            
            <div class="des">
              <div id=${i} class="follow">
                <img src="${e.userPic}" alt="">
                <p>${e.username}</p>
                <button>${e.isFollow ? "unfollow" : "follow"}</button>
              </div>
    
              <div class="bio">
                <p>${e.userCaption}</p>
              </div>
            </div>
          </div>
    
          <div class="right">
            <div id=${i} class="like">
              ${e.isLiked 
                ? `<i id="add" class="ri-heart-fill"></i>` 
                : `<i class="ri-heart-line"></i>`
              }
              <p>${e.likeCount}</p>
            </div>
    
            <div class="comment">
              <i class="ri-chat-3-line"></i>
              <p>${e.commentCount}</p>
            </div>
    
            <div class="share">
              <i class="ri-share-forward-line"></i>
              <p>${e.shareCount}</p>
            </div>
            <div class="share">
<i class="ri-more-2-line"></i>             
            </div>
          </div>
          <div class="vol" id=${i}>
  ${!e.isMuted?`<i class="ri-volume-up-fill"></i>`:`<i class="ri-volume-mute-fill"></i>`}            
          </div>
        </div>
      `;
    });
    
    // add once after loop
    all.innerHTML = sum;
}
chalu()

all.addEventListener("click",(dets)=>{
 let index=   dets.target.closest(".like")
    if(index){

if(reels[index.id].isLiked){
    reels[index.id].likeCount--
    reels[index.id].isLiked=false
}else{
    reels[index.id].likeCount++
    reels[index.id].isLiked=true

}

chalu()
    };
    let fol=dets.target.closest(".follow")
    if(fol){;

        if(reels[fol.id].isFollow){
            reels[fol.id].isFollow=false
        }else{
            reels[fol.id].isFollow=true
        }

        chalu()
    }
let volume=dets.target.closest(".vol")
if(volume){
if(reels[volume.id].isMuted){
    reels[volume.id].isMuted=false
}else{
    reels[volume.id].isMuted=true
}

    chalu()
}
;
})



