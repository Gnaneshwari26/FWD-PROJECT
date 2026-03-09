let students=[]
let exams={}

function login(){
let u=document.getElementById("username").value
let p=document.getElementById("password").value
let saved=localStorage.getItem(u)

if(saved==p){
document.getElementById("loginPage").style.display="none"
document.getElementById("app").style.display="flex"
}else{
document.getElementById("loginMsg").innerText="Invalid credentials"
}
}

function register(){
let u=document.getElementById("username").value
let p=document.getElementById("password").value
localStorage.setItem(u,p)
document.getElementById("loginMsg").innerText="Successfully Registered"
}

function showPage(id){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"))
document.getElementById(id).classList.add("active")
if(id=="gradePage") renderGradeTable()
}

function logout(){location.reload()}

function addExam(){
let name=document.getElementById("examName").value
let total=document.getElementById("examTotal").value
let weight=document.getElementById("examWeight").value

exams[name]={total:total,weight:weight}

let opt=document.createElement("option")
opt.text=name
document.getElementById("examSelect").add(opt)

let li=document.createElement("li")
li.innerText=name+" | Total:"+total+" | Weight:"+weight
document.getElementById("examList").appendChild(li)

renderExamTable()
}

function renderExamTable(){
let table=document.getElementById("examTableBody")
table.innerHTML=""
for(let exam in exams){
table.innerHTML+=`
<tr>
<td>${exam}</td>
<td>${exams[exam].total}</td>
<td>${exams[exam].weight}</td>
</tr>`
}
}

/* notification fix */

function addBranch(){
let val=document.getElementById("branchInput").value
let opt=document.createElement("option")
opt.text=val
document.getElementById("branchSelect").add(opt)
document.getElementById("analysisBranch").add(opt.cloneNode(true))

let msg=document.getElementById("branchMsg")
msg.innerText="Branch Added Successfully"
setTimeout(()=>{msg.innerText=""},2000)
}

function addSection(){
let val=document.getElementById("sectionInput").value
let opt=document.createElement("option")
opt.text=val
document.getElementById("sectionSelect").add(opt)
document.getElementById("analysisSection").add(opt.cloneNode(true))

let msg=document.getElementById("branchMsg")
msg.innerText="Section Added Successfully"
setTimeout(()=>{msg.innerText=""},2000)
}

function addSubject(){
let val=document.getElementById("subjectInput").value
let opt=document.createElement("option")
opt.text=val
document.getElementById("subjectSelect").add(opt)
document.getElementById("analysisSubject").add(opt.cloneNode(true))

let msg=document.getElementById("branchMsg")
msg.innerText="Subject Added Successfully"
setTimeout(()=>{msg.innerText=""},2000)
}

function addStudent(){

let name=document.getElementById("studentName").value
let exam=document.getElementById("examSelect").value
let marks=document.getElementById("marks").value
let branch=document.getElementById("branchSelect").value
let section=document.getElementById("sectionSelect").value
let subject=document.getElementById("subjectSelect").value

let total=exams[exam].total
let weight=exams[exam].weight

let weighted=((marks/total)*weight).toFixed(2)

students.push({name,exam,marks,weighted,branch,section,subject,grade:"-"})

renderTable()

document.getElementById("addMsg").innerText="Student Added Successfully"

}

function renderTable(){
let table=document.getElementById("marksTableBody")
table.innerHTML=""
students.forEach((s,i)=>{
table.innerHTML+=`
<tr>
<td>${s.name}</td>
<td>${s.exam}</td>
<td>${s.marks}</td>
<td>${s.weighted}</td>
<td>${s.branch}</td>
<td>${s.section}</td>
<td>${s.subject}</td>
<td><button onclick="deleteStudent(${i})">Delete</button></td>
</tr>`
})
}

function deleteStudent(i){
students.splice(i,1)
renderTable()
}

function renderGradeTable(){
let table=document.getElementById("gradeTable")
table.innerHTML=""
students.forEach((s)=>{
table.innerHTML+=`
<tr>
<td>${s.name}</td>
<td>${s.marks}</td>
<td>${s.weighted}</td>
<td>${s.grade}</td>
</tr>`
})
}

function filterGrades(){
let weight=document.getElementById("searchWeight").value
let table=document.getElementById("gradeTable")
table.innerHTML=""

students.forEach((s)=>{
if(s.weighted.toString().startsWith(weight)){
table.innerHTML+=`
<tr>
<td>${s.name}</td>
<td>${s.marks}</td>
<td>${s.weighted}</td>
<td>${s.grade}</td>
</tr>`
}
})
}

function bulkAssign(){

let weight=document.getElementById("searchWeight").value
let grade=document.getElementById("bulkGrade").value

students.forEach(s=>{
if(s.weighted.toString().startsWith(weight)){
s.grade=grade
}
})

renderGradeTable()

}

function showAnalysis(){

let branch=document.getElementById("analysisBranch").value
let section=document.getElementById("analysisSection").value
let subject=document.getElementById("analysisSubject").value

let table=document.getElementById("analysisTable")
table.innerHTML=""

students.forEach(s=>{
if(
(!branch || s.branch==branch) &&
(!section || s.section==section) &&
(!subject || s.subject==subject)
){
table.innerHTML+=`
<tr>
<td>${s.name}</td>
<td>${s.marks}</td>
<td>${s.weighted}</td>
<td>${s.grade}</td>
<td>${s.branch}</td>
<td>${s.section}</td>
<td>${s.subject}</td>
</tr>`
}
})
}