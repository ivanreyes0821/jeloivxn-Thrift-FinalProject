// no server here, so we just show a thank you message
document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  let name = document.getElementById("name").value;
  document.getElementById("form-msg").innerHTML =
    '<div class="alert alert-success" role="alert">Thank you, ' + name + '! Your message was received (demo only, nothing was really sent).</div>';
  this.reset();
});
