function seacrhMovie() {
    $('#movie-list').html('');
    $.ajax({
        url: 'http://omdbapi.com',
        type: 'get',
        dataType: 'json',
        data: {
            'apikey' : 'd54379eb',
            's': $('#seacrh-input').val()
        },
        success: function (result) {
            if(result.Response == "True"){
                let movies = result.Search;
                
                $.each(movies, function (i, data){
                    $('#movie-list').append (`
                    <div class="col md-4">
                    <div class="card md-3">
                    <img src="`+ data.Poster +`" class="card-img-top" style="height: 310px;"  alt="..." >
                    <div class="card-body">
                      <h5 class="card-title">`+data.Title+`</h5>
                      <h6 class="card-subtitle mb-2 text-body-secondary">`+data.Year+`</h6>
                      <a href="#" class="card-link see-detail"data-bs-toggle="modal" data-bs-target="#exampleModal" data-id=`+ data.imdbID+`>See Detail</a>
                    </div>
                  </div>  
                  </div> 
                    `)
                })
               



            } else {
                $('#movie-list').html(`
                <div class= "col">
                <h1 class="text-center">`+ result.Error +`</h1> 
                </div>
                `)
            }
        }
    });

}

$('#search-button').on('click', function () {
    seacrhMovie();
});
$('#search-input').on('keyup', function(e){
    if(e.which === 13){
        seacrhMovie();
    }
});


$('#movie-list').on('click','.see-detail', function (){

        $.ajax({
            url : 'http://omdbapi.com',
            type: 'get',
            dataType:'json',
            data: {
                'apikey' : 'd54379eb',
                'i' : $(this).data('id')
            },
            success: function (movie){
                if(movie.Response === "True"){

                    $('.modal-body').html(`
                    <div class="container-fluid">
                        <div class="row">
                            <div class="col-md-4">
                                <img src="`+ movie.Poster +`" class="img-fluid">
                            </div>
                            
                            <div class="col-md-8">
                            <ul class="list-group">
                                <li class="list-group-item"><h3>`+ movie.Title +`</h3></li>
                                <li class="list-group-item">Released :`+ movie.Released +`</li>
                                <li class="list-group-item">Runtime :`+ movie.Runtime +`</li>
                                <li class="list-group-item">Genre :`+ movie.Genre +`</li>
                                <li class="list-group-item">Director :`+ movie.Director +`</li>
                                <li class="list-group-item">Writer :`+ movie.Writer +`</li>
                                <li class="list-group-item">Actors :`+ movie.Actors +`</li>
                                <li class="list-group-item">Plot :`+ movie.Plot +`</li>

                                


                                

                                </ul>
                            </div>
                        </div>
                    </div>
                    `)
                }
            }
        })


});

//  dibagian movie listnya bisa di gunakan seperti ini juga
// $('#movie-list').html(`
// <div class= "col">
// <h1 class = "text-center">Movie Not Found!</h1> 
// </div>
// `)