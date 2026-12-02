const fullscreenButton = document.getElementById("fullscreenButton");
const fullscreenIcon = document.getElementById("fullscreenIcon");

const enterIcon =
    "M8 3H3v5 M16 3h5v5 M21 16v5h-5 M3 16v5h5";

const exitIcon =
    "M3 8h5V3 M21 8h-5V3 M16 21v-5h5 M8 21v-5H3";


function updateFullScreenButton(){
    const isFullScreen = Boolean(document.fullscreenElement);

    fullscreenIcon.querySelector("path").setAttribute(
        "d", 
        isFullScreen ? exitIcon : enterIcon
    );

    const label = isFullScreen ? "Exit FullScreen" : "Enter FullScreen";

    fullscreenButton.setAttribute("aria-label", label);
    fullscreenButton.title = label;
}   

async function toggleFullScreen() {
    try{
        if(!document.fullscreenElement){
            await document.documentElement.requestFullscreen();
        }else{
            await document.exitFullscreen();
        }
    }catch(error){
        showErrorPage(error);
    }
}

    if (document.fullscreenEnabled){
    fullscreenButton.addEventListener("click", toggleFullScreen);
    document.addEventListener("fullscreenchange", updateFullScreenButton);
    updateFullScreenButton();
}else{
    fullscreenButton.hidden = true;
}