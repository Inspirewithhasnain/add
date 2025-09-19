let todayvalue = document.getElementById('todoText')
let show = document.getElementById('show')
console.log(localStorage.getItem('foo'))
let data = JSON.parse(localStorage.getItem('todo'))|| []
let get = localStorage.getItem('userName')
console.log(get)
function foo(){
    data.push(todayvalue.value)
    localStorage.setItem(`foo`,JSON.stringify(data))
    console.log(data)

    render()
}
let username = 85
localStorage.setItem(`name`,username)
function render(){

    show.innerHTML=""
    for(let i = 0 ; i < data.length ; i++){
        show.innerHTML+= `<li>${data[i]}</li>`
    }
}