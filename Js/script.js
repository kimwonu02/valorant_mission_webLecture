const pickHistory = []
// 1. 랜덤 미션 목록
const missions = {

    // 쉬운 미션
    easy: [
        "팀원에게 무기 구매해 주기",
        "한 라운드 동안 점프하지 않기",
        "팀원에게 적 위치 브리핑하기",
        "한 라운드 동안 걷기만 하기",
        "스킬을 한 번 이상 사용하기",
        "본인이 스파이크 설치하기"
    ],

    // 보통 미션
    normal: [
        "헤드샷 3킬 달성하기",
        "스킬로 적 처치하기",
        "한 라운드에 3킬 하기",
        "산탄총으로 적 처치하기",
        "한 라운드 노 데스 하기",
        "주운 상대 무기로 적 처치하기"
    ],

    // 어려운 미션
    hard: [
        "한 라운드에 4킬 하기",
        "체력이 30 이하인 적 2명 처치하기",
        "스킬로 클러치 하기",
        "불리한 라운드 절약왕하기",
        "한 게임에서 MVP 달성하기",
        "헤드샷 퍼센트 30프로 이상 달성하기"
    ]

};

// 2. 랜덤 요원 목록
const agents = [
    "제트",
    "레이나",
    "세이지",
    "피닉스",
    "소바",
    "브리치",
    "사이퍼",
    "킬조이",
    "레이즈",
    "오멘",
    "브림스톤",
    "바이퍼",
    "요루",
    "아스트라",
    "케이/오",
    "스카이",
    "체임버",
    "네온",
    "페이드",
    "하버",
    "게코",
    "데드록",
    "아이소",
    "클로브",
    "바이스",
    "테호",
    "웨이레이",
    "비토",
    "믹스",
    "허시"
];

// 3. 랜덤 총기 목록
const weapons = [
    "밴달",
    "팬텀",
    "클래식",
    "쇼티",
    "프렌지",
    "고스트",
    "셰리프",
    "스펙터",
    "불독",
    "아레스",
    "가디언",
    "아웃로",
    "마샬",
    "오퍼레이터",
    "저지",
    "버키"
];

// 4. 랜덤 뽑기 함수
function randomPick() {

    // 선택한 난이도 가져오기
    const difficulty = document.getElementById("difficulty").value;
    // 미션 난이도에 따른 제목 변경
    const missionTitle = document.getElementById("mission-title");

    if(difficulty === "easy"){
        missionTitle.textContent = "EASY MISSION";
    }
    else if(difficulty === "normal"){
        missionTitle.textContent = "NORMAL MISSION";
    }
    else if(difficulty === "hard"){
        missionTitle.textContent = "HARD MISSION";
    }

    // 선택한 난이도의 미션 목록 가져오기
    const missionList = missions[difficulty];
    // 미션 랜덤 선택
    const randomMission = missionList[
        Math.floor(Math.random() * missionList.length)
    ];

    // 요원 랜덤 선택
    const randomAgent = agents[
        Math.floor(Math.random() * agents.length)
    ];

    // 총기 랜덤 선택
    const randomWeapon = weapons[
        Math.floor(Math.random() * weapons.length)
    ];

    pickHistory.unshift({
        mission:randomMission,
        agent:randomAgent,
        weapon:randomWeapon
    })

    // 기록을 브라우저에 저장 ai 도움 참조 JSON.stringify()는 배열이나 객체를 문자열로 변환하는 기능을 함을 배웠음
    localStorage.setItem("pickHistory", JSON.stringify(pickHistory));

    displayHistory();

    // HTML 화면에 결과 출력
    document.getElementById("mission-result").textContent = randomMission;
    document.getElementById("agent-result").textContent = randomAgent;
    document.getElementById("weapon-result").textContent = randomWeapon;

    
}

//개별적 삭제 기능
function deleteHistory(index) {

    pickHistory.splice(index, 1);

    localStorage.setItem("pickHistory", JSON.stringify(pickHistory));

    displayHistory();
}

//전체 삭제 기능
function clearHistory() {

    pickHistory.length = 0;

    localStorage.setItem("pickHistory", JSON.stringify(pickHistory));

    displayHistory();
}

// 리셋 버튼 기능
function resetPick(){
    document.getElementById("mission-result").textContent = "랜덤 미션";
    document.getElementById("agent-result").textContent = "랜덤 요원";
    document.getElementById("weapon-result").textContent = "랜덤 총기";
    document.getElementById("mission-title").textContent = "MISSION";
}

function displayHistory(){

    const historyList = document.getElementById("history-list");

    historyList.innerHTML = "";

    if (pickHistory.length === 0){
        historyList.innerHTML = "<p>아직 뽑기 기록이 없습니다.</p>";
        return;
    }

    pickHistory.forEach(function(pick, index){

        const historyItem = document.createElement("div");

        historyItem.classList.add("history-item");

        historyItem.innerHTML = `
            <h3>PICK #${pickHistory.length - index}</h3>
            <p>MISSION:${pick.mission}</p>
            <p>AGENT: ${pick.agent}</p>
            <p>WEAPON: ${pick.weapon}</p>
            <button class="delete-button" onclick="deleteHistory(${index})">삭제</button>
        `;

        historyList.appendChild(historyItem);
    });
}

//카드에 마우스가 올라갔을때 이벤트리스너 적용
const cards = document.querySelectorAll(".pick-card");

cards.forEach(function(card) {

    card.addEventListener("mouseover", function(){
        card.style.transform = "translateY(-8px)";
        card.style.borderColor = "#ff4655";
        card.style.transition = "0.3s";
    });

    card.addEventListener("mouseout", function(){
        card.style.transform = "translateY(0)";
        card.style.borderColor = "";
    })
});
//버튼에 마우스가 올라갔을때 이벤트리스너 적용
const button = document.querySelectorAll("button:not(.delete-button)");

button.forEach(function(button){
    button.addEventListener("mouseover",function(){
        button.style.backgroundColor = "#d93645";
        button.style.transform = "scale(1.05)";
        button.style.transition = "0.3s";
    })

    button.addEventListener("mouseout", function(){
        button.style.backgroundColor = "";
        button.style.transform = "scale(1)";
    })
});

