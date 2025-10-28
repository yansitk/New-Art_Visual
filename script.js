// Simple slides: each has an image, title, and text
const slides = [
  {
    img: "https://miro.medium.com/v2/resize:fit:1400/1*AqjcJtzxZLXViPQcAobmYA.jpeg",
    title: "Whiterun",
    desc: "JostWhiterun is the capital of Whiterun Hold, in the center of Skyrim, and the commercial heart of the region, with a feel of a smaller Nord village.ko"
  },
  {
    img: "https://w0.peakpx.com/wallpaper/872/233/HD-wallpaper-solitude-skyrim-landscape-screenshot.jpg",
    title: "Solitude",
    desc: "Solitude is a major city on Skyrim's northwest coast, the capital of Haafingar and the largest city, built on a natural arch.k"
  },
  {
    img: "https://oyster.ignimgs.com/mediawiki/apis.ign.com/the-elder-scrolls-5-skyrim/b/be/Sky_Winterhold.jpg",
    title: "Winterhold",
    desc: "Winterhold is a former major city which is located in northern Skyrim. It is the capital city of the hold of the same name."
  }
];

let i = 0;
const imgEl = document.getElementById("photo");
const titleEl = document.getElementById("title");
const descEl = document.getElementById("desc");
const nextBtn = document.getElementById("nextBtn");

function showSlide(index) {
  const s = slides[index];
  imgEl.src = s.img;
  titleEl.textContent = s.title;
  descEl.textContent = s.desc;
}

nextBtn.addEventListener("click", () => {
  i = (i + 1) % slides.length;
  showSlide(i);
});

// initial
showSlide(i);
