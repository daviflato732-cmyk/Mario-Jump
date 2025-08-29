const mario = document.querySelector(".mario")
const pipe = document.querySelector(".pipe")
const score = document.getElementById("score")
const record = document.getElementById("record")
const botao = document.getElementById("btn")


let pontos = 0
let pontuar = true
let recorde = localStorage.getItem(3)

const jump = () =>{
    mario.classList.add("jump");

    setTimeout(()=>{
        mario.classList.remove("jump")
    }, 500)
}

document.addEventListener("keydown",jump)

btn.addEventListener("click",()=>{
    window.location.reload(true)
})

const loop = setInterval(() =>{
    const pipePosition = pipe.offsetLeft;
    const marioPosition = window.getComputedStyle(mario).bottom.replace("px", "")

    console.log(marioPosition)

    if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80){
        pipe.style.animation = "none"
        pipe.style.left = `${pipePosition}px`
        pipe.style.animation = "none"
        pipe.style.bottom = `${marioPosition}px`

        mario.src = "Image20250808152758.png"
        mario.style.width = "110px"
        mario.style.height = "125px"

        clearInterval(loop)

        
        if (pontos > recorde){
            recorde = pontos
            localStorage.setItem(3, recorde)
            record.innerText = localStorage.getItem(3)
        }
    }

    if (pipePosition > 150){
        pontuar = true
    }

    if (pipePosition <= -100){
            pipe.style.animationDuration = `${vel}s`
    }
            pipe.style.animationDuration = `${vel}s`
    if (pipePosition <=0 && pontuar){
        pontos++
        score.innerText = pontos
        pontuar = false
    }

    if (pontos == 5){
        vel = 1.8
    }

    if (pontos == 10){
        vel = 1.6
    }
    
    if (pontos == 15){
        vel = 1.4
    }

    if (pontos == 20){
        vel = 1.2
    }
    if (pontos == 25){
        vel = 1
    }
}, 1)

record.innerText = localStorage.getItem(3)