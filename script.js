const leftNav = document.querySelector(".left-nav");
const hamburgerIcon = document.querySelector(".hamburger")
function hideNav() {
    leftNav.style.display = `none`
    hamburgerIcon.innerHTML = `   <svg width="30px"  viewBox="-0.5 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2 12.32H22" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M2 18.32H22" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M2 6.32001H22" stroke="#000000" stroke-width="1.5" stroke-linecap="round"
                            stroke-linejoin="round" />
                    </svg>`
}
function showNav() {
    leftNav.style.display = `flex`
    hamburgerIcon.innerHTML = `       <svg width="20px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <pathd="M20.7457 3.32851C20.3552 2.93798 19.722 2.93798 19.3315 3.32851L12.0371 10.6229L4.74275 3.32851C4.35223 2.93798 3.71906 2.93798 3.32854 3.32851C2.93801 3.71903 2.93801 4.3522 3.32854 4.74272L10.6229 12.0371L3.32856 19.3314C2.93803 19.722 2.93803 20.3551 3.32856 20.7457C3.71908 21.1362 4.35225 21.1362 4.74277 20.7457L12.0371 13.4513L19.3315 20.7457C19.722 21.1362 20.3552 21.1362 20.7457 20.7457C21.1362 20.3551 21.1362 19.722 20.7457 19.3315L13.4513 12.0371L20.7457 4.74272C21.1362 4.3522 21.1362 3.71903 20.7457 3.32851Z" fill="#0F0F0F" />
                                </svg>`
}

// search box appear
function showSeachBox(){

}

// Slider Text
// UNcomment below
// const leftSlide = document.querySelector(".g-left");
// const centerSlide = document.querySelector(".g-center");
// const rightSlide = document.querySelector(".g-right");

// const slider = document.querySelector(".g-slider").querySelectorAll(".expi-discription").length;

// For bg Image
let contImg = document.querySelector(".home-cont");
let slideNum = 1;
    //show left
    function showleft() {
        leftSlide.style.display =`block`;
        centerSlide.style.display =`none`;
        rightSlide.style.display =`none`;
        
        contImg.style  = `background-image: url("https://tunatheme.com/tf/html/spero-preview/spero/img/slider/71.jpg");`
    }
    //show center
    function showCenter() {
        centerSlide.style.display =`block`;
        rightSlide.style.display =`none`;
        leftSlide.style.display =`none`;

        contImg.style  = `background-image: url("https://tunatheme.com/tf/html/spero-preview/spero/img/slider/71.jpg");`
    }
    //show right
    function showRight() {
        rightSlide.style.display =`block`;
        centerSlide.style.display =`none`;
        leftSlide.style.display =`none`;

        contImg.style  = `background-image: url("https://tunatheme.com/tf/html/spero-preview/spero/img/slider/74.jpg");`
    }
function nextText() {
    if(slideNum == 1){
        showRight();
        slideNum++;
    }
    else if(slideNum == 2){
        showCenter();
        slideNum++;
    }
    else{
        showleft();
        slideNum = 1;
    }
}
function prevText() {
    if(slideNum == 1){
        showRight();
        slideNum = 3;
    }
    else if(slideNum == 2){
        showleft();
        slideNum--;
    }
    else{
        showCenter();
        slideNum--;
    }
}

// feedback Slider
const feedSlider = document.querySelector(".feedback-slider");
const totalSlides = document.querySelectorAll(".feedback-slide").length;
console.log(feedSlider);
console.log(totalSlides);
let feedbackCnt = 1;

// for getting width of slide or card
const slideWidthpx= window.getComputedStyle(document.querySelector(".feedback-slide")).width;
console.log(slideWidthpx);  //gives width with 'px'
    //for removing 'px' or converting to int
const slideWidth = parseInt(slideWidthpx)
console.log(slideWidth)

function nextFeed(){
    if(feedbackCnt >= totalSlides){

        feedSlider.style= `transform: translateX(${0}px);`
        feedbackCnt = 1;
    }
    else{

        feedSlider.style= `transform: translateX(-${feedbackCnt*415 }px);`
        feedbackCnt++;
    }
}
function prevFeed(){
    if(feedbackCnt == 1){
        feedSlider.style= `transform: translateX(${0}px);`

    }
    else{

        feedbackCnt--;
        feedSlider.style= `transform: translateX(-${(feedbackCnt-1)*415}px);`
    }

}
