const timeNow = document.getElementById("clock");

setInterval(()=>{
    const now = new Date();

    const hours = now.getHours();
     const minutes = now.getMinutes();
      const seconds = now.getSeconds();
timeNow.innerText = `${hours}:${minutes}:${seconds}`;
} ,1000);


