/*
  動態效果說明：
  1. 技能圓形在捲動到技能區時會慢慢播放動畫。
  2. 百分比數字會由 0 遞增到設定值。
  3. 此 JS 動態效果可作為作業加分參考。
*/

const circles = document.querySelectorAll(".circle");
const skillSection = document.querySelector("#skills");
let hasAnimated = false;

function animateValue(element, start, end, duration) {
  let startTime = null;

  function updateValue(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const current = Math.floor(progress * (end - start) + start);
    element.textContent = current + "%";

    if (progress < 1) {
      requestAnimationFrame(updateValue);
    }
  }

  requestAnimationFrame(updateValue);
}

function animateCircles() {
  circles.forEach((circle, index) => {
    const progressCircle = circle.querySelector(".progress");
    const text = circle.querySelector("span");
    const percent = Number(circle.dataset.percent);

    const radius = 48;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;

    progressCircle.style.strokeDasharray = circumference;
    progressCircle.style.strokeDashoffset = circumference;

    setTimeout(() => {
      progressCircle.style.strokeDashoffset = offset;
      animateValue(text, 0, percent, 1600);
    }, index * 150);
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !hasAnimated) {
        animateCircles();
        hasAnimated = true;
      }
    });
  },
  { threshold: 0.3 }
);

if (skillSection) {
  observer.observe(skillSection);
}