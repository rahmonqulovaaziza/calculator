let tugamalar = document.querySelectorAll('button')
let oyna = document.querySelector('.oyna')
let hisoblash = document.querySelector('.hisoblash')
let tozalash = document.querySelector('.tozalash')

tugamalar.forEach( tugma => {
    tugma.addEventListener('click', function(){
        let value = this.getAttribute('data-num')

     
        if(value){
            oyna.value = oyna.value + value
        }
    })

})
tozalash.addEventListener('click', function(){
    oyna.value = ""
})
hisoblash.addEventListener('click', function(){
    oyna.value = eval(oyna.value)
})

