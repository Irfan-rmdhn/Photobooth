const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const photo = document.getElementById("photo");

const startBtn = document.getElementById("start");
const captureBtn = document.getElementById("capture");
const stopBtn = document.getElementById("stop");

let stream = null;

startBtn.onclick = async () => {

    try{

        stream = await navigator.mediaDevices.getUserMedia({
            video:true,
            audio:false
        });

        video.srcObject = stream;

    }catch(err){

        alert("Kamera tidak bisa diakses");
        console.log(err);

    }

}

captureBtn.onclick = ()=>{

    if(!stream){
        alert("Buka kamera dulu!");
        return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    
    ctx.drawImage(video,0,0);
    
    photo.src = canvas.toDataURL("image/png");
    
}

stopBtn.onclick = ()=>{
    
    if(stream){
        
        stream.getTracks().forEach(track=>track.stop());
        
        video.srcObject = null;
        
    }
    
}
    canvas.addEventListener('mousemove',(e)=>{
        console.log("pler");
    })