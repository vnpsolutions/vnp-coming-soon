var $ = jQuery.noConflict();

$(document).ready(function () {
    var uaTwo = window.navigator.userAgent;
    var isIETwo = /MSIE|Trident/.test(uaTwo);

    if (isIETwo) {
        document.documentElement.classList.add('ie');
    }

    if (navigator.userAgent.indexOf('Safari') !== -1 &&
        navigator.userAgent.indexOf('Chrome') === -1) {
        $("body").addClass("safari");
    }

    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.scroll_to_top').addClass('active');
        } else {
            $('.scroll_to_top').removeClass('active');
        }
    });

    $('.scroll_to_top').click(function () {
        $("html, body").animate({scrollTop: 0}, "slow");
        return false;
    });
   

    const videoWrapper = document.querySelectorAll('.video-wrapper')
    videoWrapper.forEach(item => {
        // const videoButton = item.querySelector('.video')
        const circlePlayButton = item.querySelector('.btn--play-wrapper')
        const video = item.querySelector('video')
        circlePlayButton.addEventListener("click", togglePlay);
        video.addEventListener("playing", function () {
            circlePlayButton.style.display = 'none';
            video.controls = true
        });
        video.addEventListener("pause", function () {
            circlePlayButton.style.display = 'block';
            video.controls = false
        });
        function togglePlay() {
            if (video.paused || video.ended) {
                video.muted = false;
                video.play();
            } else {
                video.pause();
            }
        }
    })


    let userIsActivity = false;
    document.addEventListener('click', function() {
        userIsActivity = true
    })

    let video = document.querySelector('.js-video');
    let isPaused = false;
    let observer = new IntersectionObserver((entries, observer) => { 
      
        entries.forEach(entry => {

        if(entry.intersectionRatio!=1  && !isPaused){
            video.pause();
            isPaused = true;
        }
        else if(isPaused) {
            if(!userIsActivity) {
                video.muted = true;
            } else {
                video.muted = false;
            }
            video.play();
       
            isPaused=false}
        });
    }, {threshold: 1});
    observer.observe(video);

    // document.addEventListener('scroll', function(e){
       
    //     const video = document.querySelector('.js-video')
    //     console.log(isInViewport(video))
    //     video.muted = true;
    //     if(isInViewport(video) && (video.paused || video.ended)){
    //         console.log('111')
    //         video.play();
    //         video.muted = false;
    //     } else if (!isInViewport(video)){
    //         video.pause();
    //         console.log('222')
    //     }
    // })

    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
});
