var isStatus= document.querySelector("h5");


var btn=document.querySelector("#add");
//  var remove=document.querySelector("#remove");


var check=0;
btn.addEventListener("click",function(){

    if(check==0){

        isStatus.innerHTML="Friends";
        isStatus.style.color="green";
        check=1;
        btn.innerHTML="Remove Friend"
    }

    else{
            isStatus.innerHTML="Strangers";
        isStatus.style.color="red";
        check=0;
         btn.innerHTML="Add Friend"
    }
 })
// remove.addEventListener("click",function(){
//     isStatus.innerHTML="Strangers";
//     isStatus.style.color="red";
//  })

