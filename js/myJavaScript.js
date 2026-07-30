//portfolio
$(function () {
  $("#all").click(function () {
    $(".app").show(500);
    $(".card").show(500);
    $(".web").show(500);
  });
  $("#app").click(function () {
    $(".app").show(500);
    $(".card").hide(500);
    $(".web").hide(500);
  });
  $("#card").click(function () {
    $(".card").show(500);
    $(".app").hide(500);
    $(".web").hide(500);
  });
  $("#web").click(function () {
    $(".web").show(500);
    $(".app").hide(500);
    $(".card").hide(500);
  });
});

//Testimonials
$(document).ready(function () {
  $(".owl-carousel").owlCarousel({
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    responsive: {
      0: {
        items: 1,
        nav: false,
        loop: true,
      },
      576: {
        items: 2,
        nav: false,
        loop: true,
      },
      992: {
        tems: 3,
        nav: false,
        loop: true,
      },
    },
  });
});
