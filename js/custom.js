
$('.our-section .owl-carousel').owlCarousel({
    loop:true,
    margin:20,
    nav:true,
    items:3,
   autoplay:true,
    autoplayspeed:1000,
    responsive:{
        0:{
            items:1
        },
        767:{
            items:3,
            margin:20
        },

        
        1024:{
            items:3,
            margin:20
        }

    }
});

$('.letest-section .owl-carousel').owlCarousel({
    loop:true,
    margin:38,
    nav:true,
    items:3,
     
    autoplay:true,
    autoplayspeed:1000,
    responsive:{
        0:{
            items:1
        },
        767:{
            items:3,
            margin:20
        },

        
        1024:{
            items:3,
            margin:38
        }

    }
});
$('.customer-section .owl-carousel').owlCarousel({
    loop:true,
    margin:38,
    nav:true,
    items:3,
     
    autoplay:true,
    autoplayspeed:1000,
    responsive:{
        0:{
            items:1
        },
        767:{
            items:3,
            margin:20
        },

        
        1024:{
            items:3,
            margin:38
        }

    }
});


document.addEventListener('DOMContentLoaded', () => {

                  new Mmenu("#menu", {    theme     : "white",
    navbars   : {
      content : [ "prev", "title" ]
    },
  
    setSelected : {
      hover: true
    }}, {});
        
              });









