export async function renderTime(container){
 container.innerHTML = `
    <h1>Server Time </h1>
    <p>UTC: <span id="utc"></span></p>
    <p>Local: <span id="local"></span></p>
    <p>Unix: <span id="unix"></span></p>
    <p>Timezone: <span id="timezone"></span></p>
    <button id="timeType">Switch Time Display</button>
 `;

 let militarytime = false;
  document.getElementById("timeType").addEventListener('click', () => {
    militarytime = !militarytime; 
    loadTime();
  });

 async function loadTime() {
    const res = await fetch("http://localhost:5000/time");
    const data = await res.json();
    document.getElementById("utc").textContent = formatTime(data.utc, true, militarytime);
    document.getElementById("local").textContent = formatTime(data.local,false,militarytime);
    document.getElementById("unix").textContent = data.unix;
    document.getElementById("timezone").textContent = data.timezone;
 
 }

  
 loadTime();
 setInterval(loadTime, 1000);
}


function formatTime(timeString, useUTC = false, militarytime) {
  const date = new Date(timeString);

   let hours = useUTC ? date.getUTCHours() : date.getHours();
  const minutes = useUTC ? date.getUTCMinutes() : date.getMinutes();
  const day = useUTC ? date.getUTCDate() : date.getDate();
  const month = (useUTC ? date.getUTCMonth() : date.getMonth());
  const year = useUTC ? date.getUTCFullYear() : date.getFullYear();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  if(militarytime == false){
       hours = hours % 12 || 12;
  }
  const monthName = date.toLocaleString('default', { month: 'long', timeZone: useUTC ? 'UTC' : undefined });

  return `${hours}:${minutes.toString().padStart(2,'0')} ${ampm} ${monthName} ${getOrdinal(day)} ${year}`;
}

 function getOrdinal(n){
  const s=["th","st","nd","rd"];
  const v = n%100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
 }

