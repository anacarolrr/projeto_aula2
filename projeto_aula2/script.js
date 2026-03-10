
function somar(){
    let num 
    let num1
    num = parseInt(document.getElementById('1').value)
    num1 = parseInt(document.getElementById('2').value)
    document.getElementById('resultado').innerText = num + num1
    console.log(num + num1)
}
function subtrair(){
    let num2
    let num3
    num2 = parseInt(document.getElementById('3').value)
    num3 = parseInt(document.getElementById('4').value)
    document.getElementById('resultado1').innerText = num2 - num3
    console.log(num2 - num3)
}
function mutiplicação(){
    let num4
    let num5
    num4 = parseInt(document.getElementById('5').value)
    num5 = parseInt(document.getElementById('6').value)
    document.getElementById('resultado2').innerText = num4 * num5
    console.log(num4 * num5)
}
function Triângulo(){
    let num7
    let num8
    num7 = parseInt (document.getElementById('7').value)
    num8 = parseInt (document.getElementById('8').value)
    document.getElementById('resultado4').innerText = num7*num8/2
    console.log(num7*num8/2)
}
function Quadrado(){
    let num9
    num9 = parseInt (document.getElementById('9').value)
    document.getElementById('resultado5').innerText = num9*num9
    console.log(num9*num9)
}
function Retangulo(){
    let num10
    let num11
    num10 = parseInt (document.getElementById('10').value)
    num11 = parseInt (document.getElementById('11').value)
    document.getElementById('resultado6').innerText = num10*num11
    console.log(num10*num11)
}
function Trapézio(){
    let num12
    let num13
    let num14
    num12 = parseInt (document.getElementById('12').value)
    num13 = parseInt (document.getElementById('13').value)
    num14 = parseInt (document.getElementById('14').value)
    document.getElementById('resultado7').innerText = (num12*num13) / 2
    console.log(((num12+num13)*num14) / 2)
}
function Losango(){
    let num15
    let num16
    num15 = parseInt (document.getElementById('15').value)
    num16 = parseInt (document.getElementById('16').value)
    document.getElementById('resultado8').innerText = (num15num15)(num16)
    console.log((num15num15)(num16))
   
}
function Circulo(){
    let num17
    num17 = parseInt (document.getElementById('17').value)
    document.getElementById('resultado9').innerText = (3.14)(num17num17)
    console.log((3.14)(num17num17))
}

function Setor(){
    let num18
    let num19
    num18 = parseInt(document.getElementById('18').value)
    num19 = parseInt(document.getElementById('19').value)
    document.getElementById('resultado10').innerText = (num18 * 360) * 3.14 * (num19 * num19)
    console.log((num18 * 360) * 3.14 * (num19 * num19))
}

function Coroa(){
    let num20
    let num21
    num20 = parseInt(document.getElementById('20').value)
    num21 = parseInt(document.getElementById('21').value)
    document.getElementById('resultado11').innerText = 3.14 * (num20 * num20) - (num21 * num21)
    console.log(3.14 * (num20 * num20) - (num21 * num21))
}

function Elipse(){
    let num22
    let num23
    num22 = parseInt(document.getElementById('22').value)
    num23 = parseInt(document.getElementById('23').value)
    document.getElementById('resultado12').innerText = 3.14 * num22 * num23
    console.log(3.14 * num22 * num23)
}

function Paralelogramo(){
    let num24
    let num25
    num24 = parseInt(document.getElementById('24').value) 
    num25 = parseInt(document.getElementById('25').value) 
    document.getElementById('resultado13').innerText = num24 * num25
    console.log(num24 * num25)
}

function Poligono(){
    let num26
    let num27
    num26 = parseInt(document.getElementById('26').value) 
    num27 = parseInt(document.getElementById('27').value) 
    document.getElementById('resultado14').innerText = num26 * num27
    console.log(num26 * num27)
}