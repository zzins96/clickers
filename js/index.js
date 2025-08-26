$(function () {
    $('li[data-group]').click(function () {
        const value = $(this).data('group');
        $('.data-img > div').hide();

        if (value === 'day6') {
            $('.data-img-1').fadeIn();
        } else if (value === 'no') {
            $('.data-img-2').fadeIn();
        } else if (value === 't1') {
            $('.data-img-3').fadeIn();
        } else if (value === 'parao') {
            $('.data-img-4').fadeIn();
        }
    });
    $('li[data-group="day6"]').trigger('click');


    $('.swiper-slide').on('mouseover', function () {
        swiper2.autoplay.stop();
    });
    $('.swiper-slide').on('mouseout', function () {
        swiper2.autoplay.start();
    });


    $(function(){
    $('.section6-gallery li').click(function(){
        $('.section6-gallery li').removeClass('on')
        $(this).addClass('on')
    })
    $('.section6-gallery li:first').trigger('click')
})
})


