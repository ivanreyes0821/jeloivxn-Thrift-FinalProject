// shop page: search, filter and sort
const list = document.getElementById("item-list");
const searchBox = document.getElementById("search");
const catSelect = document.getElementById("category");
const condSelect = document.getElementById("condition");
const priceSelect = document.getElementById("maxprice");
const sortSelect = document.getElementById("sort");
const countText = document.getElementById("result-count");

function showItems() {
  let text = searchBox.value.toLowerCase();
  let cat = catSelect.value;
  let cond = condSelect.value;
  let max = Number(priceSelect.value);

  let result = items.filter(function (item) {
    if (text !== "" && item.name.toLowerCase().indexOf(text) === -1) return false;
    if (cat !== "All" && item.category !== cat) return false;
    if (cond !== "All" && item.condition !== cond) return false;
    if (max !== 0 && item.price > max) return false;
    return true;
  });

  if (sortSelect.value === "low") result.sort(function (a, b) { return a.price - b.price; });
  if (sortSelect.value === "high") result.sort(function (a, b) { return b.price - a.price; });
  if (sortSelect.value === "name") result.sort(function (a, b) { return a.name.localeCompare(b.name); });

  list.innerHTML = "";
  if (result.length === 0) {
    list.innerHTML = '<p class="text-center">No items found. Try changing your search or filters.</p>';
  }
  for (let i = 0; i < result.length; i++) {
    let it = result[i];
    list.innerHTML +=
      '<div class="col-12 col-sm-6 col-lg-4 mb-4"><div class="card item-card h-100">' +
      '<img src="' + it.img + '" class="card-img-top" alt="Photo of ' + it.name + '">' +
      '<div class="card-body">' +
      '<h3 class="card-title h5">' + it.name + '</h3>' +
      '<p class="price">&#8369;' + it.price + '</p>' +
      '<p><span class="badge-cond">' + it.condition + '</span> &nbsp; Size: ' + it.size + '</p>' +
      '<p>Category: ' + it.category + '</p>' +
      '<a href="item.html?id=' + it.id + '" class="btn btn-success">View details</a>' +
      '</div></div></div>';
  }
  countText.textContent = "Showing " + result.length + " of " + items.length + " items";
}

searchBox.addEventListener("input", showItems);
catSelect.addEventListener("change", showItems);
condSelect.addEventListener("change", showItems);
priceSelect.addEventListener("change", showItems);
sortSelect.addEventListener("change", showItems);
document.getElementById("reset").addEventListener("click", function () {
  searchBox.value = ""; catSelect.value = "All"; condSelect.value = "All";
  priceSelect.value = "0"; sortSelect.value = "none"; showItems();
});
// if we came from a category link on the home page, pick that category
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get("category")) { catSelect.value = urlParams.get("category"); }
showItems();
