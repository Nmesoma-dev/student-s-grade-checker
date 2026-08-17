const fullName = document.getElementById("name")
const score = document.getElementById("scores")
const imageUrl = document.getElementById("img-url")
const submitBtn = document.getElementById("button")
const outputSection = document.getElementById("grade-div")
const form = document.querySelector("form")
const image = document.createElement("img")
const studentName= document.createElement("p")
const studentScore = document.createElement("p")
const studentGrade = document.createElement("p")
const studentStatus = document.createElement("p")

function outputName (){
    studentName.textContent = `Name: ${fullName.value}`
}
function outputScore (){
    studentScore.textContent = `Score: ${score.value}`
}
function outputGrade (){
    if(score.value >= 80){
        studentGrade.textContent = "Grade: A";
        studentStatus.textContent = "Status: Distinction";
    } else if(score.value >= 65 && score.value < 79){
        studentGrade.textContent = "Grade: B";
        studentStatus.textContent = "Status: Credit";
    } else if(score.value >= 50 && score.value < 64){
        studentGrade.textContent = "Grade: C";
        studentStatus.textContent = "Status: Pass";
    } else if(score.value >= 40 && score.value < 49){
        studentGrade.textContent = "Grade: D";
        studentStatus.textContent = "Status: Pass";
    } else if(score.value = 0 && score.value < 40){
        studentGrade.textContent = "Grade: E";
        studentStatus.textContent = "Status: Fail";
    }
}
function outputImage(){
    image.src = imageUrl.value
    image.classList.add("profileImg")
}
function checkResult(event){
    form.addEventListener("submit",(event)=>{
        event.preventDefault();
    outputImage();
    outputGrade();
    outputScore();
    outputName();

    outputSection.appendChild(image);
    outputSection.appendChild(studentName);
    outputSection.appendChild(studentScore)
    outputSection.appendChild(studentGrade);
    outputSection.appendChild(studentStatus);


    console.log(outputScore);
    console.log(imageUrl.value);
    })  
}
checkResult();






