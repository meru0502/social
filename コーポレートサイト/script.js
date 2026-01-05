
function doWhenIntersect(entries, observer) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // activeクラスを付けてアニメーション開始
      entry.target.classList.add("active");

      // 1回だけアニメーション、監視解除
      observer.unobserve(entry.target);
    }
  });
}

// オプション（rootMarginで判定タイミングを調整できる）
const options = {
  root: null, // 画面（ビューポート）を基準
  rootMargin: "0px 0px -10% 0px", // 下に10%入ったら発動
  threshold: 0.25 // ちょっとでも見えたら発火
};

// IntersectionObserverを作成
const observer = new IntersectionObserver(doWhenIntersect, options);

// .fadein要素を全部監視
document.querySelectorAll(".fadein").forEach(el => observer.observe(el));





  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");
  const overlay = document.getElementById("overlay");

  

    // クリックイベント
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("show");
      nav.classList.toggle("show");
      overlay.classList.toggle("show");
    });

    // ナビリンククリックで閉じる
    const navLinks = nav.querySelectorAll("a");
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("show");
        nav.classList.remove("show");
        overlay.classList.remove("show");
      });
    });
  


   

  


  

  

