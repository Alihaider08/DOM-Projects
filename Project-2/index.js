var con =document.querySelector("#container")
var love =document.querySelector("i")


con.addEventListener("dblclick",function(){
    love.style.transition="transform ease 0.5s" ;

    love.style.transform=" translate(-50%,-50%) scale(1.5)"
    love.style.opacity=0.8

        setTimeout(function(){
            love.style.transform=" translate(-50%,-50%) scale(0)"
           love.style.opacity=0;

    },1000)

    

})