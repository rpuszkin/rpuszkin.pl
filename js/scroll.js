function scrollIt(targetId, speed) {
  let destination;
  let duration;
  const targetElement = document.getElementById(targetId);
  if (targetElement) {
    destination = targetElement.offsetTop;
  }
  duration = (destination / speed) * 1000;
  const loader = document.getElementById("loader");
  const skipAnimationBtn = document.getElementById("skip-animation-btn");
  const hideScrollbar = () => {
    document.body.style.overflowY = "hidden";
  };
  const showScrollbar = () => (document.body.style.overflowY = "scroll");
  const showScrollLoader = () => {
    window.appState.scroll.isScrolling = true;
    loader.classList.remove("invisible");
    if (duration > 4000) skipAnimationBtn.classList.remove("invisible");
    hideScrollbar();
  };
  const hideScrollLoader = () => {
    window.appState.scroll.isScrolling = false;
    loader.classList.add("invisible");
    skipAnimationBtn.classList.add("invisible");
    if (!window.appState.scroll.skipScrolling) showScrollbar();
    return;
  };
  return new Promise((resolve, reject) => {
    function attemptScroll(attemptsLeft) {
      setTimeout(() => {
        showScrollLoader();

        window.appState.scroll.stopScrollNow = false;
        var target = document.getElementById(targetId);

        if (!target) {
          if (attemptsLeft > 0) {
            setTimeout(() => attemptScroll(attemptsLeft - 1), 100);
            return;
          }
          reject(
            "scrollIt: Target sekcja docelowa: " +
              targetId +
              " nie została znaleziona",
          );
          return;
        }
        requestAnimationFrame(() => {
          var targetPosition =
            target.getBoundingClientRect().top + window.pageYOffset;
          var startPosition = window.pageYOffset;
          var startTime = null;
          function scrollToTarget(currentTime) {
            if (window.appState.scroll.stopScrollNow) {
              resolve();
              hideScrollLoader();
              return;
            }
            if (startTime === null) startTime = currentTime;
            var timeElapsed = currentTime - startTime;
            var run = easeInOutQuad(Math.min(1, timeElapsed / duration));
            var scrollPosition =
              startPosition + (targetPosition - startPosition) * run;
            window.scrollTo({
              top: scrollPosition,
              behavior: "auto",
            });
            if (timeElapsed < duration) {
              requestAnimationFrame(scrollToTarget);
            } else {
              resolve();
              hideScrollLoader();
            }
          }
          requestAnimationFrame(scrollToTarget);
        });
      }, 50);
    }
    function easeInOutQuad(t) {
      return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }
    attemptScroll(5);
  });
}

function skipScrolling() {
  window.appState.scroll.skipScrolling = true;
  window.appState.scroll.stopScrollNow = true;
  setTimeout(() => {
    window.appState.scroll.stopScrollNow = false;
    window.appState.scroll.skipScrolling = false;
  }, 400);
  scrollIt(window.appState.subOk, 1150).then(() => {
    window.appState.scroll.skipScrolling = false;
  });
}
