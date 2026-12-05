// impact calculator (sustainability page)
// the numbers are rough estimates only, from articles i read
const saved = { shirt: 2.5, jeans: 33, shoes: 14, bag: 10, book: 1 };
const water = { shirt: 2700, jeans: 7500, shoes: 8000, bag: 3000, book: 100 };

document.getElementById("calc-btn").addEventListener("click", function () {
  let totalCO2 = 0, totalWater = 0, count = 0;
  for (let key in saved) {
    let n = Number(document.getElementById("n-" + key).value);
    if (n < 0 || isNaN(n)) n = 0;
    totalCO2 += n * saved[key];
    totalWater += n * water[key];
    count += n;
  }
  document.getElementById("calc-result").innerHTML =
    "By buying " + count + " pre-loved item(s) you could save about <strong>" + totalCO2.toFixed(1) +
    " kg of CO2</strong> and <strong>" + totalWater.toLocaleString() + " liters of water</strong>. Nice!";
});
