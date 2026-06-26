let arr=JSON.parse(localStorage.getItem("k")||"[]");
function save(){localStorage.setItem("k",JSON.stringify(arr))}
function add(){let v=in.value.trim();if(!v)return;arr.unshift(v);in.value="";save();render();}
function del(i){arr.splice(i,1);save();render();}
function copy(t){navigator.clipboard.writeText(t);alert("已複製！")}
function render(){let s=search.value.toLowerCase();list.innerHTML="";arr.forEach((t,i)=>{if(!t.toLowerCase().includes(s))return;let li=document.createElement("li");li.innerHTML=`<span>${t}</span><span><button onclick="copy('${"${"}t}')">📋</button><button onclick="del(${i})">🗑️</button></span>`;li.querySelectorAll("button")[0].onclick=()=>copy(t);list.appendChild(li);});}
render();