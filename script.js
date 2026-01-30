

var swiper = new Swiper(".mySwiper", {
      slidesPerView: 3,
      spaceBetween: 25,
      freeMode: true,
      
    });



   var elemC = document.querySelector(".elem-container")
var fixed = document.querySelector(".fixed-image")
elemC.addEventListener("mouseenter",function(){
  fixed.style.display = "block"
})


elemC.addEventListener("mouseleave",function(){
  fixed.style.display = "none"
})



var elems= document.querySelectorAll(".elem")
elems.forEach(function(e){
  e.addEventListener("mouseenter",function(){
    var image = e.getAttribute("data-image")
    fixed.style.backgroundImage = `url(${image})`
  })
})


  



    


  //animations start//

    document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrollTrigger,SplitText)


 
    
  var tl7 = gsap.timeline()
  tl7.from(".loader1 h2",{
    opacity:0,
    x:150,
    duration:2,
    stagger:0.3,
  })
  .to(".loader1 h2",{
    opacity:0,
    x:-50,
    duration:1,
    stagger:0.3,
  })

  .to(".loader1",{
   opacity:0,
     top:"-100%",
  })
  

  var tl = gsap.timeline({
    scrollTrigger:{
      trigger:".right",
     // markers:true,
      start:"-5% 19%",
      end:"100% 19%",
      scrub:4, 
       
    }
  })
    
  tl.to(".right h1",{
   opacity:0,
   y:"100%",
   duration:10,
   stagger:0.7,
  },"name")

  .to(".left",{
   opacity:0,
   y:"100%",
   duration:10,
   stagger:0.8,
   
  },"name")



  var tl2 = gsap.timeline({
    scrollTrigger:{
      trigger:".right",
     // markers:true,
      start:"160% 20%",
      end:"330% 30%",
      scrub:4, 
       
    }
  })

  tl2.to("video",{
    y:"100%",     
  })


  var tl3 = gsap.timeline({
    scrollTrigger:{
      trigger:".page2",
      //markers:true,
      start:"25% 20%",
     end:"55% 20%",
      scrub:4,            
    }
  })

   tl3.from(".right2 img",{
    opacity:0,
    y:200,
    duration:2,
   })

  tl3.from(".splite",{
    opacity:0,
    y:200,
    duration:1,
  })
  


var tl4 = gsap.timeline({
    scrollTrigger:{
      trigger:".page2",
     // markers:true,
      start:"50% 20%",
     end:"65% 20%",
      scrub:4,            
    }
  })

  tl4.to(".photo",{
    opacity:1,
    duration:4,
  },"anime")
  .to(".left2 h1",{
    opacity:0,

  },"anime")




  let splite = SplitText.create(".start",{
    type:"lines, words, chars",
    mask:"words",
  })

  gsap.from(splite.words,{
   duration:2,
    y:200,
    opacity:0,
    stagger:0.7,
    ease:"poer2.out",
    repeat: -1,
    yoyo:true,
  })
 
 let tl5 = gsap.timeline({
    scrollTrigger:{
      trigger:".page5",
    // markers:true,
      start:"0% 30%",
     end:"10% 30%",
      scrub:4,            
    }
  })

  tl5.from(".para",{
    opacity:0,
    duration:2,
    y:-200,
  },"anime2")

  .from(".meet",{
    y:-200,
    opacity:0,
    duration:2,
  },"anime2")
  
  .from(".footer",{
    opacity:0,
    duration:2,
    y:-200,
  },"anime2")




 });


