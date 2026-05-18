// // let a = document.getElementById
// // let a = document.getElementsByClassName

// let a = document.querySelector("a")
// a.getAttribute("href")

// console.log(a.getAttribute("href"))

// a.setAttribute("href","youtube.com")
// a.getAttribute("href")
// console.log(a.getAttribute("href"))

// a.removeAttribute("href")
// a.setAttribute("id","linkOne")

// let h1 = document.createElement("h1")
// h1.textContent = "hiiiiiii how are you ?"
// h1.style.color = "green"

// document.body.append(h1)

// let h1 = document.querySelector("h1x")
// h1.classList.add("colorRed")
// h1.classList.remove("colorRed")
// h1.classList.toggle("colorRed")

// let inputtag = document.querySelector("input")


// inputtag.addEventListener("input",function(e){
//     if(e.data!==null)
//     console.log(e.data)
// })

// let selectTag = document.querySelector("select")

// selectTag.addEventListener("change",function(e){
//     console.log(e.target.value)
// })

// let div = document.querySelector("div")


// window.addEventListener("keydown",function(e){
//     div.textContent = e.key
// })

let div = document.querySelector("#cstm")
let inputfile = document.querySelector("#inputfile")

div.addEventListener("click",function(){
    inputfile.click()
    // console.dir(inputfile)
})

inputfile.addEventListener("change", function () {

    if(inputfile.files.length > 0){
        div.textContent = inputfile.files[0].name
    }

})