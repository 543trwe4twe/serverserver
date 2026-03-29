const wins = [542,498,470,430,415,390,372,360,344,330];
const questions = [1200,1150,1100,1050,980,950,900,870,840,800];
const hours = [210,200,195,180,170,160,150,145,140,130];

const slider = document.getElementById("switchSlider");
const buttons = document.querySelectorAll(".switch-btn");

function updateStats(data, title){
  const statTitle = document.getElementById("statTitle");
  statTitle.innerText = title;

  for(let i=1;i<=10;i++){
    const cell = document.getElementById("p"+i);

    cell.style.opacity = 0;
    setTimeout(()=>{
      cell.innerText = data[i-1];
      cell.style.opacity = 1;
    }, 250);
  }
}

function setActiveButton(index){
  buttons.forEach((btn,i)=>{
    if(i===index) btn.classList.add("active");
    else btn.classList.remove("active");
  });
  slider.style.left = `${index*33.33}%`;
}

function showWins(index){
  setActiveButton(index);
  updateStats(wins,"Wins");
}

function showQuestions(index){
  setActiveButton(index);
  updateStats(questions,"Questions");
}

function showHours(index){
  setActiveButton(index);
  updateStats(hours,"Hours");
}