let id = -1;

$('#products-list').on('click', '.see-detail', function() {
  id = $(this).data('id');
  $('.carousel-inner').html('');
  $.ajax({
  	url: baseURL + 'Home/getProductDetail/' + id,
  	dataType: 'JSON',
  	type: 'GET',
  	success: function(result) {
      result.productLibrary.forEach(function(item) {
        if (item.type == 'image') {
          $('<div>', { class: 'carousel-item' }).append($('<img>', { src: baseURL + 'public/product/' + encodeURIComponent(item.file_name), class: 'd-block w-100', alt: 'Product' })).appendTo('.carousel-inner');
        } else if (item.type == 'video') {
          $('<div>', { class: 'carousel-item' }).append($('<video>', { src: baseURL + 'public/product/' + encodeURIComponent(item.file_name), class: 'd-block w-100', loop: true })).appendTo('.carousel-inner');
        }
      });
      $('.carousel-inner').children(':first-child').addClass('active').children().attr('autoplay', 'autoplay');

  		$('#product-name').text(result.product.name);
  		$('#category').text(result.product.category);
  		$('#price').text(result.product.price + ' IDR');
  		$('#description').text(result.product.description);
      $('#like-counts').text(result.product.likes);
      $('.like').text(result.button);
  	}
  });
});

$('#product-detail').on('click', '.like', function() {
  $.ajax({
    url: baseURL + 'Home/likeProduct/' + id,
    dataType: 'JSON',
    type: 'POST',
    data: { [$('meta[name=csrf-name]').attr('content')]: $('meta[name=csrf-token]').attr('content') },
    success: function(result) {
      $('#like-counts').text(result.likeCounts);
      $('.like').text(result.button);
    }
  });
});
