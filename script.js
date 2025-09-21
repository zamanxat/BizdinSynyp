// Typewriter effect for title
const title = "Біздің Сынып";
let i = 0;
function typeWriter() {
  if (i < title.length) {
    document.querySelector(".title").innerHTML += title.charAt(i);
    i++;
    setTimeout(typeWriter, 120);
  }
}
typeWriter();

// Scroll-down button
document.querySelector(".scroll-down").addEventListener("click", () => {
  document.getElementById("photos").scrollIntoView({ behavior: "smooth" });
});
