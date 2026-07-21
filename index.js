//Desafio projeto 01 felipao
//Nome: Vanessa Costa
//Data: 21/07/2026
 
//Variáveis 

    let nomeHeroi = ["SuperGirl" , "Supermen" , "Batman" , "Mulher Maravilha" , "The Flash"]
    let xpHeroi = [ 8090, 5090, 2020, 3999, 5994 ]

 //Laço de repetição
        for( let i = 0; i < nomeHeroi.lenght; i++){

//Variáveis 
        let nome = nomeHeroi[i]
        let xp = xpHeroi[i]

//Estruturas de Decisões
        if (xp <1000) {nivel = 
            "ferro" 
    } else if (xp >= 1001 && xp <=2000){nivel
        "bronze"
    }  else if (xp >= 2001   && xp <=5000){nivel
        "prata      "
    } else if (xp >= 5001 && xp <=7000){nivel
        "ouro"
    } else if (xp >= 7001 && xp <=8000){nivel
        "platina"
    } else if (xp >= 8001 && xp <=9000){nivel
        "ascendente"
    } else if (xp >= 9001 && xp <=10.000){nivel
        "imortal"
    } else if (xp >= 10.001) {nivel
        "radiante"
    }
    
    //Saída 
         console.log(`O Herói de nome ${nome} está no nível ${nivel}`)
}
