// const title = document.getElementById("title").innerHTML
let title = document.getElementById("title")

title.innerHTML = "Learn DOM"

let btn = document.getElementById("btn")
let message = document.getElementById("message")

btn.addEventListener("click", ()=>{   // ()=>{} ; this is called Arrow Function
    message.innerHTML = "This is message"

    totalClicked++
    clicked.innerHTML = "Total Button Clicked:" + totalClicked
})
console.log(title);

let increase = document.getElementById("increase")
let increase10 = document.getElementById("increase10")
let count = document.getElementById("count")
let decrease = document.getElementById("decrease")
let reset = document.getElementById("reset")
let clicked = document.getElementById("totalClicked")


let totalClicked = 0
let totalCount = 10
increase.addEventListener("click", ()=>{
    totalCount++
    count.innerHTML = totalCount

    totalClicked++
    clicked.innerHTML = "Total Button Clicked:" + totalClicked
})

increase10.addEventListener("click", ()=>{
    totalCount = totalCount + 10
    count.innerHTML = totalCount

    totalClicked++
    clicked.innerHTML = "Total Button Clicled:" +totalClicked
})

reset.addEventListener("click", ()=>{
    totalCount = 0
    count.innerHTML = totalCount

    totalClicked++
    clicked.innerHTML = "Total Button Clicked:" + totalClicked
})

decrease.addEventListener("click", ()=>{
    if(totalCount!=0){
        totalCount--
    }
    count.innerHTML = totalCount

    totalCount++
    clicked.innerHTML = "Total Button Clicked:" +totalClcked
})