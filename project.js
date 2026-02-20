var choice=prompt("Welcome to perimeter calculator. \n Please enter your choice.\n1.Perimeter of a rectangle. \n2.Perimeter of a Triangle.");
if (choice=="1"){
    var l=prompt("Enter the length")
    var b=prompt("Enter the breadth")
    var result=(Number(l)+Number(b))*2
    alert('The perimeter is '+ result)
}
if (choice=="2"){
    var o=prompt("Enter the length of side 1")
    var t=prompt("Enter the length of side 2")
    var th=prompt("Enter the length of side 3")
    var result= Number(o)+Number(t)+Number(th)
    alert("The perimeter is " + result)
}