//!
var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory");
var productDescInput = document.getElementById("productDesc");
var dataElm = document.getElementById("data");

var addBtnElm = document.getElementById("addBtn");
var updateBtnElm = document.getElementById("updateBtn");

var toastElm = document.getElementById("toast");
var toastBodyElm = document.getElementById("toastBody");
var bootstrapToast = new bootstrap.Toast(toastElm, { delay: 1000 });
var productImageInput = document.getElementById("productImage");

var productList = []; //!  [] [] []

if (localStorage.getItem("productList") != null) {
  productList = JSON.parse(localStorage.getItem("productList"));
}

displayProductList(); //! reload

//! button  onclick="addProduct()">Add Product</button>
function addProduct() {

   

  if (productNameInput.value == "" || productPriceInput.value == "" || productCategoryInput.value == "" || productDescInput.value == "") {
    showToast("Please Fill All Inputs");
    return;
  }

  var product = {
    name: productNameInput.value,
    price: productPriceInput.value,
    category: productCategoryInput.value,
    desc: productDescInput.value,
  };

  productList.push(product);
  clearForm();
  displayProductList();

  localStorage.setItem("productList", JSON.stringify(productList)); //!

showToast("Product Added Successfully");
  //
}

function clearForm() {
  productNameInput.value = "";
  productPriceInput.value = "";
  productCategoryInput.value = "";
  productDescInput.value = "";
}

function displayProductList() {
  if (productList.length == 0) {
    dataElm.innerHTML = `<h2 class="text-center text-danger">No Products</h2>`;
    return;
  }

  var cartona = '<div class="row g-3">';
  for (var i = 0; i < productList.length; i++) {
    cartona += ` 
        
        <div class="col-md-3 ">
                <div class="inner shadow position-relative">
                    <div class="d-flex position-absolute end-0 top-0 m-2">
                        <button  onclick="setUpFormToUpdateProduct( ${i} )" class="btn p-0">
                            <span class="fa-stack">
                                <i class="fa-solid fa-circle text-white fa-stack-2x"></i>
                                <i class="fa-solid text-primary fa-pen fa-stack-1x fa-inverse"></i>
                            </span>
                        </button>
                        <button class="btn p-0" onclick="deleteProduct( ${i} )">
                            <span class="fa-stack">
                                <i class="fa-solid fa-circle text-white fa-stack-2x"></i>
                                <i class="fa-solid text-danger fa-trash fa-stack-1x fa-inverse"></i>
                            </span>
                        </button>
                    </div>

                    <img src="https://fastly.picsum.photos/id/1/500/500.jpg?hmac=6vo7WkHURh9CWfdf144ASqEaPNcbj2PHJK3UgGH24lM"
                        class="w-100" alt="">
                    <div class="p-2">
                        <h2>${productList[i].name}</h2>
                    <div class="d-flex justify-content-between mb-3">
                        <span>${productList[i].price}</span>
                        <span>${productList[i].category}</span>
                    </div>
                    <p>${productList[i].desc}</p>
                    </div>
                </div>
            </div>
        `;
  }
  dataElm.innerHTML = cartona + `</div>`;
};


function showToast(message) {
  toastBodyElm.innerHTML = message;
  bootstrapToast.show();
}


function deleteProduct(productIndex) {

    // confirm

    productList.splice( productIndex , 1);
    displayProductList();
    // 
    localStorage.setItem("productList", JSON.stringify(productList)); //!
}

var currentUpdateIndex = -1 ;
function setUpFormToUpdateProduct(productIndex) {
    currentUpdateIndex = productIndex ;

    toggleActionButtons("update"); //!!
    var product = productList[productIndex] ; //! {name , price , category , desc}
    productNameInput.value = product.name ;
    productPriceInput.value = product.price ;
    productCategoryInput.value = product.category ;
    productDescInput.value = product.desc ;

    // bom
    scrollTo({top: 0})
}

function updateProduct() {
    // 
    // product 1
    productList[  currentUpdateIndex  ].name = productNameInput.value ;
    productList[  currentUpdateIndex  ].price = productPriceInput.value ;
    productList[  currentUpdateIndex  ].category = productCategoryInput.value ;
    productList[  currentUpdateIndex  ].desc = productDescInput.value ;

    displayProductList();

        localStorage.setItem("productList", JSON.stringify(productList)); //!

        toggleActionButtons();
        clearForm();
        showToast("DONE")

}

var formMode = 'add' ;
function toggleActionButtons(force) {
    if (updateBtnElm.classList.contains("d-none") || force == "update") {
        // ! update mode 
        addBtnElm.classList.add("d-none");
        updateBtnElm.classList.remove("d-none");
        formMode = 'update';
        return ;
    }

    addBtnElm.classList.remove("d-none");
    updateBtnElm.classList.add("d-none");
    formMode = 'add';
}