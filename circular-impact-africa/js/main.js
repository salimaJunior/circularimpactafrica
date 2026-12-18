// Shared behaviour: mobile menu and the enquiry form. Page content now lives in each .html file.
var CONFIG = { email: "info@circularimpact.africa" }; // replace with the official enquiry email

var menu = document.getElementById("menu");
var nav = document.getElementById("nav");
menu.addEventListener("click", function () {
  var open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
});

var form = document.getElementById("enq");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var g = function (id) { return document.getElementById(id).value; };
    var body = "Name: " + g("f1") + "\nOrganisation: " + g("f2") + "\nEmail: " + g("f3") +
      "\nTelephone: " + g("f4") + "\nCountry: " + g("f5") + "\nArea of interest: " + g("f6") + "\n\n" + g("f7");
    window.location.href = "mailto:" + CONFIG.email + "?subject=" +
      encodeURIComponent("Website enquiry: " + g("f6")) + "&body=" + encodeURIComponent(body);
    document.getElementById("status").textContent = "Opening your email app to send the enquiry.";
  });
}
