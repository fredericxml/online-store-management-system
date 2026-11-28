// Converted from the original CodeIgniter views; markup and classes retained.
const views = {
    "contact/index": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<div class=\"row justify-content-center\">\n\t<div class=\"card col-lg-6\">\n\t  <img class=\"w-50 mt-3 ml-25\" src=\"";
        out += ("./");
        out += "public/img/";
        out += (esc(contact['picture']));
        out += "\" class=\"card-img-top\" alt=\"";
        out += (esc("fdavidsen"));
        out += "\">\n\t  <div class=\"card-body\">\n\t    <h5 class=\"card-title text-center\">";
        out += (esc(contact['title']));
        out += "</h5>\n\t    <h6 class=\"card-subtitle mb-2 text-muted text-center\">";
        out += (esc(contact['subtitle']));
        out += "</h6>\n\n\t    <div class=\"multi-line mb-3\">";
        out += (esc(contact['description']));
        out += "</div>\n\t  </div>\n\t</div>\n</div>";
        return out;
    },
    "home/index": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<div class=\"row justify-content-center mt-4\">\n  <div class=\"input-group col-lg-6\">\n    <input type=\"text\" class=\"form-control\" placeholder=\"Search products (i.e. name and category)\" aria-label=\"Search products (i.e. name and category)\" aria-describedby=\"Search\" autofocus id=\"search\">\n    <div class=\"input-group-append\">\n      <select class=\"form-control btn border-secondary\" id=\"order-by\">\n        <option hidden selected value=\"\">Sort by</option>\n        <option value=\"id\">latest</option>\n        <option value=\"likes\">like</option>\n      </select>\n    </div>\n  </div>\n</div>\n\n<hr class=\"mb-5\" style=\"border-color: #a1ede6;\">\n\n<div class=\"row justify-content-center\" id=\"products-list\">\n\t";
        for (const product of allProducts) {
            out += "\n\t\t<div class=\"col-md-4 mb-3\">\n\t\t\t<div class=\"card\">\n        ";
            if (Boolean(productsFirstFile[product['id']])) {
                out += "\n          ";
                if (productsFirstFile[product['id']]['type'] == 'image') {
                    out += "\n  \t\t      <img src=\"";
                    out += ("./");
                    out += "public/product/";
                    out += (esc(productsFirstFile[product['id']]['file_name']));
                    out += "\" class=\"card-img-top\" alt=\"";
                    out += (esc(product['name']));
                    out += "\">\n          ";
                }
                else if (productsFirstFile[product['id']]['type'] == 'video') {
                    out += "\n            <video src=\"";
                    out += ("./");
                    out += "public/product/";
                    out += (esc(productsFirstFile[product['id']]['file_name']));
                    out += "\" class=\"embed-responsive embed-responsive-4by3\" controls loop preload=\"metadata\" playsinline></video>\n          ";
                }
                out += "\n        ";
            }
            else {
                out += "\n          <img src=\"";
                out += ("./");
                out += "public/img/no_image_available.webp\" class=\"card-img-top w-75 ml-12\" alt=\"No image available\">\n        ";
            }
            out += "\n\n\t\t\t  <div class=\"card-body\">\n\t\t\t    <h5 class=\"card-title\">";
            out += (esc(product['name']));
            out += "</h5>\n          <div class=\"multi-line p-limit-3 mb-2\" style=\"height: 4.5rem;\">";
            out += (esc(product['description']));
            out += "</div>\n          <div class=\"row mt-3\">\n            <span class=\"badge badge-pill px-2 ml-3\" style=\"margin-top: 0.7rem; background-color: #24f080;\">";
            out += (esc(product['category']));
            out += "</span>\n            <!-- Button trigger modal -->\n            <button type=\"button\" class=\"btn btn-sm btn-dark ml-auto mr-3 see-detail\" data-toggle=\"modal\" data-target=\"#product-detail\" data-id=\"";
            out += (esc(product['id']));
            out += "\">\n            See Detail\n            </button>\n          </div>\n\t\t\t  </div>\n\t\t\t</div>\n\t\t</div>\n\t";
        }
        out += "\n</div>\n\n<!-- Modal -->\n<div class=\"modal fade\" id=\"product-detail\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"productDetailTitle\" aria-hidden=\"true\">\n  <div class=\"modal-dialog modal-dialog-centered modal-dialog-scrollable\" role=\"document\">\n    <div class=\"modal-content\">\n      <div class=\"modal-header\">\n        <h5 class=\"modal-title\" id=\"product-name\"></h5>\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\n          <span aria-hidden=\"true\">&times;</span>\n        </button>\n      </div>\n      <div class=\"modal-body\">\n        <div id=\"carouselControls\" class=\"carousel slide\" data-ride=\"carousel\" data-interval=\"false\">\n          <div class=\"carousel-inner\"></div>\n          <a class=\"carousel-control-prev\" href=\"#carouselControls\" role=\"button\" data-slide=\"prev\">\n            <span class=\"carousel-control-prev-icon\" aria-hidden=\"true\"></span>\n            <span class=\"sr-only\">Previous</span>\n          </a>\n          <a class=\"carousel-control-next\" href=\"#carouselControls\" role=\"button\" data-slide=\"next\">\n            <span class=\"carousel-control-next-icon\" aria-hidden=\"true\"></span>\n            <span class=\"sr-only\">Next</span>\n          </a>\n        </div>\n        <table class=\"table mt-3\">\n          <tbody>\n            <tr> <td>Category</td>    <td id=\"category\"></td>     </tr>\n            <tr> <td>Price</td>       <td id=\"price\"></td>        </tr>\n            <tr> <td colspan=\"2\"><div class=\"multi-line\" id=\"description\"></div></td> </tr>\n          </tbody>\n        </table>\n      </div>\n      <div class=\"modal-footer\">\n        <span class=\"badge badge-pill px-3 py-2\" id=\"like-counts\" style=\"background-color: #24f080;\"></span>\n        <button type=\"button\" class=\"btn btn-danger btn-sm text-white like\"></button>\n      </div>\n    </div>\n  </div>\n</div>";
        return out;
    },
    "home/searched_products": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        for (const product of allProducts) {
            out += "\n\t<div class=\"col-md-4 mb-3\">\n\t\t<div class=\"card\">\n      ";
            if (Boolean(productsFirstFile[product['id']])) {
                out += "\n        ";
                if (productsFirstFile[product['id']]['type'] == 'image') {
                    out += "\n          <img src=\"";
                    out += ("./");
                    out += "public/product/";
                    out += (esc(productsFirstFile[product['id']]['file_name']));
                    out += "\" class=\"card-img-top\" alt=\"";
                    out += (esc(product['name']));
                    out += "\">\n        ";
                }
                else if (productsFirstFile[product['id']]['type'] == 'video') {
                    out += "\n          <video src=\"";
                    out += ("./");
                    out += "public/product/";
                    out += (esc(productsFirstFile[product['id']]['file_name']));
                    out += "\" class=\"embed-responsive embed-responsive-4by3\" controls loop preload=\"metadata\" playsinline></video>\n        ";
                }
                out += "\n      ";
            }
            else {
                out += "\n        <img src=\"";
                out += ("./");
                out += "public/img/no_image_available.webp\" class=\"card-img-top w-75 ml-12\" alt=\"No image available\">\n      ";
            }
            out += "\n\n\t\t  <div class=\"card-body\">\n\t\t    <h5 class=\"card-title\">";
            out += (esc(product['name']));
            out += "</h5>\n        <div class=\"multi-line p-limit-3 mb-2\" style=\"height: 4.5rem;\">";
            out += (esc(product['description']));
            out += "</div>\n\n        <div class=\"row\">\n          <div class=\"col-7 float-left\">\n            <span class=\"badge badge-pill px-2 pb-1 mt-2\" style=\"background-color: #24f080;\">";
            out += (esc(product['category']));
            out += "</span>\n          </div>\n          <div class=\"col-5 float-right\">\n            <!-- Button trigger modal -->\n            <button type=\"button\" class=\"btn btn-sm btn-dark see-detail\" data-toggle=\"modal\" data-target=\"#product-detail\" data-id=\"";
            out += (esc(product['id']));
            out += "\">\n            See Detail\n            </button>\n          </div>\n        </div>\n\t\t  </div>\n\t\t</div>\n\t</div>\n";
        }
        return out;
    },
    "login/index": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<div class=\"row justify-content-center mt-5\">\n  <div class=\"col-md-5\">\n  \t<div class=\"alert alert-warning text-center\" role=\"alert\">\n  \t\t";
        if (status) {
            out += "\n  \t\t\t";
            out += esc(status);
            out += "\n  \t\t";
        }
        else {
            out += "\n\t\t  \tThis page is only for admin.\n\t\t  ";
        }
        out += "\n\t\t</div>\n\n\t  <div class=\"card\">\n\t\t  <div class=\"card-body\">\n\t\t    <form action=\"\" method=\"POST\">\n";
        out += ("");
        out += "\n\t\t\t\t  <div class=\"form-group\">\n\t\t\t\t    <label for=\"username\">Username</label>\n\t\t\t\t    <input type=\"text\" class=\"form-control\" id=\"username\" aria-describedby=\"username\" name=\"username\" autofocus>\n\t\t\t\t  </div>\n\n\t\t\t\t  <div class=\"form-group\">\n\t\t\t\t    <label for=\"password\">Password</label>\n\t\t\t\t    <input type=\"password\" class=\"form-control password\" id=\"password\" name=\"password\">\n\t\t\t\t  </div>\n\n\t\t\t\t  <div class=\"custom-control custom-switch float-right z-1\">\n\t\t\t\t    <input type=\"checkbox\" class=\"custom-control-input\" id=\"show-password\" onclick=\"toggleVisibility()\">\n\t\t\t\t    <label class=\"custom-control-label\" for=\"show-password\">Show Password</label>\n\t\t\t\t  </div>\n\t\t\t\t  \n\t\t\t\t  <div class=\"form-group form-check mt-3\">\n\t\t\t\t    <input type=\"checkbox\" class=\"form-check-input\" id=\"remember-me\" name=\"rememberMe\">\n\t\t\t\t    <label class=\"form-check-label\" for=\"remember-me\">Remember me</label>\n\t\t\t\t  </div>\n\n\t\t\t\t  <button type=\"submit\" class=\"btn btn-dark\" name=\"login\">Log in</button>\n\t\t\t\t</form>\n\t\t  </div>\n\t  </div>\n  </div>\n</div>";
        return out;
    },
    "manage/account/delete_account": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<form action=\"\" method=\"POST\">\n  ";
        out += ("");
        out += "\n  <input type=\"hidden\" name=\"id\" value=\"id\">\n  <p>Once you delete your account, there is no going back. Please be certain.</p>\n  <p class=\"mt-4\">To verify, type your <label class=\"font-italic\" for=\"password\">password</label> below:</p> \n\n  <div class=\"form-group mt-4\">\n    <input type=\"password\" class=\"form-control password\" id=\"password\" name=\"password\">\n  </div>\n\n  <div class=\"custom-control custom-switch\">\n    <input type=\"checkbox\" class=\"custom-control-input\" id=\"show-password\" onclick=\"toggleVisibility()\">\n    <label class=\"custom-control-label\" for=\"show-password\">Show Password</label>\n  </div>\n\n  <div class=\"form-group\">\n    <button type=\"submit\" class=\"btn btn-danger float-right mt-3\" onclick=\"return confirm('Are you sure?');\">Delete</button>\n  </div>\n</form>";
        return out;
    },
    "manage/admin/new_admin": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<form action=\"\" method=\"POST\">\n  ";
        out += ("");
        out += "\n  <div class=\"form-group row\">\n    <div class=\"col-4\">\n      <label for=\"picture\">Profile Picture</label>\n    </div>\n    <div class=\"col-8\">\n      <div class=\"row\">\n        <div class=\"col\">\n          <label for=\"mele\">\n            <img src=\"";
        out += ("./");
        out += "public/img/profile_picture/male.webp\" class=\"w-75\" alt=\"Male\">\n          </label>\n          <input type=\"radio\" class=\"ml-35\" name=\"picture\" id=\"mele\" value=\"male.webp\" checked>\n        </div>\n        <div class=\"col\">\n          <label for=\"femele\">\n            <img src=\"";
        out += ("./");
        out += "public/img/profile_picture/female.webp\" class=\"w-75\" alt=\"Female\">\n          </label>\n          <input type=\"radio\" class=\"ml-35\" name=\"picture\" id=\"femele\" value=\"female.webp\">\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <div class=\"form-group row mt-4\">\n    <div class=\"col-4\">\n      <label for=\"name\">Full Name</label>\n    </div>\n    <div class=\"col-8\">\n      <input type=\"text\" class=\"form-control\" id=\"name\" name=\"name\">\n      <small class=\"form-text text-danger\">";
        out += ((errors['name'] || ""));
        out += "</small>\n    </div>\n  </div>\n\n  <div class=\"form-group row mt-4\">\n    <div class=\"col-4\">\n      <label for=\"username\">Username</label>\n    </div>\n    <div class=\"col-8\">\n      <input type=\"text\" class=\"form-control\" id=\"username\" name=\"username\">\n      <small class=\"form-text text-danger\">";
        out += ((errors['username'] || ""));
        out += "</small>\n    </div>\n  </div>\n\n  <div class=\"form-group row mt-4\">\n    <div class=\"col-4\">\n      <label for=\"password\">Password</label>\n    </div>\n    <div class=\"col-8\">\n      <input type=\"password\" class=\"form-control password\" id=\"password\" name=\"password\">\n      <small class=\"form-text text-danger\">";
        out += ((errors['password'] || ""));
        out += "</small>\n    </div>\n  </div>\n\n  <div class=\"custom-control custom-switch\">\n    <input type=\"checkbox\" class=\"custom-control-input\" id=\"show-password\" onclick=\"toggleVisibility()\">\n    <label class=\"custom-control-label\" for=\"show-password\">Show Password</label>\n  </div>\n\n  <button type=\"submit\" class=\"btn btn-dark float-right mt-3\">Register</button>\n</form>";
        return out;
    },
    "manage/admin/searched_admins": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        i = 1;
        out += "\n";
        for (const admin of allAdmins) {
            out += "\n  <tr>\n    <th scope=\"row\">";
            out += String(i++);
            out += "</th>\n\n    <td>\n      ";
            out += (esc(admin['name']));
            out += "\n\n      ";
            if (admin['id'] == sessionId) {
                out += "\n        <span class=\"badge badge-light ml-1\">Me</span>\n      ";
            }
            out += "\n    </td>\n\n    <td>\n    \t<a class=\"badge btn btn-outline-success p-2 mr-1\" href=\"";
            out += ("./");
            out += "manage/viewAdmin/";
            out += (esc(admin['id']));
            out += "\">Visit</a>\n\t\t</td>\n  </tr>\n";
        }
        return out;
    },
    "manage/admin/view_admin": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<div class=\"card col-sm-10\">\n  <img class=\"mt-3 rounded-circle pp\" src=\"";
        out += ("./");
        out += "public/img/profile_picture/";
        out += (esc(visitedAdmin['picture']));
        out += "\" class=\"card-img-top\" alt=\"";
        out += (esc(visitedAdmin['name']));
        out += "\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title mt-3\">";
        out += (esc(visitedAdmin['name']));
        out += "</h5>\n    <div class=\"multi-line\">";
        out += (esc(visitedAdmin['description']));
        out += "</div>\n\n    <table class=\"table text-center mt-3\">\n      <thead>\n        <tr>  <th scope=\"col\" colspan=\"2\">Actions</th>  </tr>\n      </thead>\n      <tbody>\n        <tr>\n          <td class=\"w-50\">Add</td>\n          <td>";
        out += (esc(visitedAdmin['addition']));
        out += "</td>\n        </tr>\n        <tr>\n          <td class=\"w-50\">Edit</td>\n          <td>";
        out += (esc(visitedAdmin['edit']));
        out += "</td>\n        </tr>\n        <tr>\n          <td class=\"w-50\">Delete</td>\n          <td>";
        out += (esc(visitedAdmin['deletion']));
        out += "</td>\n        </tr>\n      </tbody>\n    </table>\n\n    <div class=\"float-right mt-4\">\n    \t";
        if (visitedAdmin['id'] == sessionId) {
            out += "\n\t    \t<a href=\"";
            out += ("./");
            out += "manage/editProfile\" class=\"btn btn-sm btn-outline-success\">Edit Profile</a>\n\t    ";
        }
        out += "\n\n    \t<a href=\"";
        out += ("./");
        out += "manage/viewAllAdmins\" class=\"btn btn-sm btn-dark\">Back</a>\n    </div>\n  </div> \n</div>\n\n";
        return out;
    },
    "manage/admin/view_all_admins": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<div class=\"row justify-content-center\">\n  <div class=\"input-group col-lg-6\">\n    <input type=\"text\" class=\"form-control\" placeholder=\"Search admins (i.e. name)\" aria-label=\"Search admins (i.e. name)\" aria-describedby=\"Search\" autofocus id=\"search-admins\">\n  </div>\n</div>\n\n<table class=\"table text-center mt-3\">\n  <thead class=\"thead-dark\">\n    <tr>\n      <th scope=\"col\">#</th>\n      <th scope=\"col\">Name</th>\n      <th scope=\"col\">Action</th>\n    </tr>\n  </thead>\n  <tbody id=\"admins-list\">\n    ";
        i = 1;
        out += "\n    ";
        for (const admin of allAdmins) {
            out += "\n      <tr>\n        <th scope=\"row\">";
            out += String(i++);
            out += "</th>\n        <td>\n          ";
            out += (esc(admin['name']));
            out += "\n          ";
            if (admin['id'] == sessionId) {
                out += "\n            <span class=\"badge badge-light ml-1\">Me</span>\n          ";
            }
            out += "\n        </td>\n        <td>\n        \t<a class=\"badge btn btn-outline-success p-2 mr-1\" href=\"";
            out += ("./");
            out += "manage/viewAdmin/";
            out += (esc(admin['id']));
            out += "\">Visit</a>\n  \t\t\t</td>\n      </tr>\n    ";
        }
        out += "\n  </tbody>\n</table>\n\n";
        return out;
    },
    "manage/contact/edit_contact": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<form action=\"\" method=\"POST\">\n  ";
        out += ("");
        out += "\n  <div class=\"form-group row\">\n    <div class=\"col\">\n      <label for=\"picture\" class=\"font-italic\">Picture</label>\n      <button type=\"button\" class=\"btn btn-outline-success ml-5\" data-toggle=\"modal\" data-target=\"#changePicture\">\n        Edit\n      </button>\n    </div>\n  </div>\n\n  <div class=\"form-group row mt-4\">\n    <div class=\"col\">\n      <label for=\"Title\" class=\"font-italic\">Title</label>\n      <input type=\"text\" class=\"form-control\" id=\"Title\" name=\"title\" value=\"";
        out += (esc(contact['title']));
        out += "\">\n    </div>\n  </div>\n\n  <div class=\"form-group row mt-4\">\n    <div class=\"col\">\n      <label for=\"sub-title\" class=\"font-italic\">Subtitle</label>\n      <input type=\"text\" class=\"form-control\" id=\"sub-title\" name=\"subtitle\" value=\"";
        out += (esc(contact['subtitle']));
        out += "\">\n    </div>\n  </div>\n\n  <div class=\"form-group row mt-4\">\n\t\t<div class=\"col\">\n\t\t\t<label for=\"description\" class=\"font-italic\">Description</label>\n\t\t  <textarea class=\"form-control\" id=\"description\" name=\"description\" rows=\"5\">";
        out += (esc(contact['description']));
        out += "</textarea>\n\t\t</div>\n\t</div>\n\t\n  <button type=\"submit\" class=\"btn btn-dark float-right mt-3\">Update</button>\n</form>\n\n\n\n<!-- Modal -->\n<div class=\"modal fade\" id=\"changePicture\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"changePictureTitle\" aria-hidden=\"true\">\n  <div class=\"modal-dialog modal-dialog-centered modal-dialog-scrollable\" role=\"document\">\n    <div class=\"modal-content\">\n      <div class=\"modal-header\">\n        <h5 class=\"modal-title\" id=\"changePictureTitle\">";
        out += (esc("fdavidsen"));
        out += "</h5>\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\n          <span aria-hidden=\"true\">&times;</span>\n        </button>\n      </div>\n      <div class=\"modal-body\">\n        <form action=\"";
        out += ("./");
        out += "manage/editContactPicture\" method=\"POST\" enctype=\"multipart/form-data\">\n          ";
        out += ("");
        out += "\n\n  \n          <div class=\"col-md-8 offset-md-2\">\n            <img src=\"";
        out += ("./");
        out += "public/img/";
        out += (esc(contact['picture']));
        out += "\" class=\"w-100\" alt=\"";
        out += (esc("fdavidsen"));
        out += "\">\n          </div>\n\n          <div class=\"col-md-10 offset-md-1 mt-4\">\n            <div class=\"input-group\">\n              <div class=\"custom-file\">\n                <input type=\"file\" class=\"custom-file-input\" id=\"picture\" aria-describedby=\"picture\" name=\"newPicture\">\n                <label class=\"custom-file-label overflow-hidden\" for=\"picture\">Choose files</label>\n              </div>\n            </div>\n            <button type=\"submit\" class=\"btn btn-dark float-right my-5\">Save changes</button>\n          </div>\n        </form>\n      </div>\n    </div>\n  </div>\n</div>";
        return out;
    },
    "manage/product/edit_all_products": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<div class=\"row justify-content-center\">\n  <div class=\"input-group col-lg-8\">\n    <input type=\"text\" class=\"form-control\" placeholder=\"Search products (i.e. name and category)\" aria-label=\"Search products (i.e. name and category)\" aria-describedby=\"Search\" autofocus id=\"manage_search\">\n    <div class=\"input-group-append\">\n      <select class=\"form-control btn border-secondary\" id=\"manage_order-by\">\n        <option hidden selected value=\"\">Sort by</option>\n        <option value=\"id\">latest</option>\n        <option value=\"likes\">like</option>\n      </select>\n    </div>\n  </div>\n</div>\n\n<table class=\"table text-center mt-3\">\n  <thead class=\"thead-dark\">\n    <tr>\n      <th scope=\"col\">#</th>\n      <th scope=\"col\">Name</th>\n      <th scope=\"col\">Action</th>\n    </tr>\n  </thead>\n  <tbody id=\"products-list\">\n    ";
        i = 1;
        out += "\n    ";
        for (const product of allProducts) {
            out += "\n      <tr>\n        <th scope=\"row\">";
            out += String(i++);
            out += "</th>\n        <td>";
            out += (esc(product['name']));
            out += "</td>\n        <td>\n        \t<a class=\"badge btn btn-outline-success p-2 mr-1\" href=\"";
            out += ("./");
            out += "manage/editProduct/";
            out += (esc(product['id']));
            out += "\">Edit</a>\n  \t\t\t\t<form action=\"";
            out += ("./");
            out += "manage/deleteProduct/";
            out += (esc(product['id']));
            out += "\" method=\"POST\" class=\"d-inline\" onsubmit=\"return confirm('Are you sure?');\">\n  \t\t\t\t  ";
            out += ("");
            out += "<button type=\"submit\" class=\"badge btn btn-outline-danger p-2 ml-1\">Delete</button></form>\n  \t\t\t</td>\n      </tr>\n    ";
        }
        out += "\n  </tbody>\n</table>\n\n";
        return out;
    },
    "manage/product/edit_product": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<a href=\"";
        out += ("./");
        out += "manage/editAllProducts/\" class=\"btn btn-dark btn-sm px-4 mb-3\">Back</a>\n\n<div class=\"form-group row\">\n\t<div class=\"col\">\n\t\t<label for=\"mediaLibrary\" class=\"font-italic\">Media Library</label>\n\t\t\n\t\t";
        if (productLibrary.length > 0) {
            out += "\n\t\t\t<a href=\"";
            out += ("./");
            out += "manage/editProductLibrary/";
            out += (esc(product['id']));
            out += "\" class=\"btn btn-outline-success btn-sm ml-5 px-4\">Edit</a>\n\t\t";
        }
        else {
            out += "\n\t\t\t<form action=\"";
            out += ("./");
            out += "manage/addFirstFile/\" method=\"POST\" enctype=\"multipart/form-data\">\n\t\t\t  ";
            out += ("");
            out += "\n\t\t\t\t<input type=\"hidden\" name=\"id\" value=\"";
            out += (esc(product['id']));
            out += "\">\n\n\t\t\t\t<div class=\"input-group\">\n\t\t\t\t  <div class=\"custom-file\">\n\t\t\t\t    <input type=\"file\" class=\"custom-file-input\" id=\"newFile\" aria-describedby=\"newFile\" name=\"newFile\">\n\t\t\t\t    <label class=\"custom-file-label overflow-hidden\" for=\"newFile\">Choose file</label>\n\t\t\t\t  </div>\n\t\t\t\t  <div class=\"input-group-append\">\n\t\t\t\t    <button class=\"btn btn-sm btn-outline-success\" type=\"submit\">Upload</button>\n\t\t\t\t  </div>\n\t\t\t\t</div>\n\t\t\t</form>\n\t\t";
        }
        out += "\n\t</div>\n</div>\n\n<form action=\"\" method=\"POST\" enctype=\"multipart/form-data\">\n\n  ";
        out += ("");
        out += "\n\t<div class=\"form-group row mt-3\">\n\t\t<div class=\"col\">\n\t\t\t<label for=\"name\" class=\"font-italic\">Name</label>\n\t\t\t<input type=\"text\" class=\"form-control\" id=\"name\" name=\"name\" value=\"";
        out += (esc(product['name']));
        out += "\">\n\t\t</div>\n\t</div>\n\n\t<div class=\"form-group row mt-4\">\n\t\t<div class=\"col\">\n\t\t\t<label for=\"category\" class=\"font-italic\">Category</label>\n\t\t\t<input type=\"text\" class=\"form-control\" id=\"category\" name=\"category\" value=\"";
        out += (esc(product['category']));
        out += "\">\n\t\t</div>\n\t</div>\n\n\t<div class=\"form-group row mt-4\">\n\t\t<div class=\"col\">\n\t\t\t<label for=\"price\" class=\"font-italic\">Price</label>\n\t\t\t<div class=\"input-group mb-3\">\n\t\t\t  <input type=\"text\" class=\"form-control\" id=\"price\" name=\"price\" value=\"";
        out += (esc(product['price']));
        out += "\">\n\t\t\t  <div class=\"input-group-append\">\n\t\t\t    <span class=\"input-group-text\">IDR</span>\n\t\t\t  </div>\n\t\t\t</div>\n\t\t</div>\n\t</div>\n\t\n\t<div class=\"form-group row mt-3\">\n\t\t<div class=\"col\">\n\t\t\t<label for=\"description\" class=\"font-italic\">Description</label>\n\t\t\t<textarea class=\"form-control\" id=\"description\" name=\"description\" rows=\"5\">";
        out += (esc(product['description']));
        out += "</textarea>\n\t\t</div>\n\t</div>\n\n\t<div class=\"form-group row mt-5\">\n\t\t<div class=\"col-4\">\n\t\t\t<label class=\"font-italic\">Likes</label>\n\t\t</div>\n\t\t<div class=\"col-8\">\n\t\t\t<p>";
        out += (esc(product['likes']));
        out += "</p>\n\t\t</div>\n\t</div>\n\n\t<button type=\"submit\" class=\"btn btn-dark float-right\">Update</button>\n</form>";
        return out;
    },
    "manage/product/edit_product_library": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<div class=\"row\">\n\t<div class=\"col\">\n\t\t<a href=\"";
        out += ("./");
        out += "manage/editProduct/";
        out += (esc(productLibrary[0]['product_id']));
        out += "\" class=\"btn btn-dark btn-sm px-4 ml-2 mb-3\">Back</a>\n\t</div>\n\t<div class=\"col-8 mr-2\">\n\t\t<form action=\"\" method=\"POST\" enctype=\"multipart/form-data\">\n\t\t  ";
        out += ("");
        out += "\n\t\t\t<input type=\"hidden\" name=\"productId\" value=\"";
        out += (esc(productLibrary[0]['product_id']));
        out += "\">\n\n\t\t\t<div class=\"input-group\">\n\t\t\t  <div class=\"custom-file\">\n\t\t\t    <input type=\"file\" multiple class=\"custom-file-input\" id=\"newLibrary\" aria-describedby=\"newLibrary\" name=\"library[]\">\n\t\t\t    <label class=\"custom-file-label overflow-hidden\" for=\"newLibrary\">Add more files</label>\n\t\t\t  </div>\n\t\t\t  <div class=\"input-group-append\">\n\t\t\t    <button class=\"btn btn-outline-secondary\" type=\"submit\">Upload</button>\n\t\t\t  </div>\n\t\t\t</div>\n\t\t</form>\n\t</div>\n</div>\n\n<table class=\"table\">\n  <tbody>\n  \t";
        for (const prodLib of productLibrary) {
            out += "\n\t    <tr>\n\t      <td class=\"w-50\">\n\t      \t";
            if (prodLib['type'] == 'image') {
                out += "\n\t      \t\t<img src=\"";
                out += ("./");
                out += "public/product/";
                out += (esc(prodLib['file_name']));
                out += "\" class=\"w-100\" alt=\"";
                out += (esc(product['name']));
                out += "\">\n\t      \t";
            }
            else if (prodLib['type'] == 'video') {
                out += "\n\t      \t\t<video src=\"";
                out += ("./");
                out += "public/product/";
                out += (esc(prodLib['file_name']));
                out += "\" class=\"w-100\" controls loop preload=\"metadata\" playsinline></video>\n\t      \t";
            }
            out += "\n\t\t\t\t</td>\n\t      <td>\n\t      \t<form action=\"";
            out += ("./");
            out += "manage/changeLibraryFile/\" method=\"POST\" enctype=\"multipart/form-data\">\n\t      \t  ";
            out += ("");
            out += "\n\t      \t\t<input type=\"hidden\" name=\"productId\" value=\"";
            out += (esc(prodLib['product_id']));
            out += "\">\n\t      \t\t<input type=\"hidden\" name=\"id\" value=\"";
            out += (esc(prodLib['id']));
            out += "\">\n\n\n\t      \t\t<div class=\"input-group mt-3\">\n\t\t\t\t\t\t  <div class=\"custom-file\">\n\t\t\t\t\t\t    <input type=\"file\" class=\"custom-file-input\" id=\"newFile";
            out += (esc(prodLib['id']));
            out += "\" aria-describedby=\"newFile";
            out += (esc(prodLib['id']));
            out += "\" name=\"newFile";
            out += (esc(prodLib['id']));
            out += "\">\n\t\t\t\t\t\t    <label class=\"custom-file-label overflow-hidden\" for=\"newFile";
            out += (esc(prodLib['id']));
            out += "\">Choose file</label>\n\t\t\t\t\t\t  </div>\n\t\t\t\t\t\t  <div class=\"input-group-append\">\n\t\t\t\t\t\t    <button class=\"btn btn-sm btn-outline-success\" type=\"submit\">Change</button>\n\t\t\t\t\t\t  </div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</form>\n\n\t\t\t\t\t<div class=\"form-group row justify-content-center mt-4\">\n\t\t\t\t\t\t<form action=\"";
            out += ("./");
            out += "manage/deleteLibraryFile/";
            out += (esc(prodLib['product_id'] + '/' + prodLib['id']));
            out += "\" method=\"POST\" onsubmit=\"return confirm('Are you sure?');\">\n\t\t\t\t\t\t  ";
            out += ("");
            out += "<button type=\"submit\" class=\"btn btn-outline-danger btn-sm px-4\">Delete</button></form>\n\t\t\t\t\t</div>\n\t      </td>\n\t    </tr>\n  \t";
        }
        out += "\n  </tbody>\n</table>\n\n";
        return out;
    },
    "manage/product/new_product": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<form action=\"\" method=\"POST\" enctype=\"multipart/form-data\">\n  ";
        out += ("");
        out += "\n\t<div class=\"form-group row\">\n\t\t<div class=\"col\">\n\t\t\t<label for=\"library\" class=\"font-italic\">Media Library</label>\n\t\t\t<div class=\"input-group\">\n\t\t\t  <div class=\"custom-file\">\n\t\t\t    <input type=\"file\" multiple class=\"custom-file-input\" id=\"library\" aria-describedby=\"library\" name=\"library[]\">\n\t\t\t    <label class=\"custom-file-label overflow-hidden\" for=\"library\">Choose files</label>\n\t\t\t  </div>\n\t\t\t</div>\n\t\t</div>\n\t</div>\n\n\t<div class=\"form-group row mt-4\">\n\t\t<div class=\"col\">\n\t\t\t<label for=\"name\" class=\"font-italic\">Name</label>\n\t\t\t<input type=\"text\" class=\"form-control\" id=\"name\" name=\"name\">\n\t\t</div>\n\t</div>\n\n\t<div class=\"form-group row mt-4\">\n\t\t<div class=\"col\">\n\t\t\t<label for=\"category\" class=\"font-italic\">Category</label>\n\t\t\t<input type=\"text\" class=\"form-control\" id=\"category\" name=\"category\">\n\t\t</div>\n\t</div>\n\n\t<div class=\"form-group row mt-4\">\n\t\t<div class=\"col\">\n\t\t\t<label for=\"price\" class=\"font-italic\">Price</label>\n\t\t\t<div class=\"input-group mb-3\">\n\t\t\t  <input type=\"text\" class=\"form-control\" id=\"price\" name=\"price\">\n\t\t\t  <div class=\"input-group-append\">\n\t\t\t    <span class=\"input-group-text\">IDR</span>\n\t\t\t  </div>\n\t\t\t</div>\n\t\t</div>\n\t</div>\n\t\n\t<div class=\"form-group row mt-3\">\n\t\t<div class=\"col\">\n\t\t\t<label for=\"description\" class=\"font-italic\">Description</label>\n\t\t\t<textarea class=\"form-control\" id=\"description\" name=\"description\" rows=\"5\"></textarea>\n\t\t</div>\n\t</div>\n\n\t<button type=\"submit\" class=\"btn btn-dark float-right\">Add</button>\n</form>";
        return out;
    },
    "manage/product/searched_products": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        i = 1;
        out += "\n";
        for (const product of allProducts) {
            out += "\n  <tr>\n    <th scope=\"row\">";
            out += String(i++);
            out += "</th>\n    <td>";
            out += (esc(product['name']));
            out += "</td>\n    <td>\n    \t<a class=\"badge btn btn-outline-success p-2 mr-1\" href=\"";
            out += ("./");
            out += "manage/editProduct/";
            out += (esc(product['id']));
            out += "\">Edit</a>\n\t\t\t<form action=\"";
            out += ("./");
            out += "manage/deleteProduct/";
            out += (esc(product['id']));
            out += "\" method=\"POST\" class=\"d-inline\" onsubmit=\"return confirm('Are you sure?');\">\n\t\t\t  ";
            out += ("");
            out += "<button type=\"submit\" class=\"badge btn btn-outline-danger p-2 ml-1\">Delete</button></form>\n\t\t</td>\n  </tr>\n";
        }
        return out;
    },
    "manage/profile/change_password": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<form action=\"\" method=\"POST\">\n  ";
        out += ("");
        out += "\n  <input type=\"hidden\" name=\"id\" value=\"id\">\n  <div class=\"form-group row mt-4\">\n    <div class=\"col-4\">\n      <label for=\"old-password\">Old Password</label>\n    </div>\n    <div class=\"col-8\">\n      <input type=\"password\" class=\"form-control password\" id=\"old-password\" name=\"oldPassword\" autofocus>\n      <small class=\"form-text text-danger\">";
        out += ((errors['oldPassword'] || ""));
        out += "</small>\n    </div>\n  </div>\n\n  <div class=\"form-group row mt-4\">\n    <div class=\"col-4\">\n      <label for=\"new-password\">New Password</label>\n    </div>\n    <div class=\"col-8\">\n      <input type=\"password\" class=\"form-control password\" id=\"new-password\" name=\"newPassword\">\n      <small class=\"form-text text-danger\">";
        out += ((errors['newPassword'] || ""));
        out += "</small>\n    </div>\n  </div>\n\n  <div class=\"custom-control custom-switch\">\n    <input type=\"checkbox\" class=\"custom-control-input\" id=\"show-password\" onclick=\"toggleVisibility()\">\n    <label class=\"custom-control-label\" for=\"show-password\">Show Password</label>\n  </div>\n\n  <button type=\"submit\" class=\"btn btn-dark float-right mt-3\">Change</button>\n</form>";
        return out;
    },
    "manage/profile/edit_profile": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<form action=\"\" method=\"POST\">\n  ";
        out += ("");
        out += "\n\t<input type=\"hidden\" name=\"id\" value=\"";
        out += (esc(admin['id']));
        out += "\">\n\n\n\t<div class=\"form-group row\">\n\t\t<div class=\"col\">\n\t\t\t<label for=\"picture\" class=\"font-italic\">Profile Picture</label>\n\t\t\t<button type=\"button\" class=\"btn btn-outline-success ml-5\" data-toggle=\"modal\" data-target=\"#changePicture\">\n        Edit\n      </button>\n\t\t</div>\n\t</div>\n\n\t<div class=\"form-group row mt-4\">\n\t\t<div class=\"col\">\n\t\t\t<label for=\"full-name\" class=\"font-italic\">Full Name</label>\n\t\t\t<input type=\"text\" class=\"form-control\" id=\"full-name\" value=\"";
        out += (esc(admin['name']));
        out += "\" name=\"name\">\n\t\t</div>\n\t</div>\n\n\t<div class=\"form-group row mt-4\">\n\t\t<div class=\"col\">\n\t\t\t<label for=\"username\" class=\"font-italic\">Username</label>\n\t\t\t<input type=\"text\" class=\"form-control\" id=\"username\" value=\"";
        out += (esc(admin['username']));
        out += "\" name=\"username\">\n\t\t</div>\n\t</div>\n\n\t<div class=\"form-group row mt-4\">\n\t\t<div class=\"col\">\n\t\t\t<label for=\"description\" class=\"font-italic\">Description</label>\n\t\t\t<textarea class=\"form-control\" id=\"description\" name=\"description\" rows=\"5\">";
        out += (esc(admin['description']));
        out += "</textarea>\n\t\t</div>\n\t</div>\n\n\t<table class=\"table text-center mt-5\">\n    <thead>\n      <tr>  <th scope=\"col\" colspan=\"2\">Actions</th>  </tr>\n    </thead>\n    <tbody>\n      <tr>\n      \t<td class=\"w-50\">Add</td>\n      \t<td>";
        out += (esc(admin['addition']));
        out += "</td>\n      </tr>\n      <tr>\n      \t<td class=\"w-50\">Edit</td>\n      \t<td>";
        out += (esc(admin['edit']));
        out += "</td>\n      </tr>\n      <tr>\n      \t<td class=\"w-50\">Delete</td>\n      \t<td>";
        out += (esc(admin['deletion']));
        out += "</td>\n      </tr>\n    </tbody>\n  </table>\n\n\t<button type=\"submit\" class=\"btn btn-dark float-right mt-3\">Update</button>\n</form>\n\n\n\n<!-- Modal -->\n<div class=\"modal fade\" id=\"changePicture\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"changePictureTitle\" aria-hidden=\"true\">\n  <div class=\"modal-dialog modal-dialog-centered modal-dialog-scrollable\" role=\"document\">\n    <div class=\"modal-content\">\n      <div class=\"modal-header\">\n        <h5 class=\"modal-title\" id=\"changePictureTitle\">";
        out += (esc(admin['name']));
        out += "</h5>\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\n          <span aria-hidden=\"true\">&times;</span>\n        </button>\n      </div>\n      <div class=\"modal-body\">\n        <form action=\"";
        out += ("./");
        out += "manage/editProfilePicture\" method=\"POST\" enctype=\"multipart/form-data\">\n          ";
        out += ("");
        out += "\n          <input type=\"hidden\" name=\"id\" value=\"";
        out += (esc(admin['id']));
        out += "\">\n\n  \n          <div class=\"col-md-8 offset-md-2\">\n            <img src=\"";
        out += ("./");
        out += "public/img/profile_picture/";
        out += (esc(admin['picture']));
        out += "\" class=\"w-100\" alt=\"";
        out += (esc(admin['name']));
        out += "\">\n          </div>\n\n          <div class=\"col-md-10 offset-md-1 mt-4\">\n            <div class=\"input-group\">\n              <div class=\"custom-file\">\n                <input type=\"file\" class=\"custom-file-input\" id=\"picture\" aria-describedby=\"picture\" name=\"newPicture\">\n                <label class=\"custom-file-label overflow-hidden\" for=\"picture\">Choose files</label>\n              </div>\n            </div>\n            <button type=\"submit\" class=\"btn btn-dark float-right my-5\">Save changes</button>\n          </div>\n        </form>\n      </div>\n    </div>\n  </div>\n</div>";
        return out;
    },
    "templates/header": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "    <nav class=\"navbar navbar-expand-lg navbar-dark bg-dark\">\n      <div class=\"container\">\n        <a class=\"navbar-brand pt-0\" href=\"#\">";
        out += (esc("FD"));
        out += "</a>\n        <button class=\"navbar-toggler\" type=\"button\" data-toggle=\"collapse\" data-target=\"#navbarNav\" aria-controls=\"navbarNav\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n          <span class=\"navbar-toggler-icon\"></span>\n        </button>\n        <div class=\"collapse navbar-collapse\" id=\"navbarNav\">\n          <ul class=\"navbar-nav\">\n            <li class=\"nav-item\">\n              <a class=\"nav-link\" href=\"";
        out += ("./");
        out += "\">Home</a>\n            </li>\n            <li class=\"nav-item\">\n              <a class=\"nav-link\" href=\"";
        out += ("./");
        out += "contact\">Contact</a>\n            </li>\n\n            ";
        if (loggedIn == true) {
            out += "\n              <li class=\"nav-item active\">\n                <a class=\"nav-link\" href=\"";
            out += ("./");
            out += "manage\">Manage</a>\n              </li>\n            ";
        }
        out += "\n          </ul>\n\n          ";
        if (loggedIn != true) {
            out += "\n            <a class=\"btn btn-sm btn-outline-secondary px-3 ml-md-auto\" href=\"";
            out += ("./");
            out += "login\">Log in</a>\n          ";
        }
        else {
            out += "\n            <div class=\"btn-group ml-md-auto d-none d-lg-block w-4\">\n              <a role=\"button\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\n                <img class=\"rounded-circle nav-pp\" src=\"";
            out += ("./");
            out += "public/img/profile_picture/";
            out += (esc(admin['picture']));
            out += "\" alt=\"";
            out += (esc(admin['name']));
            out += "\">\n              </a>\n              <div class=\"dropdown-menu dropdown-menu-right\">\n                <h6 class=\"text-center mt-1\">Bye, ";
            out += (esc(admin.name.split(' ')[0]));
            out += "</h6>\n                <form action=\"";
            out += ("./");
            out += "login/logout\" method=\"POST\" class=\"d-inline\">\n                  ";
            out += ("");
            out += "<button type=\"submit\" class=\"btn btn-sm btn-outline-secondary mt-1 mb-2 ml-30\">Log out</button></form>\n              </div>\n            </div>\n            <form action=\"";
            out += ("./");
            out += "login/logout\" method=\"POST\" class=\"d-inline\">\n              ";
            out += ("");
            out += "<button type=\"submit\" class=\"btn btn-sm btn-outline-secondary w-25 d-block d-lg-none d-xl-none\">Log out</button></form>\n          ";
        }
        out += "\n        </div>\n      </div>\n    </nav>\n\n    <div class=\"container mt-3 mb-5\" id=\"great-container\">\n      <div class=\"spinner-overlay\">\n        <div class=\"d-flex justify-content-center\">\n          <div class=\"spinner-border\" style=\"width: 3rem; height: 3rem;\" role=\"status\">\n            <span class=\"sr-only\">Loading...</span>\n          </div>\n        </div>\n      </div>";
        return out;
    },
    "templates/manage/header": function (ctx) {
        let out = "";
        let i = 1;
        const { title, admin, loggedIn, sessionId, status, errors, allProducts, productsFirstFile, product, productLibrary, contact, allAdmins, visitedAdmin } = ctx;
        out += "<div class=\"wrapper\">\n  <!-- Sidebar -->\n  <div class=\"sidebar-wrapper bg-light border-right text-center\">\n    <div class=\"heading bg-light sticky-top\">Admin Panel</div>\n\n    <div class=\"list-group list-group-flush mb-5\">\n      <div>\n        <p class=\"title mt-0\">Product</p>\n\n        <a class=\"list-group-item list-group-item-action d-none\" href=\"";
        out += ("./");
        out += "manage\">New Product</a>\n        <a class=\"list-group-item list-group-item-action d-none\" href=\"";
        out += ("./");
        out += "manage/editAllProducts\">Edit Products</a>\n      </div>\n      \n      <div>\n        <p class=\"title\">Contact</p>\n\n        <a class=\"list-group-item list-group-item-action d-none\" href=\"";
        out += ("./");
        out += "manage/editContact\">Edit Contact</a>\n      </div>\n\n      <div>\n        <p class=\"title\">Profile</p>\n\n        <a class=\"list-group-item list-group-item-action d-none\" href=\"";
        out += ("./");
        out += "manage/editProfile\">Edit Profile</a>\n        <a class=\"list-group-item list-group-item-action d-none\" href=\"";
        out += ("./");
        out += "manage/changePassword\">Change Password</a>\n      </div>\n\n      <div>\n        <p class=\"title\">Admin</p>\n\n        <a class=\"list-group-item list-group-item-action d-none\" href=\"";
        out += ("./");
        out += "manage/viewAllAdmins\">View Admins</a>\n        <a class=\"list-group-item list-group-item-action d-none\" href=\"";
        out += ("./");
        out += "manage/newAdmin\">New Admin</a>\n      </div>\n      \n      <div>\n        <p class=\"title\">Account</p>\n\n        <a class=\"list-group-item list-group-item-action d-none\" href=\"";
        out += ("./");
        out += "manage/deleteAccount\">Delete Account</a>\n      </div>\n    </div>\n  </div>\n\n  <!-- Page Content -->\n  <div class=\"content-wrapper\">\n    <!-- navbar-expand-lg -->\n    <nav class=\"navbar navbar-light bg-light border-bottom\">\n      <button class=\"navbar-toggler\" id=\"menu-toggle\">\n        <span class=\"navbar-toggler-icon\"></span>\n      </button>\n    </nav>\n\n    <div class=\"content container-fluid\">\n      <div class=\"col-lg-9 mt-3\" id=\"manage-container\">\n        ";
        if (status) {
            out += "\n          <div class=\"alert alert-warning text-center pb-2 mb-5\" role=\"alert\">\n            ";
            out += (status);
            out += "\n          </div>\n        ";
        }
        return out;
    }
};
