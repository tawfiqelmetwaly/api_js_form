
(function getApi(){
     var xhttp = new XMLHttpRequest;
     xhttp.onreadystatechange =function(){
    if(this.readyState ==4 && this.status ==200){
        var element = this.responseText;
         var mohamed =JSON.parse(element);     //string to JSON
         var data = mohamed.products;
             var myText = "";
   for(var i =0; i<data.length; i++){
       var cartoona = `

                    <div class="col-md-4 mb-4 text-center">
                         <img src="${data[i].images[0]}" style="height:350px" class='img-fluid'>
                         <h2>${data[i].title}</h2>
                         <h5>${data[i].category}</h5>
                         <h5>${data[i].price}$</h5>
                     </div>
                    ` ;
       myText = myText + cartoona;
         }
         document.querySelector(".test").innerHTML = myText;

       } 
     };

      xhttp.open("GET","https://dummyjson.com/products",true);
      xhttp.send();

})();


// ===============================================================================
// ===============================================================================
// ===============================================================================

// fetch then 

// function getApi(){
//     fetch('https://jsonplaceholder.typicode.com/photos')
//     .then(   function(element){
//        return element.json();
//     })
//     .then (function(data){
//         console.log(data);
//     })

// }

// ===================================================================================
// ===================================================================================
// ===================================================================================

// (async function getApi(){

//     var element = await fetch('https://dummyjson.com/products');
//     var mohamed = await element.json();
//     var data = mohamed.products;

//     var myText = "";
//    for(var i =0; i<data.length; i++){
//        var cartoona = `

//                     <div class="col-md-4 mb-4 text-center">
//                          <img src="${data[i].images[0]}" class='img-fluid'>
//                          <h2>${data[i].title}</h2>
//                          <h5>${data[i].category}</h5>
//                          <h5>${data[i].price}$</h5>
//                      </div>
//                     ` ;
//        myText = myText + cartoona;
//    }

//          document.querySelector(".test").innerHTML = myText;


// })();







