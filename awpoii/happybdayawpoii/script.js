/* ==========================================
   HAPPY BIRTHDAY WEBSITE
   SCRIPT.JS PART 1
========================================== */





// ================================
// GET ELEMENTS
// ================================


const welcome =
document.getElementById("welcome");


const slideshow =
document.getElementById("slideshow");


const transition =
document.getElementById("transition");


const funny =
document.getElementById("funny");


const letter =
document.getElementById("letter");


const jarSection =
document.getElementById("jarSection");


const ending =
document.getElementById("ending");





// Elements

const gift =
document.getElementById("gift");


const music =
document.getElementById("music");


const photo =
document.getElementById("photo");


const storyBars =
document.querySelector(".story-bars");







// ================================
// PHOTO LIST
// ================================


const photos = [];


for(let i = 1; i <= 20; i++){


    photos.push(
        `images/photo${i}.jpeg`
    );


}






let currentPhoto = 0;

let storyTimer;






// ================================
// CREATE STORY BARS
// ================================


if(storyBars){


    photos.forEach(()=>{


        const bar =
        document.createElement("div");


        bar.className =
        "story-bar";


        storyBars.appendChild(bar);



    });


}



const bars =
document.querySelectorAll(".story-bar");







// ================================
// OPEN GIFT
// ================================


if(gift){



gift.addEventListener(
"click",
()=>{


    startExperience();


});


}








function startExperience(){



    // Start music

    if(music){


        music.play()
        .catch(()=>{

            console.log(
            "Music waiting for permission"
            );

        });


    }






    // Hide welcome


    welcome.classList.add(
        "hidden"
    );






    // Show story


    slideshow.classList.remove(
        "hidden"
    );





    currentPhoto = 0;



    startStory();



}










// ================================
// START INSTAGRAM STORY
// ================================


function startStory(){



    updateStory();




    storyTimer =
    setTimeout(

        nextPhoto,

        3500

    );



}









// ================================
// CHANGE PHOTO
// ================================


function nextPhoto(){



    currentPhoto++;





    if(currentPhoto >= photos.length){


        finishStory();


        return;


    }






    updateStory();





    storyTimer =
    setTimeout(

        nextPhoto,

        3500

    );



}








// ================================
// UPDATE STORY
// ================================


function updateStory(){



    if(!photo){

        return;

    }






    photo.style.opacity =
    "0";



    photo.style.transform =
    "scale(1.2)";







    setTimeout(()=>{



        photo.src =
        photos[currentPhoto];




        photo.style.opacity =
        "1";



        photo.style.transform =
        "scale(1)";



    },500);







    // update bars


    bars.forEach(
    (bar,index)=>{


        if(index <= currentPhoto){


            bar.classList.add(
                "active"
            );


        }

        else{


            bar.classList.remove(
                "active"
            );


        }



    });



}









// ================================
// END STORY
// ================================


function finishStory(){



    clearTimeout(
        storyTimer
    );



    slideshow.classList.add(
        "hidden"
    );



    transition.classList.remove(
        "hidden"
    );



}









// ================================
// PHOTO TRANSITION STYLE
// ================================


if(photo){



photo.style.transition =
"all .5s ease";



}







console.log(
"Script Part 1 Loaded ❤️"
);

/* ==========================================
   HAPPY BIRTHDAY WEBSITE
   SCRIPT.JS PART 2
========================================== */





// ================================
// TRANSITION TO SCRAPBOOK
// ================================


const showFunnyBtn =
document.getElementById("showFunny");



const nextLetterBtn =
document.getElementById("nextLetter");





const funnyCards =
document.querySelectorAll(
".funnyCard"
);








if(showFunnyBtn){



showFunnyBtn.addEventListener(
"click",
()=>{



    transition.classList.add(
        "hidden"
    );



    funny.classList.remove(
        "hidden"
    );



    animateCards();



});


}









// ================================
// SCRAPBOOK ANIMATION
// ================================


function animateCards(){



    funnyCards.forEach(
    (card,index)=>{



        card.style.opacity =
        "0";



        card.style.transform =
        "scale(.4) rotate(20deg)";





        setTimeout(()=>{



            card.style.opacity =
            "1";



            card.style.transform =
            "scale(1) rotate(0deg)";



        },

        index * 400);



    });



}









// ================================
// OPEN LETTER
// ================================


if(nextLetterBtn){



nextLetterBtn.addEventListener(
"click",
()=>{


    funny.classList.add(
        "hidden"
    );



    letter.classList.remove(
        "hidden"
    );



});


}









// ================================
// MEMORY JAR
// ================================


const openJarBtn =
document.getElementById(
"openJar"
);



const finishJarBtn =
document.getElementById(
"finishJar"
);




if(openJarBtn){



openJarBtn.addEventListener(
"click",
()=>{


    letter.classList.add(
        "hidden"
    );



    jarSection.classList.remove(
        "hidden"
    );



});


}









// ================================
// MEMORY DATA
// ================================


const memories = [



"Johanna. & Sreejita.. ... not gonna write anything ",



"Mysore Masala Dosa aloo bahar + ek plain mysore masala dosa + Dahi Bhalla aur masala de dena, Ramashray Charni Road..",



"Jumbo Ganna ka juice.. burger king khaogi.. sorryyy par koi baat nhi.. yaad rhega hamesha.. bachi chahe aunty.. regret ",



"Makkhan waala aur 4 ya 5 tandoori roti.. chal 1 prantha bhi karde",



"Helen ji..  leela ji.. ma'am bahar construction ka dhua hai.. hum bhi pareshaan ho gaye haii",



"Godi mein aaogi billus mere paas.."



];









// ================================
// SCROLL POPUP
// ================================


const scrolls =
document.querySelectorAll(
".scroll"
);



const memoryPopup =
document.getElementById(
"memoryPopup"
);



const memoryTitle =
document.getElementById(
"memoryTitle"
);



const memoryText =
document.getElementById(
"memoryText"
);



const closeMemory =
document.getElementById(
"closeMemory"
);









scrolls.forEach(
(scroll,index)=>{



scroll.addEventListener(
"click",
()=>{



    // scroll animation


    scroll.style.transform =
    "scale(1.5) rotate(360deg)";





    setTimeout(()=>{


        scroll.style.transform =
        "scale(1)";



    },700);







    // show popup


    if(memoryPopup){


        memoryPopup.classList.remove(
            "hidden"
        );


    }





    if(memoryTitle){


        memoryTitle.innerHTML =
        "Memory " + (index+1) + " ❤️";


    }





    if(memoryText){


        memoryText.innerHTML =
        memories[index];


    }




});



});









// ================================
// CLOSE MEMORY
// ================================


if(closeMemory){



closeMemory.addEventListener(
"click",
()=>{



    memoryPopup.classList.add(
        "hidden"
    );



});


}









if(memoryPopup){



memoryPopup.addEventListener(
"click",
(event)=>{



    if(event.target === memoryPopup){



        memoryPopup.classList.add(
            "hidden"
        );



    }



});


}







console.log(
"Script Part 2 Loaded ❤️"
);

/* ==========================================
   HAPPY BIRTHDAY WEBSITE
   SCRIPT.JS PART 3
========================================== */





// ================================
// FINISH JOURNEY
// ================================


if(finishJarBtn){



finishJarBtn.addEventListener(
"click",
()=>{



    jarSection.classList.add(
        "hidden"
    );



    ending.classList.remove(
        "hidden"
    );



    createHeartExplosion();



});


}









// ================================
// HEART EXPLOSION
// ================================


function createHeartExplosion(){



    for(let i = 0; i < 40; i++){



        const heart =
        document.createElement("div");



        heart.innerHTML =
        "❤️";



        heart.style.position =
        "fixed";



        heart.style.left =
        "50%";



        heart.style.top =
        "50%";



        heart.style.fontSize =
        (15 + Math.random()*25)+"px";



        heart.style.zIndex =
        "999";



        heart.style.pointerEvents =
        "none";



        heart.style.transition =
        "3s ease";



        document.body.appendChild(
            heart
        );






        setTimeout(()=>{



            heart.style.transform =

            `
            translate(
            ${Math.random()*600-300}px,
            ${Math.random()*600-300}px
            )
            rotate(${Math.random()*360}deg)
            `;



            heart.style.opacity =
            "0";



        },100);






        setTimeout(()=>{


            heart.remove();



        },3000);



    }



}









// ================================
// FLOATING HEARTS
// ================================


function floatingHeart(){



    const heart =
    document.createElement("div");



    heart.className =
    "floating-heart";



    heart.innerHTML =
    "💜";



    heart.style.left =
    Math.random()*100+"vw";



    heart.style.top =
    "105vh";



    heart.style.fontSize =
    (20 + Math.random()*20)+"px";



    document.body.appendChild(
        heart
    );





    setTimeout(()=>{


        heart.remove();



    },6000);



}




setInterval(
    floatingHeart,
    2000
);









// ================================
// RESTART BUTTON
// ================================


if(restartBtn){



restartBtn.addEventListener(
"click",
()=>{


    restartWebsite();



});


}









function restartWebsite(){





    clearTimeout(
        storyTimer
    );






    // Hide all sections


    slideshow.classList.add(
        "hidden"
    );


    transition.classList.add(
        "hidden"
    );


    funny.classList.add(
        "hidden"
    );


    letter.classList.add(
        "hidden"
    );


    jarSection.classList.add(
        "hidden"
    );


    ending.classList.add(
        "hidden"
    );







    // Reset welcome


    welcome.classList.remove(
        "hidden"
    );






    // Reset photos


    currentPhoto = 0;



    if(photo){



        photo.src =
        photos[0];



    }







    // Reset story bars


    bars.forEach(
    bar=>{


        bar.classList.remove(
            "active"
        );


    });







    // Scroll top


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });





}









// ================================
// GIFT HOVER
// ================================


if(gift){



gift.addEventListener(
"mouseenter",
()=>{


    gift.style.transform =
    "scale(1.15) rotate(-10deg)";


});






gift.addEventListener(
"mouseleave",
()=>{


    gift.style.transform =
    "scale(1) rotate(0deg)";


});



}









// ================================
// INITIAL STATE
// ================================


window.addEventListener(
"load",
()=>{



    slideshow.classList.add(
        "hidden"
    );



    transition.classList.add(
        "hidden"
    );



    funny.classList.add(
        "hidden"
    );



    letter.classList.add(
        "hidden"
    );



    jarSection.classList.add(
        "hidden"
    );



    ending.classList.add(
        "hidden"
    );



    welcome.classList.remove(
        "hidden"
    );



});







console.log(
"Website Fully Loaded ❤️"
);