var menuToggle = document.querySelector(".menu-toggle");
var navigation = document.querySelector("#primary-navigation");

menuToggle.addEventListener("click", function () {
    navigation.classList.toggle("open");
    var isOpen = navigation.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

var navLinks = document.querySelectorAll("#primary-navigation a");
for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function () {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
}