import "./navigation.js";

// Animated Statistics Counters

const counters = document.querySelectorAll(".stat-number");
const statsSection = document.querySelector(".stats-section");

let countersStarted = false;

// Animate a single counter
function animateCounter(counter) {
  const target = Number(counter.getAttribute("data-count"));

  if (!Number.isFinite(target) || target < 0) {
    return;
  }

  let current = 0;

  const step = Math.max(1, Math.ceil(target / 60));

  const interval = setInterval(function () {
    current += step;

    if (current >= target) {
      current = target;
      clearInterval(interval);
    }

    counter.textContent = current + "+";
  }, 25);
}

// Start all counters
function animateCounters() {
  counters.forEach(function (counter) {
    animateCounter(counter);
  });
}

// Observe the statistics section
if (statsSection && counters.length > 0) {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;

          animateCounters();

          observer.unobserve(statsSection);
        }
      });
    },
    {
      threshold: 0.3
    }
  );

  observer.observe(statsSection);
}