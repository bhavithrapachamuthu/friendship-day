const startScreen = document.getElementById("startScreen");
const mainContent=document.getElementById("mainContent");
const startBtn=document.getElementById("startBtn");
const music=document.getElementById("music");

const photo = document.getElementById("photo");
const video = document.getElementById("video");

const quote = document.getElementById("quote");


// Photos
let photos = [];

for(let i = 1; i <= 17; i++){
    photos.push(`photos/photo${i}.jpg`);
}


// Videos
let videos = [];

for(let i = 1; i <= 4; i++){
    videos.push(`videos/video${i}.mp4`);
}


// Quotes
let quotes = [
    "Our friendship is my favourite story ❤️",

"Thank you for all the beautiful memories ✨",

"🤝 A true friend is the greatest gift of life.",
"The time we have known each other might be less, but the memories we have created are countless. Every moment became a memory. 🥰",
"😊 Real friendship never fades.",
"Coimbatore days will always be one of the sweetest memories of my life. 😊",
"In just 15 days, we created countless memories. Those moments will stay in my heart forever. ♾️",
"Thank you for being my best souls. ❤️🫂",
"Happy Friendship Day! ❤️🫂",

"Forever together 🤝"
];


let mediaIndex = 0;


// Button click
startBtn.addEventListener("click", function () {

    startScreen.style.display="none";
    mainContent.style.display="block";
    music.play();
    startQuotes();
    startPhotos();
    createHearts();


});


// Photo slideshow
function startPhotos(){

    photo.style.display = "block";
    video.style.display = "none";

    let photoInterval = setInterval(function(){

        photo.style.opacity = "0";

        setTimeout(function(){

            mediaIndex++;

            if(mediaIndex < photos.length){

                photo.src = photos[mediaIndex];
                photo.style.opacity = "1";

            }else{

                clearInterval(photoInterval);
                startVideos();

            }

        },500); // fade out duration

    },3000);

}


// Video slideshow
let videoIndex = 0;

function startVideos(){

    photo.style.display = "none";
    video.style.display = "block";

    video.style.opacity = "0";

    setTimeout(function(){

        video.src = videos[videoIndex];
        video.play();

        video.onloadeddata = function(){
            video.style.opacity = "1";
        };

    },500);

    video.onended = function(){

        video.style.opacity = "0";

        setTimeout(function(){

            videoIndex++;

            if(videoIndex < videos.length){

                video.src = videos[videoIndex];

                video.onloadeddata = function(){
                    video.style.opacity = "1";
                    video.play();
                };

            }else{

                // Videos mudinja message kaattu
                video.style.display = "none";
                document.getElementById("message").style.display = "block";

            }

        },500);

    };

}



// Typing Quotes

let q = 0;
    function tyeQuote(text,callback){
        quote.innerHTML = "";

        let i = 0;


        let typing = setInterval(()=>{

            quote.innerHTML += text.charAt(i);

            i++;

            if(i >= text.length){

                clearInterval(typing);
                setTimeout(callback,2000)

            }

        },50);

    }
    function startQuotes(){
        function showNextquote(){
            tyeQuote(quotes[q],()=>{

        q++;

        if(q >= quotes.length)

            q = 0;
            showNextquote();

        });

    }

    showNextquote();
}



// Floating Hearts

function createHearts(){

    setInterval(function(){

        let heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = "❤️";


        heart.style.left = Math.random()*100 + "%";


        document.body.appendChild(heart);


        setTimeout(function(){

            heart.remove();

        },5000);


    },500);

}