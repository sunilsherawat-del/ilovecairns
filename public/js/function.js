
 //menu hover
$(function(){
  var $wrap = $('.menu-wrap');
  var $menu = $wrap.find('.menu');
  var $bg   = $wrap.find('.menu-bg');

  function moveBg($el){
    if(!$el || $el.length === 0) {
      $bg.css({ width: 0 });
      return;
    }
    // compute left relative to the wrapper (stable even if margins/padding exist)
    var left  = $el.offset().left - $wrap.offset().left;
    var width = $el.outerWidth();
    $bg.css({ left: left + 'px', width: width + 'px' });
  }

  // ensure there's an active item (fallback to first)
  if($menu.find('li.active a').length === 0){
    $menu.find('li').first().addClass('active');
  }

  // initial position on load
  moveBg($menu.find('li.active a'));

  // hover -> move to hovered link
  $menu.on('mouseenter', 'li a', function(){
    moveBg($(this));
  });

  // when leaving the menu, return to active
  $menu.on('mouseleave', function(){
    moveBg($menu.find('li.active a'));
  });

  $menu.on('click', 'li a', function(e){
  const href = $(this).attr('href');
  if(href === '#' || href === 'javascript:void(0)'){  
    e.preventDefault(); // block only fake links
  }

  $menu.find('li').removeClass('active');
  $(this).parent().addClass('active');
  moveBg($(this));
});


  // reposition on resize (important for responsive layouts)
  $(window).on('resize', function(){
    moveBg($menu.find('li.active a'));
  });
});


//Home Category slider
$('.category-slider').slick({
  infinite:true,
  autoplay:true,
  slidesToShow:9,
  slidesToScroll:1,
  arrows:false,
  dots:false,

  responsive: [
    {
      breakpoint:1400,
      settings: {
        slidesToShow:8,
      }
    },
    {
      breakpoint:1199,
      settings: {
        slidesToShow:7,
      }
    },
    {
      breakpoint:992,
      settings: {
        slidesToShow:5,
      }
    },
    {
      breakpoint:767,
      settings: {
        slidesToShow:3,
      }
    },
    {
      breakpoint:481,
      settings: {
        slidesToShow:2,
      }
    }
  ]
});

//Blog Article slider


//Home Filter Tab
$(document).ready(function() {
  var $btns = $('.btn').click(function() {
    if (this.id == 'All') {
      $('#tab-contant > div').fadeIn(450);
    } else {
      var $el = $('.' + this.id).fadeIn(450);
      $('#tab-contant > div').not($el).hide();
    }
    $btns.removeClass('active');
    $(this).addClass('active');
  })
});

//Home Event slider
$('.event-slider').slick({
  infinite:true,
  autoplay:true,
  slidesToShow:1,
  slidesToScroll:1,
  arrows:false,
  dots:true,
});

//Home Handymans slider
$('.handymans-slider').slick({
  infinite:true,
  autoplay:true,
  slidesToShow:7,
  slidesToScroll:1,
  arrows:false,
  dots:false,

  responsive: [
    {
      breakpoint:1400,
      settings: {
        slidesToShow:6,
      }
    },
    {
      breakpoint:1199,
      settings: {
        slidesToShow:5,
      }
    },
    {
      breakpoint:992,
      settings: {
        slidesToShow:4,
      }
    },
    {
      breakpoint:767,
      settings: {
        slidesToShow:3,
      }
    }
    ,
    {
      breakpoint:481,
      settings: {
        slidesToShow:2,
      }
    }
  ]
});


//Home Accommodation slider
$('.accommodation-slider').slick({
  infinite:true,
  autoplay:true,
  slidesToShow:4,
  slidesToScroll:1,
  arrows:false,
  dots:false,

  responsive: [
    {
      breakpoint:1199,
      settings: {
        slidesToShow:3,
      }
    },
    {
      breakpoint:992,
      settings: {
        slidesToShow:3,
      }
    },
    {
      breakpoint:767,
      settings: {
        slidesToShow:2,
      }
    },
    {
      breakpoint:420,
      settings: {
        slidesToShow:1,
      }
    }
  ]
});


//Listing Category slider
$('.listing-category-slider').slick({
  infinite:true,
  autoplay:true,
  slidesToShow:7,
  slidesToScroll:1,
  arrows:false,
  dots:false,

  responsive:[
    {
      breakpoint:1200,
      settings: {
        slidesToShow:5,
      }
    },
    {
      breakpoint:992,
      settings: {
        slidesToShow:5,
      }
    },
    {
      breakpoint:768,
      settings: {
        slidesToShow:3,
      }
    },
    {
      breakpoint:481,
      settings: {
        slidesToShow:2,
      }
    }
  ]
});

// Fancybox Config
  $('[data-fancybox="gallery"]').fancybox({
  buttons: [
      "slideShow",
      "thumbs",
      "zoom",
      "fullScreen",
      "share",
      "close"
  ],
  loop: false,
  protect: true
  });

