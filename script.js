const imgs = document.querySelector(".photo");

imgs.addEventListener("mouseenter", () => {
  imgs.style.transform = "scale(1.2)";
});

imgs.addEventListener("mouseleave", () => {
  imgs.style.transform = "scale(1)";
});

const images = document.querySelectorAll(".myImage");

  images.forEach((images) => {
  images.addEventListener("mouseenter", () => {
    images.style.transform = "scale(1.2)";
  });

  images.addEventListener("mouseleave", () => {
    images.style.transform = "scale(1)";
  });
});

const buttons = document.querySelectorAll(".btn");

buttons.forEach((button) => {
  button.addEventListener("mouseenter", () => {
    button.style.transform = "scale(1.2)";
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "scale(1)";
  });
});