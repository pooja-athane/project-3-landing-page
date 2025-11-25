const nextBtn = document.querySelector(".next-btn")
const video = document.querySelector(".hero-video")

const videoList = [ 
"hero-1.mp4",
"hero-2.mp4",
"hero-3.mp4",
"hero-4.mp4",
]

let index = 0 


nextBtn.addEventListener("click", function(){
    index++;
    video.src = videoList[index]
    if(index === 3) index = 0;
})