import readline from "readline";
//npm run dev:ข้อ
function case1() {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    
    rl.question("input: ", (answer) => {
    
        
        type SymbolKey = '0' | '1' | '2';
        const arrSymbolTag:  Record<SymbolKey, string[]> = {
            '0': ['(', ')'],
            '1': ['[', ']'],
            '2': ['{', '}'],
        };

        const char:string[] = answer.split("")
        
        if (char.length % 2 != 0) {
            console.log(false)
            return
        }
        

        const startIndex = (char.length / 2) - 1;

        let foundKey: SymbolKey | undefined;
        let increaseIndex: number = 1;

        let arrVlid: boolean[] = [];

        for (let i:number = startIndex ; i >= 0; i -- ) {

            console.log(`char[${i }] `,char[i])
                        
            for (const key in arrSymbolTag) {
                if (arrSymbolTag[key as SymbolKey].includes(char[i])) {
                    foundKey = (key) as SymbolKey;
                    if (arrSymbolTag[key as SymbolKey][1] == char[i + increaseIndex]) {
                        arrVlid.push(true)
                    }else{
                        arrVlid.push(false)
                    }
                    break;
                }
            }
            increaseIndex += 2
        }

        console.log(arrVlid )
        console.log((arrVlid.every((i: boolean) => i === true))? true : false)
     
        
    
        // const hasTag1 = arrSymbolTag['0'].some((i:string) => char.includes(i))
        // const hasTag2 = arrSymbolTag['1'].some((i:string) => char.includes(i))
        // const hasTag3 = arrSymbolTag['2'].some((i:string) => char.includes(i))
    
    
        // const activeTag = [
        //     hasTag1 && "0",
        //     hasTag2 && "1",
        //     hasTag3 && "2"
        // ].filter(Boolean);
    
        // let count = 0;

        // count += activeTag.reduce((acc, key) => {
        //     if (arrSymbolTag[key as SymbolKey]){
        //         return acc + (arrSymbolTag[key as SymbolKey].every((t: string) => char.includes(t)) ? 1 : 0 )
        //     }
        //     return acc;
        // }, 0)
        // console.log('count',count)
        // console.log('activeTag',activeTag)
        // console.log(count == activeTag.length ? true : false)

     
      rl.close();
    });
}

function case2() {
    console.log('[“TH19”, “SG20” , “TH2”]')
    console.log(['TH19', 'SG20' , 'TH2'].sort((a, b) =>  a.localeCompare(b, undefined, { numeric: true })) )

    console.log('“TH10”, “TH3Netflix” , “TH1”, “TH7”')
    console.log(['TH1','TH3Netflix', 'TH7' , 'TH10'].sort((a, b) =>  a.localeCompare(b, undefined, { numeric: true })) )
}

function case3() {

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    
    rl.question("input for search ['Mother', 'Think', 'Worthy', 'Apple', 'Android'] : ", (answer) => {

        rl.question("max: ", (maxInput) => {
            const max: number = Number(maxInput)
            const keyword:string = answer
    
            const word: string[] = ['Mother', 'Think', 'Worthy', 'Apple', 'Android']
            
            const afterSearch = word.map((i:string) => {
    
                const arrChar = i.toLowerCase().split('')
                const arrKeyWord = keyword.toLowerCase().split('')
    
                if (arrKeyWord.every(item => arrChar.includes(item))) {
                    const startIndex = arrChar.findIndex((i:string) => i === arrKeyWord[0])
    
                    let checkEachAWord: boolean[] = [];
                    arrKeyWord.forEach((j:string, jIndex:number) => {
                        if (arrChar[startIndex + jIndex] == j) {
                            checkEachAWord.push(true)
                        } else {
                            checkEachAWord.push(false)
                        }
                    })
                    
                    return checkEachAWord.filter((i:boolean) => i === true) ? i : false;
                }
                // console.log('arrChar', arrChar)
                // console.log('arrKeyWord', arrKeyWord)
            }).filter(Boolean);  
    
            console.log(afterSearch.slice(0, max).filter((w): w is string => Boolean(w)).sort((a, b) => {
                const aIndex = a.toLowerCase().indexOf(keyword);
                const bIndex = b.toLowerCase().indexOf(keyword);

                if (aIndex === -1) return 1;
                if (bIndex === -1) return -1;

                return aIndex - bIndex;
            }))
            rl.close();
        })
        
       
    })
}

function case4 () {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    rl.question("input : ", (number) => {

        const num:number = Number(number)
        type key =  1 | 4 | 5 | 9 | 10 | 40 | 50 | 90 | 100 | 400 | 500 | 900 | 1000;
        const objData: Record<key, string> = { 
            1: 'I',
            4: 'IV',
            5: 'V',
            9: 'IX',
            10: 'X',
            40: 'XL',
            50: 'L',
            90: 'XC',
            100: 'C',
            400: 'CD',
            500: 'D',
            900: 'CM',
            1000: 'M'
        };
        
        const unit:number = Math.floor( num ) % 10 
        const ten:number = Math.floor( num/10) % 10 
        const hun:number = Math.floor( num/100 ) % 10 
        const thou:number = Math.floor( num/1000 ) % 10
        const group:number[] = [ thou*1000, hun*100,  ten*10 , unit]
        console.log(group)
        const convertToArr = Object.keys(objData).map(Number).sort((a, b) => b - a) as key[];
        
        let i:number= 0;
        const result:string[] = [];
        group.forEach((item:number)=> {
            let tempNumber:number =  item;
            for(i ; i < convertToArr.length ; i++) {
                if (tempNumber){
                    
                    if (tempNumber >= convertToArr[i]){
                        if ((tempNumber - convertToArr[i]) == 0) {
                            console.log('convertToArr[i]',{
                                tempNumber: tempNumber,
                                c1: convertToArr[i],
                                c2: objData[convertToArr[i] as key],
                            })
                            result.push(objData[convertToArr[i] as key])
                            break;
                        }else{
                             result.push(objData[convertToArr[i] as key])
                            tempNumber = tempNumber - convertToArr[i];
                            i = -1;
                        }
                    }
                }
            }

        })
        console.log('result', result.join(''))
        rl.close();
    })
    
}

function case5 () {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    rl.question("input positive: ", (number) => {

        if (Number(number) < 0 ) {
            console.log('ผิด')
            rl.close();
        }
        
        console.log(String(number).split('').map(Number).sort((a, b) => b - a).join(''))
        rl.close();
    })
}
function case6 () {

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    rl.question("input number : ", (number) => {
        rl.question("input size: ", (inputSize) => {
            
            let arrNum:number[] = String(number).split(",").map((i:string) => Number(i))

            const size:number = Number(inputSize)

            for (let i:number = 3; i < size; i++) {
                arrNum[i] = arrNum[i - 1] + arrNum[i - 2] + arrNum[i - 3];
            }
            console.log(arrNum)
            rl.close();
        })
    })

    
}

const mode = process.argv[2];

switch (mode) {
  case "1":
    case1();
    break;
  case "2":
    case2();
    break;
  case "3":
    case3();
  case "4":
    case4();
    break;
  case "5":
    case5();
    break;
  case "6":
    case6();
    break;
  default:
    console.log("ไม่มี");
}