const boxes = document.querySelectorAll(".box");
const svgBox = document.querySelector(".svg-box");

// ==================================
// 1. BASIC TWEEN
// ==================================

let tl = gsap.timeline({
  paused: true,
  repeat: 1,
  repeatDelay: 0.5,
  yoyo: true
});

tl.to(boxes, {
  y: -80,
  rotation: 360,
  scale: 1.1,
  duration: 1,
  ease: "power2.out",
  stagger: {
    each: 0.2,
    from: "center"
  }
});


// ==================================
// 2. CONTROL METHODS
// ==================================

document.querySelector("#play").addEventListener("click", () => {
  tl.play();
});

document.querySelector("#pause").addEventListener("click", () => {
  tl.pause();
});

document.querySelector("#resume").addEventListener("click", () => {
  tl.resume();
});

document.querySelector("#reverse").addEventListener("click", () => {
  tl.reverse();
});

document.querySelector("#restart").addEventListener("click", () => {
  tl.restart();
});


// ==================================
// 3. TIMESCALE
// ==================================

document.querySelector("#faster").addEventListener("click", () => {
  tl.timeScale(2);
});

document.querySelector("#slower").addEventListener("click", () => {
  tl.timeScale(0.5);
});


// ==================================
// 4. KILL
// ==================================

document.querySelector("#kill").addEventListener("click", () => {
  tl.kill();
});


// ==================================
// 5. STAGGER
// ==================================

document.querySelector("#stagger").addEventListener("click", () => {

  gsap.set(boxes, {
    clearProps: "all"
  });

  gsap.fromTo(boxes,
    { y: 100, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: {
        amount: 3,
        from: "center"
      },
      ease: "elastic.in"
    }
  );

});


// ==================================
// 6. FROM
// ==================================

document.querySelector("#from").addEventListener("click", () => {

  gsap.from(boxes, {
    x: -200,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
  });

});


// ==================================
// 7. RESET
// ==================================

document.querySelector("#reset").addEventListener("click", () => {

  tl.pause(0);
  tl.timeScale(1);

  gsap.set(boxes, {
    clearProps: "all"
  });

});


// ==================================
// 8. OVERWRITE
// ==================================

boxes.forEach((box) => {

  box.addEventListener("click", () => {

    gsap.to(box, {
      x: 100,
      duration: 1,
      overwrite: "auto"
    });

  });

});


// ==================================
// 9. HOVER INTERACTION
// ==================================

boxes.forEach((box) => {

  let animation = gsap.timeline({
    paused: true
  });

  animation.to(box, {
    scale: 1.2,
    duration: 0.3,
    ease: "power2.out"
  });

  box.animation = animation;

  box.addEventListener("mouseenter", () => {
    box.animation.timeScale(1).play();
  });

  box.addEventListener("mouseleave", () => {
    box.animation.timeScale(2).reverse();
  });

});


// ==================================
// 10. SVG ATTRIBUTES
// ==================================

gsap.to(svgBox, {
  duration: 2,
  attr: {
    rx: 50,
    width: 80,
    height: 80
  },
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});