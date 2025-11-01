// selectors 
const menu = document.querySelector('nav ul');
const menuBtn = document.querySelector('.menu-open');
const closeBtn = document.querySelector('.menu-close')
const imgEL = document.querySelector("img");
const positionEL = document.getElementById("position");
const descriptionEL = document.getElementById("description");
const btns = document.querySelectorAll(".btn");


let currentReview =0;

// reviews information  been fetch from a json file
let xhr = new XMLHttpRequest;
xhr.open("GET","./assets/js/reviews.json",true)
xhr.onload = function(){
    if(this.status == 200){
        
        let reviews = JSON.parse(this.response);
        
        // addevent

        // toggle event
        menuBtn.addEventListener('click', ()=>{
            menu.classList.add('open');
        })
        closeBtn.addEventListener('click', ()=>{
            menu.classList.remove('open');
        })

        // load inital card review when browse finish loading
        window.addEventListener("DOMContentLoaded", function(){
            showReview(currentReview);
        })

        // show person review card
        function showReview(){
            let review = reviews[currentReview];
            imgEL.src = review.image;
            descriptionEL.textContent = review.description;
            positionEL.textContent = review.position;
            
        }

        // show next person

        btns.forEach(function(btn){
            btn.addEventListener("click",function(event){
                let styles = event.currentTarget.classList;
                if(styles.contains("nextBtn")){
                    currentReview ++;
                    if(currentReview > reviews.length-1){
                        currentReview = 0;
                    }
                    
                }
                else if(styles.contains("preBtn") ){
                    currentReview --;
                    if(currentReview <  0){
                        currentReview = reviews.length-1;
                    }

                }
                else{
                    currentReview = Math.floor(Math.random() * reviews.length)
                    showReview()
                }
                showReview()
            })
        })

                
    }
}

xhr.send()





