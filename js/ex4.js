// JavaScript Document

$(document).ready(function(){
	
//menu
    $(".menu").click(function(){
         $("nav").slideToggle();
    });

//menu rwd 確保全螢幕時還有列表
    $(window).on('load resize',function(){
            var a_w = document.body.clientWidth;
            if(a_w >= 768) $("nav").show(); else $("nav").hide();
    });

//first but + content
        $(".list").eq(0).addClass("ch_bg");//第一個按鈕變色
        $(".content").hide().eq(0).show();//全部content隱藏，只有第一個content顯示

//click event
	$(".list").click(function(){
        $(this).addClass("ch_bg").siblings().removeClass("ch_bg");
		
		var _index = $(this).index();//var設定變數，＝是指定為...
        $(".content").stop(true, true).hide().eq(_index).fadeIn(600);
		//找到點擊的按鈕編號，對應正確的contant編號，用漸入方式顯示，動畫時間600毫秒
	});

//swiper
	 var swiper = new Swiper('.mySwiper', {
        speed: 2000,//切換圖片速度
		spaceBetween: 0,//圖片中間的距離
        centeredSlides: true,
        autoplay: {
          delay: 5000,//圖片停留時間
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
      });

});