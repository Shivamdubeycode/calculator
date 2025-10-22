
function press(val){
    document.querySelector("input").value +=val;
}

function clearDisplay(){
    document.querySelector("input").value="";
}

function calculate(){
  try {
    let expression=document.querySelector("input").value;
    const result=math.evaluate(expression);
    document.querySelector("input").value=result
  } 
  catch (e) {
    document.querySelector("input").value="Error !"
   }
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}

window.addEventListener("keydown",function(dets){
    const display=document.querySelector("input")
    if (dets.key=="Backspace"){
        dets.preventDefault();
       display.value=display.value.slice(0,-1);
    }
    else if(dets.key=="Enter"){
        dets.preventDefault();
        calculate()
    }
    else if(/[\d+\-*/().]/.test(dets.key)){
    

        display.value+=dets.key
    }

    
    
       
})

function backspace(){
     document.querySelector("input").value=document.querySelector("input").value.slice(0,-1);
}

