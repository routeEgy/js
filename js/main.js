

var productNameInput = document.getElementById('productName') ;
var productPriceInput = document.getElementById('productPrice') ;
var productCategoryInput = document.getElementById('productCategory') ;
var productDescInput = document.getElementById('productDesc') ;


var productList = [] ; //!  [] [] []
if(localStorage.getItem('productList') == null) {
    productList  = [] ; 
}else {
    productList = JSON.parse(localStorage.getItem('productList'))
}



function addProduct() {
    var product = {
        name : productNameInput.value ,
        price  : productPriceInput.value ,
        category : productCategoryInput.value ,
        desc : productDescInput.value
    };

    productList.push(product);

    localStorage.setItem('productList' , JSON.stringify(productList)) ;//!   
    
};

