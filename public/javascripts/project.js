$(document).ready(function () {
    $('#picturebtn').change(function () {
      $('#picture').attr('src', URL.createObjectURL(picturebtn.files[0]));
    })
  
    $.getJSON('/category/fetchallcategory', function (response) {
      response.data.map((item) => {
        $('#category').append(
          $('<option>').text(item.categoryname).val(item.categoryid))
      })
    })
  
  
    $('#category').change(function () {
      $.getJSON('/category/fetchallsubcategory',
        { categoryid: $('#category').val() },
        function (response) {
          console.log(response)
          $('#subcategory').empty();
          $('#subcategory').append($("<option>").text("Subcategory"))
          response.data.map((item) => {
            $('#subcategory').append(
              $("<option>").text(item.subcategoryname).val(item.subcategoryid))
          })
        })
    })
  

    $('#subcategory').change(function () {
      $.getJSON(
        '/category/fetchallfooditem',
        { subcategoryid: $('#subcategory').val() },
        function (response) {
          $('#fooditem').empty();
          $('#fooditem').append($("<option>").text("Fooditem"));
          response.data.map((item) => {
            $('#fooditem').append(
              $("<option>").text(item.foodname).val(item.fooditemid)
            )
          })
        }
      )
    })
  })