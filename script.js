console.log("CS2 WORLD 웹사이트가 실행되었습니다!");
function showMessage() {
    const messages = [
        " 기하지 마세요! 계속 연습하세요!",
        " 에임 연습이 실력 향상의 시작입니다!",
        " 좋은 팀워크가 승리를 만듭니다!",
        " 오늘도 최고의 플레이를 보여주세요!",
        " 천천히 연습하면 실력이 늘어납니다!"
    ];
    const randomNumber = Math.floor(
        Math.random() * messages.length
    );
    alert(messages[randomNumber]);
}
