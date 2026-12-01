async function getInsights(){
  let response = await fetch("./data/insights.json");
  let data = await response.json();
  console.log(data)l
}

getInsights();
