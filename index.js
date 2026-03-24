/* -------------------- */
/* VARIABLES */
/* -------------------- */

let pdfDoc = null
let pageNum = 1

const canvas = document.querySelector("#pdf-render")
const ctx = canvas.getContext("2d")
const scale = 1.5

/* -------------------- */
/* PAGE RENDER */
/* -------------------- */

function renderPage(num){

document.getElementById("pageIndicator").innerText =
num + " / " + pdfDoc.numPages

pdfDoc.getPage(num).then(page => {

const viewport = page.getViewport({ scale })

canvas.height = viewport.height
canvas.width = viewport.width

const renderContext = {
canvasContext: ctx,
viewport
}

page.render(renderContext)

})

}

/* -------------------- */
/* PAGE NAVIGATION */
/* -------------------- */

function prevPage(){

if(pageNum <= 1) return

pageNum--
renderPage(pageNum)

}

function nextPage(){

if(pageNum >= pdfDoc.numPages) return

pageNum++
renderPage(pageNum)

}

document.getElementById("prev").addEventListener("click",prevPage)
document.getElementById("next").addEventListener("click",nextPage)

/* -------------------- */
/* SWIPE SUPPORT */
/* -------------------- */

let startX = 0

canvas.addEventListener("touchstart",e=>{
startX = e.changedTouches[0].screenX
})

canvas.addEventListener("touchend",e=>{

let endX = e.changedTouches[0].screenX

if(endX < startX) nextPage()
if(endX > startX) prevPage()

})

/* -------------------- */
/* LOAD PDF FUNCTION */
/* -------------------- */

function loadNewPaper(newUrl,dateText){

pageNum = 1

pdfjsLib.getDocument(newUrl).promise.then(pdf=>{

pdfDoc = pdf

renderPage(pageNum)

updatePaperBadge(dateText)

}).catch(err=>{

console.log("PDF not found",err)

})

}

/* -------------------- */
/* INITIAL LOAD (TODAY) */
/* -------------------- */

function loadTodayPaper(){

let d = new Date()

let day = String(d.getDate()).padStart(2,'0')
let month = String(d.getMonth()+1).padStart(2,'0')
let year = d.getFullYear()

let dateText = `${day}-${month}-${year}`

let file = `${dateText} NAMMA NELA KANNADA.pdf`

loadNewPaper("pdf/"+file,dateText)

}

loadTodayPaper()

/* -------------------- */
/* DATE BADGE */
/* -------------------- */

function updatePaperBadge(selectedDate){

let badge = document.getElementById("paperBadge")

let d = new Date()

let day = String(d.getDate()).padStart(2,'0')
let month = String(d.getMonth()+1).padStart(2,'0')
let year = d.getFullYear()

let todayFormatted = `${day}-${month}-${year}`

if(selectedDate === todayFormatted){

badge.innerText = "Today's Paper"

}else{

badge.innerText = selectedDate + " Newspaper"

}

}

/* -------------------- */
/* BURGER MENU */
/* -------------------- */

const burger = document.getElementById("burger")
const menu = document.getElementById("sideMenu")

burger.onclick = ()=>{

menu.classList.toggle("open")

}

/* -------------------- */
/* CALENDAR SYSTEM */
/* -------------------- */

const calendarBtn = document.getElementById("calendarBtn")
const datePicker = document.getElementById("datePicker")

let today = new Date()
let past = new Date()

past.setDate(today.getDate() - 31)

datePicker.max = today.toISOString().split("T")[0]
datePicker.min = past.toISOString().split("T")[0]

calendarBtn.onclick = ()=>{

datePicker.showPicker()

}

/* DATE SELECT */

datePicker.addEventListener("change",function(){

let selected = this.value

let parts = selected.split("-")

let formattedDate = `${parts[2]}-${parts[1]}-${parts[0]}`

let file = `${formattedDate} NAMMA NELA KANNADA.pdf`

loadNewPaper("pdf/"+file,formattedDate)

})

/* -------------------- */
/* TODAY BUTTON */
/* -------------------- */

document.getElementById("todayBtn").onclick = loadTodayPaper
document.getElementById("todayBtnMobile").onclick = loadTodayPaper

/* -------------------- */
/* LIVE NEWS BUTTON */
/* -------------------- */

function goLive(){

document.querySelector(".live-section").scrollIntoView({
behavior:"smooth"
})

}

document.getElementById("liveBtn").onclick = goLive
document.getElementById("liveBtnMobile").onclick = goLive

/* -------------------- */
/* CONTACT PAGE */
/* -------------------- */

function openContact(){

window.location.href="contact.html"

}

document.getElementById("contactBtn").onclick = openContact
document.getElementById("contactBtnMobile").onclick = openContact

/* -------------------- */
/* ABOUT PAGE */
/* -------------------- */

document.getElementById("aboutBtnMobile").onclick=()=>{

window.location.href="about.html"

}