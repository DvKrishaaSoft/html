$(document).ready(function(){
  $('.navbar-toggler').click(function(){
		$(this).toggleClass('open');
	});
	$('#home-banner').owlCarousel({
		items:1,
		margin:0,
		stagePadding:0,
		loop:true,		
		nav:true,  
		dots: false,	
		//navText: ["Prev","Next"],	
		navText: ["<img src='images/arrow-left.png'>","<img src='images/arrow-right.png'>"],
		animateIn: 'fadeIn',
		animateOut: 'fadeOut',		
		URLhashListener:true,
		autoplayHoverPause:true,
		startPosition: 'URLHash'		
	});
	$('#home-pattern').owlCarousel({
		items:1,
		margin:0,
		stagePadding:0,
		loop:true,		
		nav:false,  
		dots: false,		
		//navText: ["Prev","Next"],	
		//navText: ["<img src='images/left-white-arrow.svg'>","<img src='images/right-white-arrow.svg'>"],
		//animateIn: 'fadeInLeft',
		//animateOut: 'fadeInRight',		
		URLhashListener:true,
		autoplayHoverPause:true,
		startPosition: 'URLHash'		
	});
	$('.pattern-selector-single').click(function(){
		$('.pattern-selector-single').removeClass('active');
		$(this).addClass('active');		
	});
	$('#home-events').owlCarousel({
		items:1,
		margin:0,
		stagePadding:0,
		loop:true,		
		nav:false,  
		dots: false,		
		navText: ["Prev","Next"],	
		//navText: ["<img src='images/left-white-arrow.svg'>","<img src='images/right-white-arrow.svg'>"],
		//animateIn: 'fadeInLeft',
		//animateOut: 'fadeInRight',		
		//URLhashListener:true,
		//autoplayHoverPause:true,
		//startPosition: 'URLHash'	
		responsive:{
			0:{
				items:1,
				margin:15,
				stagePadding: 0						
			},				
			768:{
				items:2,
				margin:15,
				stagePadding: 0						
			}
		}	
	});
	/*Events carousel home*/
	$('.event-single a').on( "click", function(e) {
    e.preventDefault();
    var id = $(this).attr('data-related'); 
    $(".events-intro div").each(function(){
        $(this).hide();
        if($(this).attr('id') == id) {
            $(this).show();
        }
    });
	});
	/*Events carousel home*/
	$('#home-testimonials').owlCarousel({	
		loop:true,		
		nav:false,  
		dots: true,		
		//navText: ["Prev","Next"],	
		//navText: ["<img src='images/left-white-arrow.svg'>","<img src='images/right-white-arrow.svg'>"],
		//animateIn: 'fadeInLeft',
		//animateOut: 'fadeInRight',		
		//URLhashListener:true,
		//autoplayHoverPause:true,
		//startPosition: 'URLHash'	
		responsive:{
			0:{
				items:1,
				margin:15,
				stagePadding: 0						
			},				
			768:{
				items:2,
				margin:15,
				stagePadding: 0						
			}
		}	
	});
	$('#product-gallery').owlCarousel({	
		items:1,
		margin:15,
		stagePadding: 0,
		loop:true,		
		nav:false,  
		dots: false,
		URLhashListener:true,
		autoplayHoverPause:true,
		startPosition: 'URLHash'			
		//navText: ["Prev","Next"],	
		//navText: ["<img src='images/related-arrow-left.jpg'>","<img src='images/related-arrow-right.jpg'>"],
		//animateIn: 'fadeInLeft',
		//animateOut: 'fadeInRight',		
		//URLhashListener:true,
		//autoplayHoverPause:true,
		//startPosition: 'URLHash'	
		/* responsive:{
			0:{
				items:1,
				margin:15,
				stagePadding: 0						
			},				
			768:{
				items:3,
				margin:15,
				stagePadding: 0						
			}
		} */	
	});
	$('#related-carousel').owlCarousel({	
		loop:true,		
		nav:true,  
		dots: false,		
		//navText: ["Prev","Next"],	
		navText: ["<img src='images/related-arrow-left.jpg'>","<img src='images/related-arrow-right.jpg'>"],
		//animateIn: 'fadeInLeft',
		//animateOut: 'fadeInRight',		
		//URLhashListener:true,
		//autoplayHoverPause:true,
		//startPosition: 'URLHash'	
		responsive:{
			0:{
				items:1,
				margin:15,
				stagePadding: 0						
			},				
			768:{
				items:3,
				margin:15,
				stagePadding: 0						
			}
		}	
	});
	$('.product-gallery-thumbnails').owlCarousel({	
		loop:true,		
		nav:true,  
		dots: false,		
		//navText: ["Prev","Next"],	
		navText: ["<img src='images/related-arrow-left.jpg'>","<img src='images/related-arrow-right.jpg'>"],
		//animateIn: 'fadeInLeft',
		//animateOut: 'fadeInRight',		
		//URLhashListener:true,
		//autoplayHoverPause:true,
		//startPosition: 'URLHash'	
		responsive:{
			0:{
				items:3,
				margin:15,
				stagePadding: 0						
			},				
			768:{
				items:5,
				margin:15,
				stagePadding: 0						
			}
		}	
	});
});