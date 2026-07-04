function updateclock() {
    const now = new Date();
    const d = now.getDate();
    const m = now.getMonth();
    const y = now.getFullYear(); 
    const hour = now.getHours();
    const min = now.getMinutes();
    const second = now.getSeconds();
    const clockModel = `${hour}:${min}:${second}`;
     const dateModel = `${d}:${m}:${y}`;
    document.getElementById("clock").textContent = clockModel;
     document.getElementById("date").textContent = dateModel;
}
updateclock();
setInterval(updateclock,1000);