// rekenmachine
var x = document.getElementById('a')
var y = document.getElementById('b')
document.getElementById('go').onclick = function () {
  var a = parseFloat(x.value)
  var b = parseFloat(y.value)
  var o = document.getElementById('op').value
  var r
  if (o == '+') r = a + b
  if (o == '-') r = a - b
  if (o == '*') r = a * b
  if (o == '/') r = a / b   // TODO delen door nul?
  document.getElementById('out').textContent = r
}
