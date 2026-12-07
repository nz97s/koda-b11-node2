import readline from "readline"
import convertDate  from "./with-package.js"
import convertDateM from "./no-package.js"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

async function mainMenu() {
    let running = true
    while(running) {
        console.log(
            "Welcome,Guest from anywere \n" +
            "Choose your option : \n" +
            "1. Convert with External Package \n" +
            "2. Conver without External Package \n" +
            "3. Exit the program"
        )
        const menuOps = await askQuestion("Choose your methode to convert a date format : ")
        
        switch (menuOps) {
            case "1":
                const inputDate = await askQuestion("Please enter a date (pls use - for separator): ")
                await convertDate(inputDate)
                break
                case "2":
                const inputDateM = await askQuestion("Please enter a date (pls use - for separator): ")
                await convertDateM(inputDateM)
                break
            case "3":
                console.log("Thanks for using my program")
                running = false
                break
            default:
                console.log("Please input a valid option")
        }
    }
    
}

function askQuestion(query) {
    return new Promise(resolve => {
        rl.question(query,resolve)
    })
}

mainMenu()
  .finally(() => {
    rl.close();
  });
