let fire = document.querySelector('.fire');
let missed = document.querySelector('.missed');
let count = document.querySelector('.count strong');
let counter =0;

document.body.addEventListener('click', playShot);

function playShot(e){
    let el = e.target;
    
    if(el.classList.contains('table_drink')){
    fire.stop();
    fire.play();
    counter++;
    count.textContent = counter;
    el.classList.add('active');}
        if(counter===6){
        setTimeout(replay, 1000)
    }  else  if(!el.classList.contains('table_drink')) {
        missed.stop();
        missed.play();
    }   
}
function replay(){
    let activated = document.querySelectorAll('.table_drink');
    activated.forEach(function(item){
        item.classList.remove('active')
    });
    counter = 0
    count.textContent = counter;
}


 HTMLAudioElement.prototype.stop = function(){
    this.pause();
    this.currentTime = 0.0;
}