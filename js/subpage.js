$(function(){
    $('.section6-gallery li').click(function(){
        $('.section6-gallery li').removeClass('on')
        $(this).addClass('on')
    })
    $('.section6-gallery li:first').trigger('click')
})
