const botao = document.getElementById("botao")



botao.addEventListener("click", function (event) {
    let valor = document.getElementById("valor")
    let valores = parseFloat(valor.value)
    let moeda = document.getElementById("moeda")
    let moedas = moeda.value
    let moeda2 = document.getElementById("moeda2")
    let moedas2 = moeda2.value
    let dolar = document.getElementById("dolar")
    let alternativa1 = dolar.value
    let euro = document.getElementById("euro")
    let alternativa2 = euro.value
    let libra = document.getElementById("libra")
    let alternativa3 = libra.value
    let dolarca = document.getElementById("dolarca")
    let alternativa4 = dolarca.value
    let dolara = document.getElementById("dolara")
    let alternativa1a = dolara.value
    let euroa = document.getElementById("euroa")
    let alternativa2a = euroa.value
    let libraa = document.getElementById("libraa")
    let alternativa3a = libraa.value
    let dolarcaa = document.getElementById("dolarcaa")
    let alternativa4a = dolarcaa.value
    let real = document.getElementById("real")
    let alternativa5 = real.value
    let reala = document.getElementById("reala")
    let alternativa5a = reala.value

    switch (moedas) {
        case alternativa1:
            if (moedas2 === alternativa1a) {
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "Por favor, selecione duas moedas diferentes"
            } else if (moedas2 === alternativa2a) {
                let resp = valores * 0.852
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa1 + " para " + alternativa2 + " é de $ " + resp.toFixed(2)
            } else if (moedas2 === alternativa3a) {
                let resp = valores * 0.744
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa1 + " para " + alternativa3 + " é de $ " + resp.toFixed(2)
            } else if (moedas2 === alternativa4a) {
                let resp = valores * 1.392
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa1 + " para " + alternativa4 + " é de $ " + resp.toFixed(2)
            }else if (moedas2 === alternativa5a) {
                let resp = valores * 5.320
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa1 + " para " + alternativa5 + " é de $ " + resp.toFixed(2)
            }

            break;

        case alternativa2:
            if (moedas2 === alternativa1a) {
                let resp = valores * 1.174
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa2 + " para " + alternativa1 + " é de $ " + resp.toFixed(2)
            } else if (moedas2 === alternativa2a) {
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "Por favor, selecione duas moedas diferentes"
            } else if (moedas2 === alternativa3a) {
                let resp = valores * 0.873
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa2 + " para " + alternativa3 + " é de $ " + resp.toFixed(2)
            } else if (moedas2 === alternativa4a) {
                let resp = valores * 1.634
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa2 + " para " + alternativa4 + " é de $ " + resp.toFixed(2)
            }else if (moedas2 === alternativa5a) {
                let resp = valores * 6.246
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa2 + " para " + alternativa5 + " é de $ " + resp.toFixed(2)
            }

            break;

        case alternativa3:
            if (moedas2 === alternativa1a) {
                let resp = valores * 1.345
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa3 + " para " + alternativa1 + " é de $ " + resp.toFixed(2)
            } else if (moedas2 === alternativa2a) {
                let resp = valores * 1.145
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa3 + " para " + alternativa2 + " é de $ " + resp.toFixed(2)
            } else if (moedas2 === alternativa3a) {
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "Por favor, selecione duas moedas diferentes"
            } else if (moedas2 === alternativa4a) {
                let resp = valores * 1.871
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa3 + " para " + alternativa4 + " é de $ " + resp.toFixed(2)
            }else if (moedas2 === alternativa5a) {
                let resp = valores * 7.153
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa3 + " para " + alternativa5 + " é de $ " + resp.toFixed(2)
            }

            break;

        case alternativa4:
            if (moedas2 === alternativa1a) {
                let resp = valores * 0.719
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa4 + " para " + alternativa1 + " é de $ " + resp.toFixed(2)
            } else if (moedas2 === alternativa2a) {
                let resp = valores * 0.612
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa4 + " para " + alternativa2 + " é de $ " + resp.toFixed(2)
            } else if (moedas2 === alternativa3a) {
                let resp = valores * 0.534
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa4 + " para " + alternativa3 + " é de $ " + resp.toFixed(2)
            } else if (moedas2 === alternativa4a) {
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "Por favor, selecione duas moedas diferentes"
            }else if (moedas2 === alternativa5a) {
                let resp = valores * 3.823
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa4 + " para " + alternativa5 + " é de $ " + resp.toFixed(2)
            }

            break;

        case alternativa5:
            if (moedas2 === alternativa1a) {
                let resp = valores * 0.188
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa5 + " para " + alternativa1 + " é de $ " + resp.toFixed(2)
            } else if (moedas2 === alternativa2a) {
                let resp = valores * 0.160
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa5 + " para " + alternativa2 + " é de $ " + resp.toFixed(2)
            } else if (moedas2 === alternativa3a) {
                let resp = valores * 0.140
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa5 + " para " + alternativa3 + " é de $ " + resp.toFixed(2)
            } else if (moedas2 === alternativa4a) {
                let resp = valores * 0.262
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "O valor convertido em " + alternativa5 + " para " + alternativa4 + " é de $ " + resp.toFixed(2)
            } else if (moedas2 === alternativa5a) {
                let paragrafo = document.querySelector("p")
                paragrafo.innerHTML = "Por favor, selecione duas moedas diferentes"
            }

            break;





    }

})
