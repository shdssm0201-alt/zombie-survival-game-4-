# 🧟 좀비 생존 선택 게임

## 실행 방법

### 사전 준비
- [Node.js LTS](https://nodejs.org) 설치 필요 (v18 이상 권장)

### Windows
`start.bat` 파일을 더블클릭하거나, 터미널에서:
```
start.bat
```

### Mac / Linux
터미널에서:
```bash
chmod +x start.sh
./start.sh
```

### 수동 실행
```bash
npm install
npm run dev
```

### 접속
브라우저에서 **http://localhost:3000** 으로 접속

---

## 게임 구성
- **총 7판**: 무작위 3판 + 키·몸무게·나이 조건 2판 + 캐릭터 능력 2판
- **캐릭터 12명** (3×4 그리드)
- 매 게임마다 시나리오가 무작위로 배정됩니다

## 파일 구조
```
├── app/              # Next.js 페이지
├── components/game/  # 게임 컴포넌트
├── lib/
│   ├── game-data.ts  # 캐릭터·시나리오 데이터
│   └── game-logic.ts # 게임 로직
└── types/game.ts     # 타입 정의
```
