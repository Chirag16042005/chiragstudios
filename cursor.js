document.addEventListener("DOMContentLoaded", () => {
  const cursor = document.querySelector(".cursor-sphere");
  if (!cursor) return;

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
    requestAnimationFrame(animateCursor);
  }

  document.addEventListener("mousemove", e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.opacity = "1";
  });

  document.addEventListener("mousedown", () => {
    cursor.style.transform += " scale(0.9)";
  });
  document.addEventListener("mouseup", () => {
    cursor.style.transform = cursor.style.transform.replace(" scale(0.9)", "");
  });

  document.querySelectorAll("a, button, .project-card, .btn").forEach(el => {
    el.addEventListener("mouseenter", () => {
      cursor.style.width = "40px";
      cursor.style.height = "40px";
      cursor.style.background = "radial-gradient(circle at 30% 30%, rgba(10, 10, 10, 0.9), rgba(0, 0, 0, 0.4))";
      cursor.style.boxShadow = "0 0 15px rgba(0, 0, 0, 0.3), inset 0 0 25px rgba(0, 0, 0, 0.3)";
    });
    el.addEventListener("mouseleave", () => {
      cursor.style.width = "45px";
      cursor.style.height = "45px";
      cursor.style.background = "radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.15))";
      cursor.style.boxShadow = "0 0 15px rgba(255, 255, 255, 0.2), inset 0 0 25px rgba(255, 255, 255, 0.1)";
    });
  });

  animateCursor();
});
