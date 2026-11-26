let editors={}, activeTab="web", pyodide=null;
const starter={html:`<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><title>Mi página</title></head>
<body>
  <main class="card">
    <h1>¡Hola, mundo! 👋</h1>
    <p>Esta es mi primera página hecha en CodeLab.</p>
    <button id="hello">Hacé clic</button>
    <p id="message"></p>
  </main>
</body>
</html>`,css:`body {
  margin: 0; min-height: 100vh; display: grid; place-items: center;
  font-family: Arial, sans-serif; background: #eef1ff;
}
.card { background: white; padding: 35px; border-radius: 18px;
  box-shadow: 0 12px 40px #24305a22; text-align: center; }
h1 { color: #7048d8; }
button { background: #7048d8; color: white; border: 0;
  padding: 12px 20px; border-radius: 8px; cursor: pointer; }`,
js:`document.querySelector("#hello").addEventListener("click", () => {
  document.querySelector("#message").textContent = "¡Tu JavaScript funciona! 🚀";
});`,
python:`nombre = "programador"
for numero in range(1, 4):
    print(f"Hola, {nombre}! Vuelta {numero}")

print("¡Python funciona en CodeLab!")`};
const byId=id=>document.getElementById(id);
function initEditors(){
  require.config({paths:{vs:"https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs"}});
  require(["vs/editor/editor.main"],()=>{
    monaco.editor.defineTheme("codelab-dark",{base:"vs-dark",inherit:true,rules:[],colors:{"editor.background":"#101525","editorLineNumber.foreground":"#59647e"}});
    const make=(id,language,value)=>monaco.editor.create(byId(id),{value,language,theme:"codelab-dark",automaticLayout:true,minimap:{enabled:false},fontSize:13,wordWrap:"on",scrollBeyondLastLine:false});
    editors.html=make("htmlEditor","html",starter.html);
    editors.css=make("cssEditor","css",starter.css);
    editors.js=make("jsEditor","javascript",starter.js);
    editors.python=make("pythonEditor","python",starter.python);
    runWeb();
  });
}
function runWeb(){
  const html=editors.html.getValue(),css=editors.css.getValue(),js=editors.js.getValue();
  const doc=html.includes("</head>")?html.replace("</head>",`<style>${css.replace(/<\/style/gi,"")}</style></head>`):`<style>${css}</style>${html}`;
  const finalDoc=doc.includes("</body>")?doc.replace("</body>",`<script>${js.replace(/<\/script/gi,"") }<\/script></body>`):doc+`<script>${js.replace(/<\/script/gi,"")}<\/script>`;
  byId("preview").srcdoc=finalDoc;
}
function currentProject(){return {name:byId("projectName").value||"Sin nombre",html:editors.html.getValue(),css:editors.css.getValue(),js:editors.js.getValue(),python:editors.python.getValue()};}
function getProjects(){try{return JSON.parse(localStorage.getItem("codelab_projects")||"{}")}catch{return {}}}
function refreshProjects(){const s=byId("savedProjects"),projects=getProjects();s.innerHTML='<option value="">Abrir proyecto...</option>';Object.keys(projects).sort().forEach(n=>{const o=document.createElement("option");o.value=n;o.textContent=n;s.appendChild(o);});}
function saveProject(){const p=currentProject();const projects=getProjects();projects[p.name]=p;localStorage.setItem("codelab_projects",JSON.stringify(projects));refreshProjects();byId("savedProjects").value=p.name;alert("Proyecto guardado en este navegador.");}
function openProject(){const p=getProjects()[byId("savedProjects").value];if(!p)return alert("Elegí un proyecto guardado.");byId("projectName").value=p.name;editors.html.setValue(p.html);editors.css.setValue(p.css);editors.js.setValue(p.js);editors.python.setValue(p.python);runWeb();}
function deleteProject(){const n=byId("savedProjects").value;if(!n)return alert("Elegí un proyecto.");const p=getProjects();delete p[n];localStorage.setItem("codelab_projects",JSON.stringify(p));refreshProjects();}
function setTab(tab){activeTab=tab;byId("webPanel").classList.toggle("hidden",tab!=="web");byId("pythonPanel").classList.toggle("hidden",tab!=="python");document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));setTimeout(()=>Object.values(editors).forEach(e=>e.layout()),60);}
async function runPython(){
 const out=byId("pythonOutput");out.textContent="Iniciando Python en el navegador...";
 try{
   if(!pyodide){pyodide=await loadPyodide({});}
   let captured=[];pyodide.setStdout({batched:(s)=>captured.push(s)});pyodide.setStderr({batched:(s)=>captured.push(s)});
   await pyodide.runPythonAsync(editors.python.getValue());
   out.textContent=captured.join("\n")||"El programa terminó sin imprimir resultados.";
 }catch(e){out.textContent="Error:\n"+e;}
}
byId("runBtn").onclick=()=>activeTab==="web"?runWeb():runPython();
byId("runPythonBtn").onclick=runPython;
byId("refreshBtn").onclick=runWeb;
byId("saveBtn").onclick=saveProject;
byId("openBtn").onclick=openProject;
byId("deleteBtn").onclick=deleteProject;
byId("clearConsole").onclick=()=>byId("pythonOutput").textContent="";
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
refreshProjects();initEditors();
