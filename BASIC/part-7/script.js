// console.log(document.getElementById("myParagraph"))
document.getElementById("changeTextButton").addEventListener('click',function(){
    document.getElementById("myParagraph").innerHTML= "this is the change value!!!"     
})

//e.g 2

document.getElementById("highlightFirstCity").addEventListener('click',function(){
  let cityList = document.getElementById("citiesList")
  cityList.firstElementChild.classList.add("highlight")
})


document.getElementById("changeOrder").addEventListener('click',function(){
    let coffeeOrder = document.getElementById("coffeeType").innerHTML 
    console.log(coffeeOrder)
    document.getElementById("coffeeType").innerHTML = "Espressio"
})