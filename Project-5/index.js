let arr = [
  {
    dp: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=60",
    story: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=60"
  },
  {
    dp: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80",
    story: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=500&q=60"
  },
  {
    dp: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80",
    story: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=60"
  },
  {
    dp: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=500&q=60",
    story: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80"
  }
];

let clutter = "";

arr.forEach(function(elem, idx){
  clutter += `<div class="story">
    <img id="${idx}" src="${elem.dp}" alt="">
  </div>`;
});

document.querySelector("#stories").innerHTML = clutter;

document.querySelector("#stories").addEventListener("click", function(dets){
  document.querySelector("#fullscreen").style.display = "block";
  document.querySelector("#fullscreen").style.backgroundImage = `url(${arr[dets.target.id].story})`;
  setTimeout(function(){
    document.querySelector("#fullscreen").style.display = "none";
  }, 3000);
});
