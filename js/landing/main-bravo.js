var $ = jQuery.noConflict();

$(document).ready(function () {
    $('.header__burger').click(function () {
        $('.header__burger, .header__menu').toggleClass('active');
        $('body').toggleClass('lock');
    });
    tippy('.popover', {
        allowHTML: true,
        maxWidth: 600
    });
    let currentSelectValue
    // const element = document.querySelectorAll('.select-default');
    // element.forEach(item => {
    //     const example = new Choices(item, {}); 
    // })
    $('.select-default').select2();
    let drops = document.querySelectorAll('.dropdown')
    drops.forEach(item => {
        var dropdown = new dropdownInit(item, {})
    })
    $('.go_to').click( function(e){
        e.preventDefault();
    var scroll_el = $(this).attr('href');
        if ($(scroll_el).length != 0) { 
        $('html, body').animate({ scrollTop: $(scroll_el).offset().top - 50}, 500); 
        let mob_menu = $(this).closest(".header__menu.active");
        if(mob_menu){
            mob_menu.removeClass("active");
            $("body").removeClass("lock");
            $(".header__burger").removeClass("active");
        }
        }
        return false; 
    });
});  