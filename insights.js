
const notification = document.querySelector("#insightNotification");
const insightURL = "./data/insights.json";

async function getInsights(){
  try{
    let response = await fetch(insightURL);

    if(!response.ok){
      throw new Error("failed to getch insights");
    }

    let data = await response.json();
    return data;
  } catch(error){
    console.log(error);
    return [];
  }
}

function getRandomInsights(insights){
  let index = Math.floor(Math.random()*insights.length);
  return insights[index].description;
}

function showInsight(insights){
  let description = getRandomInsights(insights);
  notification.textContent = description;
  notification.classList.add("show");

  setTimeout(()=>{
    notification.classList.remove("show");
  },7500);
}

async function initInsights() {
  let insights = await getInsights();

  if(insights.length === 0){
    return;
  }
  showInsight(insights);

  setInterval(()=>{
    showInsight(insights);
  },5000);
}


initInsights();
