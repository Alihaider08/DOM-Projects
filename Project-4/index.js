let elems = document.querySelectorAll(".elem");
elems.forEach(function(val){
    val.addEventListener("mouseenter",function(){
        val.childNodes[3].style.opacity = 1;
    });
    val.addEventListener("mouseleave",function(){
        val.childNodes[3].style.opacity = 0;
    });
    val.addEventListener("mousemove",function(dets){
        val.childNodes[3].style.left = dets.x - val.getBoundingClientRect().left + "px";
        val.childNodes[3].style.top = dets.y - val.getBoundingClientRect().top + "px";
    });
});
