
setInterval(()=>{
    let scrolled = window.scrollY;
    if (scrolled >= 416){
        document.getElementsByClassName("nav")[0].style.animation = "nav-anim .5s linear forwards";
        
        let color = "#575757"
        
        for (let i = 0 ; i < document.getElementsByClassName("nav-link").length ; i++){
            let element = document.getElementsByClassName("nav-link")[i];
            if (element.style.color != color || element.style.color != "#000"){
                element.style.color = color
            }
            element.onmouseenter = () => {
                element.style.color = "#000"
            }
            element.onmouseleave = () => {
                element.style.color = color
            }
        }

    }
    else{
        let color = "#dedede"
        document.getElementsByClassName("nav")[0].style.animation = "nav-anim-rev .5s linear forwards"
        for (let i = 0 ; i < document.getElementsByClassName("nav-link").length ; i++){
            let element = document.getElementsByClassName("nav-link")[i];
            if(element.style.color != color || element.style.color != "#fff"){
                element.style.color = color
            }
            element.onmouseenter = () => {
                element.style.color = "#fff"
            }
            element.onmouseleave = () => {
                element.style.color = color
            }
        }
    }
},300);
  
let facility_preview = document.getElementsByClassName("facilities_preview")[0];
let facility_preview_cross_btn = document.getElementsByClassName("facility_preview_cross_btn")[0];
facility_preview_cross_btn.onclick = () => {
    facility_preview.style.display = "none"
}


let facility_carousels = document.getElementsByClassName("facilities_preview")[0].getElementsByClassName("carousel")
let facility_carousel_ids = {
    "campus" : "campus_facility_review",
    "event" : "event_facility_review",
    "class" : "classrom_facility_review",
    "lab" : "lab_facility_review",
    "lib" : "lib_facility_review",
    "seminar" : "seminar_facility_review"
} 
function show_faciltiy_preview(key){
    facility_preview.style.display = "flex";
    for (let i = 0 ; i < facility_carousels.length;i++){
        let item = facility_carousels[i];
        console.log(facility_carousel_ids[key]);
        if (item.id == facility_carousel_ids[key]){
            item.style.display = "flex"
        }
        else{
            item.style.display = "none"
        }
    }
}



