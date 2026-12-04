// ハンバーガーメニュー
const menuBtn = document.querySelector(".menu_btn");
const headerNav = document.querySelector("#header_nav");

menuBtn.addEventListener("click", () => {
  headerNav.classList.toggle("isOpen");
  menuBtn.classList.toggle("isOpen");
});

// スライド
// スライダーをすべて取得
const sliders = document.querySelectorAll(".slider");

sliders.forEach((slider) => {
  const sliderTrack = slider.querySelector(".slider_track");
  const prevBtn = slider.querySelector(".slider_prev");
  const nextBtn = slider.querySelector(".slider_next");

  // 元の画像を取得
  const slides = Array.from(sliderTrack.querySelectorAll("img"));
  const slideCount = slides.length;

  // 最初の画像を最後に複製
  const firstClone = slides[0].cloneNode(true);
  sliderTrack.appendChild(firstClone);

  // 現在の画像番号
  let currentIndex = 0;
  let isMoving = false;

  // 画像を移動する
  function showSlide() {
    if (isMoving) return;

    isMoving = true;
    sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  // 次の画像へ
  nextBtn.addEventListener("click", () => {
    currentIndex++;
    showSlide();
  });

  // 前の画像へ
  prevBtn.addEventListener("click", () => {
    if (currentIndex === 0) {
      sliderTrack.style.transition = "none";
      currentIndex = slideCount;
      sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;

      sliderTrack.offsetHeight;
      sliderTrack.style.transition = "transform 0.5s ease";
    }

    currentIndex--;
    showSlide();
  });

  // アニメーション終了後
  sliderTrack.addEventListener("transitionend", () => {
    if (currentIndex === slideCount) {
      sliderTrack.style.transition = "none";
      currentIndex = 0;
      sliderTrack.style.transform = "translateX(0)";

      sliderTrack.offsetHeight;
      sliderTrack.style.transition = "transform 0.5s ease";
    }

    isMoving = false;
  });
});
