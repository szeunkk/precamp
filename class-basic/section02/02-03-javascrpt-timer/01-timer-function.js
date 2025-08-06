// 분: 60으로 나눈 몫, 초: 60으로 나눈 나머지
function 나의기능(){
    alert("기능이 실행됐어요.")
}
// undefined
나의기능()
// undefined
setTimeout(나의기능,3000) //setTimeout을 입력할 때, 기능에서는 소괄호()입력하지 않아도 됌, 시간 입력시에는 밀리초
// 3
setInterval(나의기능,2000)
// 4
clearInterval(4) //위에 적힌 인터벌 아이디?를 지워주는 역할
// undefined
