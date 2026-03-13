let currentSalaryData=[];
let chartInstance=null;

function analyze(){

let name=document.getElementById("name").value;
let career=document.getElementById("career").value;

let skillGap="";
let burnout="";
let salaryData=[];

let workHours="";
let stress="";
let promotion="";
let stability="";

let readinessScore="";
let recommendation="";
let jobDemand="";

if(career=="Software Engineer"){

skillGap="Hi "+name+", missing skills: DSA, System Design, Cloud";

burnout="Medium Risk";

salaryData=[4,6,8,12,18,25,35,45,60];

workHours="Average Work Hours: 8-10 hrs/day";
stress="Stress Level: Medium";
promotion="Promotion Speed: Moderate";
stability="Job Stability: High";

readinessScore="72 / 100";
recommendation="Improve DSA and Cloud skills";

jobDemand="High Demand 🔥 (Growing tech industry)";

}

if(career=="Data Scientist"){

skillGap="Hi "+name+", missing skills: Python, ML, Statistics";

burnout="Low Risk";

salaryData=[5,7,10,15,20,30,40,55,70];

workHours="Average Work Hours: 7-9 hrs/day";
stress="Stress Level: Low";
promotion="Promotion Speed: Fast";
stability="Job Stability: High";

readinessScore="80 / 100";
recommendation="Strengthen Machine Learning and Statistics";

jobDemand="Very High Demand 🚀 (AI & Data boom)";

}

if(career=="Product Manager"){

skillGap="Hi "+name+", missing skills: Business Analysis, Strategy";

burnout="High Risk";

salaryData=[6,8,12,18,25,35,50,65,80];

workHours="Average Work Hours: 10-12 hrs/day";
stress="Stress Level: High";
promotion="Promotion Speed: Fast";
stability="Job Stability: Medium";

readinessScore="65 / 100";
recommendation="Improve Business Strategy and Communication";

jobDemand="Medium Demand 📊 (Business leadership roles)";


}

document.getElementById("skillResult").innerHTML=skillGap;
document.getElementById("burnout").innerHTML=burnout;

document.getElementById("workHours").innerHTML=workHours;
document.getElementById("stressLevel").innerHTML=stress;
document.getElementById("promotion").innerHTML=promotion;
document.getElementById("jobStability").innerHTML=stability;

document.getElementById("score").innerHTML=readinessScore;
document.getElementById("recommendation").innerHTML=recommendation;

document.getElementById("jobDemand").innerHTML=jobDemand;

currentSalaryData=salaryData;

createChart(salaryData);

simulateYear();

}

function createChart(data){

let ctx=document.getElementById("careerChart");

if(chartInstance){
chartInstance.destroy();
}

chartInstance=new Chart(ctx,{
type:'line',
data:{
labels:["Year1","Year3","Year5","Year7","Year10","Year12","Year15","Year18","Year20"],
datasets:[{
label:"Salary Growth (LPA)",
data:data,
borderWidth:3,
fill:false
}]
}
});

}

function simulateYear(){

let year=document.getElementById("yearSlider").value;

document.getElementById("yearValue").innerText=year;

if(currentSalaryData.length===0){
document.getElementById("salaryOutput").innerText="-";
return;
}

let index=Math.floor((year/20)*(currentSalaryData.length-1));

let salary=currentSalaryData[index];

document.getElementById("salaryOutput").innerText=salary+" LPA";

}

function downloadReport(){

const { jsPDF } = window.jspdf;

let name=document.getElementById("name").value;
let career=document.getElementById("career").value;
let skill=document.getElementById("skillResult").innerText;
let burnout=document.getElementById("burnout").innerText;
let score=document.getElementById("score").innerText;

const doc=new jsPDF();

doc.text("NextYou Career Report",20,20);

doc.text("Name: "+name,20,40);
doc.text("Career: "+career,20,50);

doc.text("Skill Gap: "+skill,20,70);
doc.text("Burnout Risk: "+burnout,20,80);

doc.text("Career Score: "+score,20,100);

doc.save("career_report.pdf");

}