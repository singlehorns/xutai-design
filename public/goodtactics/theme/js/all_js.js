jQuery(function($) {
  // 這裡就可以正常使用 $ 了
  console.log("jQuery OK");
});

jQuery(function($) {

  // banner
  var viewPortWidthHeight = function () {
    var wh = {};
    if(window.innerWidth) {
      wh.width = window.innerWidth;
      wh.height = window.innerHeight;
    }
    else if(document.documentElement.clientWidth) {
      wh.width = document.documentElement.clientWidth;
      wh.height = document.documentElement.clientHeight;
    }
    else if(document.body.clientWidth) {
      wh.width = document.body.clientWidth;
      wh.height = document.body.clientHeight;
    }
    return wh;
  }

  // img_box hover
  $('.imgbox_list').hover(function(){
    var AAA = $(this).index();
    $('.imgbox_list span').eq(AAA).addClass("show");
  },function(){
    var AAA = $(this).index();
    $('.imgbox_list span').eq(AAA).removeClass("show");
  });

  // 手機選單 toggle
  $('.phone_nav').click(function(){
    $('nav.phone_menu').slideToggle(500);
  });

  $('.li_parents:nth-child(1) a').click(function(e){
    e.preventDefault(); // 防止 # 錯誤跳轉
    $('.ul_child').stop(true,false).slideToggle(500);
  });

  // chose tab 效果
  $('.chose_box li .under_line').css({
    'width':'28px',
    'height':'3px',
    'background':'inherit',
    'margin-top':'4px'
  });

  $('.chose_box li:nth-child(1) .under_line').css('background', '#666');

  window.ALL = function(){
    $('.chose_box li .under_line').css('background','inherit');
    $('.imgbox_list').show(500);
    $('.chose_box li:nth-child(1) .under_line').css('background','#666');
  }

  window.BRAND = function(){
    $('.chose_box li .under_line').css('background','inherit');
    $('.imgbox_list').hide(300);
    $('.BRAND').show(500);
    $('.chose_box li:nth-child(2) .under_line').css('background','#666');
  }

  window.GRAPHIC = function(){
    $('.chose_box li .under_line').css('background','inherit');
    $('.imgbox_list').hide(300);
    $('.GRAPHIC').show(500);
    $('.chose_box li:nth-child(3) .under_line').css('background','#666');
  }

  window.WEB = function(){
    $('.chose_box li .under_line').css('background','inherit');
    $('.imgbox_list').hide(300);
    $('.WEB').show(500);
    $('.chose_box li:nth-child(4) .under_line').css('background','#666');
  }

  window.SPACE = function(){
    $('.chose_box li .under_line').css('background','inherit');
    $('.imgbox_list').hide(300);
    $('.SPACE').show(500);
    $('.chose_box li:nth-child(5) .under_line').css('background','#666');
  }

  // product_detial.html tab
  $('p:nth-child(1) .under_line').css('background-color','#666');
  $('.brand_box').hide();

  $('.chose_box p:nth-child(1)').click(function(){
    $('.under_line').css('background-color','#fff');
    $('.box').hide();
    $('.work_box').show();
    $('p:nth-child(1) .under_line').css('background-color','#666');
  });

  $('.chose_box p:nth-child(2)').click(function(){
    $('.under_line').css('background-color','#fff');
    $('.box').hide();
    $('.brand_box').show();
    $('p:nth-child(2) .under_line').css('background-color','#666');
  });

  // 關閉 lightbox
  $('.lightbox_ok').click(function(){
    $('.lightbox').hide();
  });

});
