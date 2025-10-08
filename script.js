var btn = document.querySelector('button')
var h2 = document.querySelector('h2')
var inner = document.querySelector('#inner')
var outer = document.querySelector('#outer')


var grow=0
btn.addEventListener('click',function(){

    var int=setInterval(() => {
      grow++
        inner.style.width=grow +'%'
        h2.innerHTML=grow+'%'

        
    },100);


    setTimeout(() => {
        clearInterval(int)
    },10000);


if(grow>=100){
    clearInterval(int)
    btn.disabled=false
}
})






























// var grow = ''
// btn.addEventListener('click', function () {
        
//     var int = setInterval(function () {
//         grow++
//         h2.innerHTML = grow + '%'
//         inner.style.width = grow + '%'
        
//         if(grow>=100){
//            clearInterval(int)
//             btn.disabled=false
//         } 


//     }, 50)


//     setTimeout(function () {

//         clearInterval(int)
//     }, 5000)

// })