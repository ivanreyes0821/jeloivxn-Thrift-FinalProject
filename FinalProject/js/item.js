// item detail page. the id comes from the link, like item.html?id=3
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));
const box = document.getElementById("detail");
let found = null;
for (let i = 0; i < items.length; i++) { if (items[i].id === id) found = items[i]; }

if (found === null) {
  box.innerHTML = '<p>Sorry, we could not find that item. <a href="shop.html">Go back to the shop</a>.</p>';
} else {
  document.title = found.name + " - JELOIVXN THRIFT";
  box.innerHTML =
    '<div class="row">' +
    '<div class="col-md-6 mb-3"><img src="' + found.img + '" class="img-fluid" alt="Photo of ' + found.name + '"></div>' +
    '<div class="col-md-6">' +
    '<h1>' + found.name + '</h1>' +
    '<p class="price">&#8369;' + found.price + '</p>' +
    '<ul><li>Condition: ' + found.condition + '</li><li>Size: ' + found.size + '</li><li>Category: ' + found.category + '</li></ul>' +
    '<p>' + found.desc + '</p>' +
    '<div class="tip-box"><h2 class="h5">Seller contact</h2>' +
    '<p>Name: ' + found.seller + '<br>Phone: ' + found.phone + '<br>Email: <a href="mailto:' + found.email + '">' + found.email + '</a><br>Location: ' + found.location + '</p></div>' +
    '<p><small>Tip: meet in a public place and check the item first. See the <a href="safety.html">safety tips</a>.</small></p>' +
    '<a href="shop.html" class="btn btn-outline-success">&laquo; Back to shop</a>' +
    '</div></div>';
}
