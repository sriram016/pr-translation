$(document).ready(function(){
    $(".owl-carousel").owlCarousel({
        center: true,
        nav:false,
        slideBy:1,
        autoplay: true,
        items: 3,
        margin:10,
        // animateIn:'fadeIn',
        // animateOut:'fadeOut',
        loop:true,
        responsive:{
            0:{
                items:1,
                nav: true,
                dots:false
            },
            600:{
                items:2,
                nav:true,
                dots:false
            },
            900:{
                items:1,
                nav: true,
                navText:['<i class="fa-solid fa-arrow-left"></i>','<i class="fa-solid fa-arrow-right"></i>'],
                dots:false
            }
            
        }
    })
});

$(".testi1").owlCarousel({
    center: true,
    nav:false,
    slideBy:1,
    autoplay: true,
    items: 3,
    margin:20,
    // animateIn:'fadeIn',
    // animateOut:'fadeOut',
    loop:true,
    responsive:{
        0:{
            items:1,
            nav: false,
            dots:false
        },
        600:{
            items:2,
            nav:false,
            dots:false
        },
        900:{
            items:3,
            nav: false,
            dots:false
        }
        
    }
})
$(".testi2").owlCarousel({
    center: true,
    nav:false,
    slideBy:1,
    autoplay: true,
    items: 3,
    margin:20,
    // animateIn:'fadeIn',
    // animateOut:'fadeOut',
    loop:true,
    responsive:{
        0:{
            items:1,
            nav: false,
            dots:false
        },
        600:{
            items:2,
            nav:false,
            dots:false
        },
        900:{
            items:4,
            nav: true,
            dots:false
        }
        
    }
})


if ($.fn.owlCarousel) {
$(".localization").owlCarousel({
    center: true,
    nav:true,
    slideBy:1,
    autoplay: true,
    items: 3,
    margin:10,
    dots:true,
    // animateIn:'fadeIn',
    // animateOut:'fadeOut',
    loop:true,
    responsive:{
        0:{
            items:1,
            nav: false,
            dots:true,
        },
        600:{
            items:2,
            nav:false,
            dots:true,
        },
        900:{
            items:3,
            nav:false,
            margin: 20,
        },
        1500:{
            items:3,
            nav:false,
            margin: 20,
        }
        
    }
})

var dot = $('.localization .owl-dot');
dot.each(function () {
    var index = $(this).index() + 1;
    if (index < 10) {
        $(this).html('').append(index);
    } else {
        $(this).html(index);
    }
});
}


$(".localization1").owlCarousel({
    center: true,
    nav:false,
    slideBy:1,
    autoplay: true,
    items: 3,
    margin:10,
    dots:false,
    // animateIn:'fadeIn',
    // animateOut:'fadeOut',
    loop:true,
    responsive:{
        0:{
            items:1,
            nav: false,
            dots:true,
        },
        600:{
            items:2,
            nav:false,
            dots:false,
        },
        900:{
            items:3,
            nav:false,
            margin: 20,
        },
        1500:{
            items:3,
            nav:false,
            margin: 20,
        }
        
    }
})


      window.addEventListener("load",function(){
          setTimeout(
              function open(event){
                  document.querySelector('#flash').style.display = "block";
              },3000
              
          )
      })

      document.querySelector('#close').addEventListener("click",function(){
          document.querySelector('#flash').style.display = "none";
      })

      // counter time section

      // const days=document.querySelector("#days");

    const hour=document.querySelector("#hour");
    const minutes=document.querySelector("#minutes");
    const second=document.querySelector("#second"); 

    function updateTime(){
        const currentDate=new Date("Feb 14, 2025 12:00:00").getTime();
        var now = new Date().getTime();
        var diff =currentDate - now;
        // const newYear=new Date(`September 5 ${currentYear+1} 00:00:00`);
      
        // const currentDate=new Date();
        // const diff=newYear-currentDate;
       
        // const d=Math.floor(diff/1000/60/60/24);
        const h=Math.floor((diff/1000/60/60)%24);
        const m=Math.floor((diff/1000/60)%60);
        const s=Math.floor((diff/1000)%60)
        // days.innerHTML=d<10?"0"+d:d;
        hour.innerHTML=h<10?"0"+h:h;
        minutes.innerHTML=m<10?"0"+m:m;
        second.innerHTML=s<10?"0"+s:s;
       if(diff < 0){
        clearInterval();
        // days.innerHTML= "00";
        hour.innerHTML= "00";
        minutes.innerHTML= "00";
        second.innerHTML= "00";
       }

    }
    setInterval(updateTime,1000)




     $("form").on("change",".file-upload-field",function(){
        $(this).parent(".file-upload-wrapper").attr("data-text",$(this).val().replace(/.*(\/|\\)/,''))
    })

// textarea not allow the link
    const textarea = document.getElementById('myTextarea');
    const removeButton = document.getElementById('login');
    
    if (textarea && removeButton) {
      function removeHyperlinks() {
        textarea.value = textarea.value.replace(/https?:\/\/[^\s]+/g, '');
      }
    
      removeButton.addEventListener('click', removeHyperlinks);
    } else {
      console.error('Textarea or button not found!');
    }


    // Captcha Creater

    function generateCaptcha() {
        let num1 = Math.floor(1 + Math.random() * 100); // Random number (1-100)
        let num2 = Math.floor(1 + Math.random() * 100); // Random number (1-100)
        let sum = num1 + num2; // Calculate sum
        document.getElementById('captchaBox').innerText = num1 + " + " + num2 + " = ?";
        document.getElementById('captchaAnswer').value = sum; // Store correct answer in hidden input
        return sum;
    }

    let correctCaptcha = generateCaptcha(); // Generate CAPTCHA on page load

    document.getElementById('captchaForm').addEventListener('submit', function(event) {
        let userCaptcha = document.getElementById('captchaInput').value;
        let errorMessage = document.getElementById('errorMessage');

        if (userCaptcha != correctCaptcha) {
            event.preventDefault(); // Stop form submission if CAPTCHA is incorrect
            errorMessage.innerText = "Incorrect answer. Please try again.";
        } else {
            errorMessage.innerText = ""; // Clear error message
        }
    });

