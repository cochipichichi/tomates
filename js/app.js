
// Datos de guía por etapa
const GUIA = [
  { etapa: "Plántula", icon:"🌱", dosis:"¼ cdta / 4 L", frecuencia:"cada 10–14 días", tips:"Riega primero con agua limpia. 5–6 h de sol." },
  { etapa: "Crecimiento", icon:"🌿", dosis:"½ cdta / 4 L", frecuencia:"cada 10 días", tips:"Buena aireación y tutor." },
  { etapa: "Floración", icon:"🌸", dosis:"1 cdta / 4 L", frecuencia:"cada 7–10 días", tips:"El K es clave para cuaje." },
  { etapa: "Fructificación", icon:"🍅", dosis:"1 cdta / 4 L", frecuencia:"cada 10 días", tips:"Suspender 2–3 semanas antes de cosecha." }
];

function renderTabla(){
  const tbody = document.getElementById('tbody');
  tbody.innerHTML = GUIA.map(g => `
    <tr>
      <td>${g.icon} ${g.etapa}</td>
      <td>${g.dosis}</td>
      <td>${g.frecuencia}</td>
      <td>${g.tips}</td>
    </tr>`).join('');
}

function calcDosis(){
  // gramos aproximados por cucharadita (nivelada)
  const gPorCdta = 5;
  const litros = parseFloat(document.getElementById('litros').value||"4");
  const mult = litros/4.0;
  const etapa = document.getElementById('etapa').value;
  let base;
  if(etapa==="plantula") base = 1;      // 1 g (¼ cdta ≈ 1 g)
  if(etapa==="crecimiento") base = 2.5; // ½ cdta ≈ 2.5 g
  if(etapa==="floracion" || etapa==="fructificacion") base = gPorCdta; // 1 cdta ≈ 5 g
  const gramos = (base*mult).toFixed(1);
  document.getElementById('resultado').innerText = `Mezcla ${gramos} g de Phostrogen en ${litros} L de agua.`;
}

function descargaCSV(){
  const hoy = new Date().toISOString().slice(0,10);
  const header = "fecha,accion,etapa,detalle\n";
  const ejemplos = [
    `${hoy},Riego,Plántula,Agua limpia previa`,
    `${hoy},Fertilización,Plántula,¼ cdta/4L`
  ].join("\n");
  const blob = new Blob([header+ejemplos],{type:"text/csv"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = "registro_tomates.csv";
  a.click();
  URL.revokeObjectURL(url);
}

// PWA
if('serviceWorker' in navigator){
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('./sw.js');
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderTabla();
  calcDosis();
});

function irQuiz(){ location.href='quiz.html'; }
function irTicket(){ location.href='ticket.html'; }
