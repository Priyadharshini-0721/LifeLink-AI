function animate(id,end){

let value=0;

let speed=end/100;

let counter=setInterval(()=>{

value+=speed;

if(value>=end){

value=end;

clearInterval(counter);

}

document.getElementById(id).innerHTML=Math.floor(value).toLocaleString()+"+";

},20);

}

animate("donors",250000);

animate("hospitals",1500);

animate("saved",980000);