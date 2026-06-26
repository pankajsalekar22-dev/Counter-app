let Databtn = document.querySelector(".Data");
let AdBtn_add = document.querySelector(".AdBtn");
let subtn_sub = document.querySelector(".subtn");
let Reset_btn = document.querySelector(".Reset")
let count = 0; 
Databtn.value = count;
AdBtn_add.addEventListener('click',() => {
count++;
  Databtn.value = count;

   if (count % 2 === 0) {
    Databtn.style.backgroundColor = "hsl(147, 78%, 46%)"; // even
  } else {
    Databtn.style.backgroundColor = "#9b8e18"; // odd
  }

});

subtn_sub.addEventListener('click',() => {
if (count > 0) {
   count--; 
}
 Databtn.value = count;
 if (count % 2 === 0) {
    Databtn.style.backgroundColor = "red";
  } else {
    Databtn.style.backgroundColor = "matlight";
  }


});


Reset_btn.addEventListener ('click',()=>{
    count = 0;
  Databtn.value = count;
})