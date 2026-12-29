// Repcount workout log: save sessions, calculate volume, and remove entries.
const result=document.getElementById("result");
// safeText: prevents user-entered text from being interpreted as HTML.
const safeText=(value)=>{return String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");};
let sessions=JSON.parse(localStorage.getItem("repcount-sessions")||"[]");
// saveSessions: handles one focused part of the application.
const saveSessions=()=>{localStorage.setItem("repcount-sessions",JSON.stringify(sessions));};
// logWorkout: handles one focused part of the application.
const logWorkout=()=>{const exercise=document.getElementById("exercise").value.trim();const sets=Number(document.getElementById("sets").value);const reps=Number(document.getElementById("reps").value);const weight=Number(document.getElementById("weight").value);if(exercise===""){result.innerHTML="Enter an exercise name.";return;}if(sets<1||reps<1||weight<0){result.innerHTML="Sets and reps must be at least 1. Weight cannot be negative.";return;}sessions.push({date:new Date().toLocaleDateString(),exercise:exercise,sets:sets,reps:reps,weight:weight});saveSessions();showSessions();};
// showSessions: handles one focused part of the application.
const showSessions=()=>{if(sessions.length===0){result.innerHTML="No workouts logged yet. Record your first session above.";return;}let output="";let volume=0;for(let i=0;i<sessions.length;i++){const session=sessions[i];volume+=session.sets*session.reps*session.weight;output+='<p><strong>'+safeText(session.exercise)+'</strong> · '+session.date+'<br>'+session.sets+' sets × '+session.reps+' reps · '+session.weight+' kg <button onclick="removeSession('+i+')">Remove</button></p>';}output+="<h3>Total volume: "+volume.toFixed(1)+" kg</h3>";result.innerHTML=output;};
// removeSession: handles one focused part of the application.
const removeSession=(index)=>{sessions.splice(index,1);saveSessions();showSessions();};
document.getElementById("controls").innerHTML='<input id="exercise" placeholder="Exercise name"><input id="sets" type="number" min="1" value="3" placeholder="Sets"><input id="reps" type="number" min="1" value="10" placeholder="Reps"><input id="weight" type="number" min="0" value="0" placeholder="Weight (kg)"><button onclick="logWorkout()">Save workout</button><button onclick="showSessions()">View training log</button>';
showSessions();