let index=0;
const sliderInner=document.querySelector('.slider-inner');
const cardWidth=285;//card width + gap
function updateslider(){
    sliderInner.style.transform=`translateX(${-index*cardWidth}px)`;
}
function nextslide(){
    if(index<sliderInner.children.length-1){
        index++;
        updateslider();}
    }
    
function prevslide(){
    if(index>0){
        index--;
        updateslider();}    
}

//Auto slide
setInterval(()=>{
    if(index<sliderInner.children.length-1){
        index++;
    } else{
        index=0;
    }
    updateslider();
},2600);
