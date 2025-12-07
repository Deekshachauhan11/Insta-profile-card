let num = document.querySelector("#num");
let post = document.querySelector("#post");
let follow = document.querySelector("#follow");

let grow = 13;
let isGrowing = false;
let posts = 51;
let following = 2

document.body.addEventListener("body", function(){
    if(!isGrowing){
        isGrowing = true
        setInterval(function(){
            grow++;
            num.textContent = grow;
        }, 100)
    }

    setInterval(function(){
            posts++;
            post.textContent = posts;
        }, 8000)
  

           setInterval(function(){
            following++;
            follow.textContent = following;
        }, 2000)
})


