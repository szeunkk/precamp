Math.random()
// 0.3041154126067728
Math.random() * 1000000
// 122884.14368659716
Math.floor(Math.random() * 1000000)
// 865907
const 나의인증번호 = Math.random() * 1000000
// undefined
Math.floor(나의인증번호)
// 932414
String(Math.floor(Math.random() * 1000000))
// '600283'
String(Math.floor(Math.random() * 1000000))
// '457924'
String(Math.floor(Math.random() * 1000000))
// '928195'
String(Math.floor(Math.random() * 1000000))
// '460196'
String(Math.floor(Math.random() * 1000000)).padStart(6, "0")
// '722268'
String(Math.floor(Math.random() * 1000000)).padStart(6, "0")
// '086428'
String(Math.floor(Math.random() * 1000000)).padStart(6, "0")
// '082218'
String(Math.floor(Math.random() * 1000000)).padStart(6, "0")
// '590283'
const 나의인증번호 = String(Math.floor(Math.random() * 1000000)).padStart(6, "0")
// undefined
나의인증번호
// '013122'
function 인증번호생성(){
    const 나의인증번호 = String(Math.floor(Math.random() * 1000000)).padStart(6, "0")
    console.log(나의인증번호)
}
// undefined
인증번호생성()
// VM974:3 435283
// undefined
인증번호생성()
// VM974:3 364263
// undefined
인증번호생성()
// VM974:3 996980
// undefined
인증번호생성()
// VM974:3 916246
// undefined
인증번호생성()
// VM974:3 393265
// undefined
인증번호생성()
// VM974:3 705755
// undefined
인증번호생성()
// VM974:3 103498
// undefined
인증번호생성()
// VM974:3 757846
// undefined
인증번호생성()
// VM974:3 232995
// undefined