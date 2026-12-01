
const characters = [

    // 1부 - 팬텀 블러드

    ["죠나단 죠스타", "male", 1],
    ["디오 브란도", "male", 1],
    ["윌 A. 체펠리", "male", 1],
    ["로버트 E.O. 스피드왜건", "male", 1],
    ["에리나 펜들턴", "female", 1],
    ["브루포드", "male", 1],
    ["타커스", "male", 1],
    ["왕 첸", "male", 1],
    ["다이어", "male", 1],
    ["스트레이초", "male", 1],
    ["톤페티", "male", 1],
    ["다리오 브란도", "male", 1],
    ["죠지 죠스타 1세", "male", 1],

    // 2부 - 전투조류

    ["죠셉 죠스타", "male", 2],
    ["시저 안토니오 체펠리", "male", 2],
    ["리사리사", "female", 2],
    ["루돌 폰 슈트로하임", "male", 2],
    ["카즈", "male", 2],
    ["에시디시", "male", 2],
    ["와무우", "male", 2],
    ["산타나", "male", 2],
    ["수지Q", "female", 2],
    ["스모키 브라운", "male", 2],
    ["로긴즈", "male", 2],
    ["메시나", "male", 2],
    ["마리오 체펠리", "male", 2],
    ["와이어드 벡", "male", 2],
    ["로버트 E.O. 스피드왜건 (2부)", "male", 2],
    ["에리나 펜들턴 (2부)", "female", 2],
    ["스트레이초 (2부)", "male", 2],
    ["죠지 죠스타 2세", "male", 2],
    ["도노반", "male", 2],
    ["마르크", "male", 2],

    // 3부 - 스타더스트 크루세이더즈

    ["쿠죠 죠타로", "male", 3],
    ["죠셉 죠스타 (3부)", "male", 3],
    ["카쿄인 노리아키", "male", 3],
    ["장 피에르 폴나레프", "male", 3],
    ["무함마드 압둘", "male", 3],
    ["DIO", "male", 3],
    ["쿠죠 홀리", "female", 3],
    ["수지Q (3부)", "female", 3],
    ["홀 호스", "male", 3],
    ["은두르", "male", 3],
    ["바닐라 아이스", "male", 3],
    ["다니엘 J. 다비", "male", 3],
    ["테렌스 T. 다비", "male", 3],
    ["머라이어", "female", 3],
    ["미들러", "female", 3],
    ["엔야 가일", "female", 3],
    ["알레시", "male", 3],
    ["오잉고", "male", 3],
    ["보잉고", "male", 3],
    ["스틸리 댄", "male", 3],
    ["J. 가일", "male", 3],
    ["아라비아 팟초", "male", 3],
    ["러버 소울", "male", 3],
    ["저주의 데보", "male", 3],
    ["네나", "female", 3],
    ["말레나", "female", 3],
    ["셰리 폴나레프", "female", 3],
    ["로제스", "male", 3],
    ["머라이 앤", "female", 3],
    ["그레이 플라이", "male", 3],
    ["캡틴 테닐", "male", 3],
    ["카메오", "male", 3],
    ["ZZ", "male", 3],
    ["케니 G", "male", 3],
    ["차카", "male", 3],
    ["칸", "male", 3],
    ["윌슨 필립스", "male", 3],

    // 4부 - 다이아몬드는 부서지지 않는다

    ["히가시카타 죠스케", "male", 4],
    ["쿠죠 죠타로 (4부)", "male", 4],
    ["죠셉 죠스타 (4부)", "male", 4],
    ["니지무라 오쿠야스", "male", 4],
    ["히로세 코이치", "male", 4],
    ["키시베 로한", "male", 4],
    ["키라 요시카게", "male", 4],
    ["야마기시 유카코", "female", 4],
    ["니지무라 케이초", "male", 4],
    ["얀구 시게키요", "male", 4],
    ["토니오 트루사르디", "male", 4],
    ["스기모토 레이미", "female", 4],
    ["카와지리 시노부", "female", 4],
    ["카와지리 코사쿠", "male", 4],
    ["카와지리 하야토", "male", 4],
    ["오토이시 아키라", "male", 4],
    ["하자마다 토시카즈", "male", 4],
    ["코바야시 타마미", "male", 4],
    ["츠지 아야", "female", 4],
    ["누 미키타카조 은시", "male", 4],
    ["훈가미 유야", "male", 4],
    ["키라 요시히로", "male", 4],
    ["미야모토 테루노스케", "male", 4],
    ["카타기리 안쥬로", "male", 4],
    ["카네다이치 토요히로", "male", 4],
    ["키노토 마사조", "male", 4],
    ["히가시카타 토모코", "female", 4],
    ["히가시카타 료헤이", "male", 4],
    ["오오야나기 켄", "male", 4],

    // 5부 - 황금의 바람

    ["죠르노 죠바나", "male", 5],
    ["브루노 부차라티", "male", 5],
    ["레오네 아바키오", "male", 5],
    ["귀도 미스타", "male", 5],
    ["나란차 길가", "male", 5],
    ["판나코타 푸고", "male", 5],
    ["트리시 우나", "female", 5],
    ["쿠죠 죠타로 (5부)", "male", 5],
    ["히로세 코이치 (5부)", "male", 5],
    ["장 피에르 폴나레프 (5부)", "male", 5],
    ["디아볼로", "male", 5],
    ["비네거 도피오", "male", 5],
    ["리조토 네로", "male", 5],
    ["프로슈토", "male", 5],
    ["페시", "male", 5],
    ["멜로네", "male", 5],
    ["기아초", "male", 5],
    ["일루조", "male", 5],
    ["포르마조", "male", 5],
    ["초콜라타", "male", 5],
    ["세코", "male", 5],
    ["카르네", "male", 5],
    ["스쿠알로", "male", 5],
    ["티치아노", "male", 5],
    ["살레", "male", 5],
    ["마리오 주케로", "male", 5],
    ["폴포", "male", 5],
    ["페리콜로", "male", 5],
    ["소르베", "male", 5],
    ["젤라토", "male", 5],
    ["도나텔라 우나", "female", 5],
    ["스콜리피", "male", 5],
    ["눈물의 루카", "male", 5],
    ["이름 모를 갱", "male", 5],

    // 6부 - 스톤 오션

    ["쿠죠 죠린", "female", 6],
    ["쿠죠 죠타로 (6부)", "male", 6],
    ["DIO (6부)", "male", 6],
    ["에르메스 코스텔로", "female", 6],
    ["푸 파이터즈", "other", 6],
    ["웨더 리포트", "male", 6],
    ["나르시소 안나수이", "male", 6],
    ["엠포리오 아르니뇨", "male", 6],
    ["엔리코 푸치", "male", 6],
    ["게스", "female", 6],
    ["존갈리 A", "male", 6],
    ["선더 맥퀸", "male", 6],
    ["밀라숀", "female", 6],
    ["랭 랭글러", "male", 6],
    ["스포츠 맥스", "male", 6],
    ["비비아노 웨스트우드", "male", 6],
    ["켄조", "male", 6],
    ["D&G", "male", 6],
    ["구초", "male", 6],
    ["미우미우", "female", 6],
    ["웅가로", "male", 6],
    ["리키엘", "male", 6],
    ["도나텔로 베르사스", "male", 6],
    ["로메오 지소", "male", 6],
    ["글로리아 코스텔로", "female", 6],
    ["페를라 푸치", "female", 6],
    ["죠린의 어머니", "female", 6],
    ["로코 바 로코", "male", 6],
    ["뮤차 뮬러", "male", 6]

];


// 관계성 목록

const relations = [
    "나의 첫사랑",
    "나의 연인",
    "나를 몰래 짝사랑하는 사람",
    "나의 소꿉친구",
    "나를 배신할 사람",
    "나를 위해 목숨을 걸 사람",
    "나와 함께 모험을 떠날 사람"
];


// HTML 요소 불러오기

const form = document.getElementById("testForm");
const result = document.getElementById("result");
const resultList = document.getElementById("resultList");

let currentResults = [];
let currentName = "";
let currentCondition = "";


// 이름을 숫자로 변환

function hashString(text) {

    let hash = 2166136261;

    for (let i = 0; i < text.length; i++) {

        hash ^= text.charCodeAt(i);
        hash = Math.imul(hash, 16777619);

    }

    return hash >>> 0;
}


// 동일한 입력에 동일한 난수 생성

function seededRandom(seed) {

    let state = seed >>> 0;

    return function () {

        state = (
            Math.imul(1664525, state) + 1013904223
        ) >>> 0;

        return state / 4294967296;

    };
}


// 캐릭터 배열 섞기

function shuffle(array, random) {

    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {

        const j = Math.floor(random() * (i + 1));

        [result[i], result[j]] =
            [result[j], result[i]];

    }

    return result;
}


// 결과 생성

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name")
        .value.trim().normalize("NFC");

    const part = document.getElementById("part").value;

    const gender = document.querySelector(
        'input[name="gender"]:checked'
    ).value;

    if (!name) {

        alert("이름을 입력해 주세요!");
        return;

    }

    const candidates = characters.filter(character => {

        const genderMatch =
            gender === "all" || character[1] === gender;

        const partMatch =
            part === "all" ||
            character[2] === Number(part);

        return genderMatch && partMatch;

    });

    if (candidates.length === 0) {

        alert("해당 조건의 캐릭터가 없습니다.");
        return;

    }

    const seed = hashString(
        name + "|" + part + "|" + gender
    );

    const random = seededRandom(seed);

    let pool = shuffle(candidates, random);

    currentResults = [];

    for (let i = 0; i < relations.length; i++) {

        if (pool.length === 0) {

            pool = shuffle(candidates, random);

        }

        const character = pool.pop();

        currentResults.push({

            relation: relations[i],
            character: character[0]

        });

    }

    currentName = name;

    const partText =
        part === "all" ? "PART 01–06" : "PART 0" + part;

    const genderText = {

        all: "전체",
        male: "남성",
        female: "여성"

    }[gender];

    currentCondition = partText + " / " + genderText;

    showResults();

});


// 결과 화면 표시

function showResults() {

    document.getElementById("resultName")
        .textContent = currentName + "'s connections";

    document.getElementById("resultCondition")
        .textContent = currentCondition;

    resultList.innerHTML = "";

    currentResults.forEach((item, index) => {

        const row = document.createElement("div");
        row.className = "result-row";

        const number = document.createElement("span");
        number.className = "number";

        number.textContent =
            String(index + 1).padStart(2, "0");

        const info = document.createElement("div");
        info.className = "result-info";

        const relation = document.createElement("div");
        relation.className = "relation";
        relation.textContent = item.relation;

        const character = document.createElement("div");
        character.className = "character";
        character.textContent = item.character;

        const star = document.createElement("span");
        star.className = "star";
        star.textContent = "★";

        info.append(relation, character);
        row.append(number, info, star);

        resultList.appendChild(row);

    });

    form.hidden = true;
    result.hidden = false;

    window.scrollTo(0, 0);

}


// 결과 복사

document.getElementById("copyButton")
    .addEventListener("click", async function () {

        let text =
            "★ bizarrelations ★\n" +
            currentName + "\n" +
            currentCondition + "\n\n";

        currentResults.forEach(item => {

            text +=
                item.relation + " : " +
                item.character + "\n";

        });

        text += "\n" + window.location.href;

        try {

            await navigator.clipboard.writeText(text);

            alert("결과가 복사되었습니다!");

        } catch (error) {

            alert("복사에 실패했습니다.");

        }

    });


// 다시 하기

document.getElementById("resetButton")
    .addEventListener("click", function () {

        result.hidden = true;
        form.hidden = false;

        window.scrollTo(0, 0);

    });


// 결과 이미지 저장

document.getElementById("saveButton")
    .addEventListener("click", async function () {

        if (document.fonts) {

            await document.fonts.ready;

        }

        const canvas = document.createElement("canvas");

        canvas.width = 900;

        canvas.height =
            440 + currentResults.length * 116;

        const ctx = canvas.getContext("2d");

        ctx.fillStyle = "#dcd9f5";

        ctx.fillRect(
            0, 0, canvas.width, canvas.height
        );

        ctx.fillStyle = "#40358d";
        ctx.font = "600 22px Fredoka, sans-serif";

        ctx.fillText("BIZARRELATIONS / RESULT", 50, 55);
        ctx.fillText("★", 820, 55);

        ctx.fillStyle = "#40358d";

        ctx.beginPath();
        ctx.roundRect(50, 85, 800, 180, 25);
        ctx.fill();

        ctx.fillStyle = "#d7f28b";
        ctx.font = "700 64px Fredoka, sans-serif";

        ctx.fillText("your relations!", 80, 160, 740);

        ctx.fillStyle = "#dcd9f5";
        ctx.font = "500 28px 'Noto Sans KR', sans-serif";

        ctx.fillText(
            currentName + "'s connections",
            80, 210, 740
        );

        ctx.font =
            "22px Fredoka, 'Noto Sans KR', sans-serif";

        ctx.fillText(currentCondition, 80, 245);

        currentResults.forEach((item, index) => {

            const y = 290 + index * 116;

            ctx.fillStyle =
                index % 2 === 0 ? "#f5f3ff" : "#e8e6fa";

            ctx.strokeStyle = "#40358d";
            ctx.lineWidth = 2;

            ctx.beginPath();
            ctx.roundRect(50, y, 800, 102, 20);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#d7f28b";

            ctx.beginPath();
            ctx.arc(100, y + 51, 30, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#40358d";
            ctx.font = "600 24px Fredoka, sans-serif";
            ctx.textAlign = "center";

            ctx.fillText(
                String(index + 1).padStart(2, "0"),
                100, y + 59
            );

            ctx.textAlign = "left";

            ctx.fillStyle = "#7166a9";
            ctx.font = "22px 'Noto Sans KR', sans-serif";

            ctx.fillText(
                item.relation,
                150, y + 36, 620
            );

            ctx.fillStyle = "#40358d";
            ctx.font = "700 30px 'Noto Sans KR', sans-serif";

            ctx.fillText(
                item.character,
                150, y + 76, 620
            );

            ctx.font = "26px sans-serif";
            ctx.fillText("★", 800, y + 60);

        });

        ctx.fillStyle = "#40358d";
        ctx.textAlign = "center";
        ctx.font = "600 20px Fredoka, sans-serif";

        ctx.fillText(
            "BIZARRELATIONS ★ JOJO FAN PROJECT",
            450, canvas.height - 85
        );

        ctx.font = "18px Fredoka, sans-serif";

        ctx.fillText(
            "JOJO'S BIZARRE ADVENTURE / PART 01–06",
            450, canvas.height - 50
        );

        const link = document.createElement("a");

        link.download = "bizarrelations.png";
        link.href = canvas.toDataURL("image/png");

        document.body.appendChild(link);
        link.click();
        link.remove();

    });
