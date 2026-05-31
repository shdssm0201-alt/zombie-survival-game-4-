#!/bin/bash
echo "================================================"
echo "    좀비 생존 선택 게임 - 로컬 서버 시작"
echo "================================================"
echo ""

# Node.js 확인
if ! command -v node &> /dev/null; then
    echo "[오류] Node.js가 설치되어 있지 않습니다."
    echo "  https://nodejs.org 에서 LTS 버전을 설치해주세요."
    exit 1
fi

echo "[1/2] 패키지 설치 중... (최초 1회만 실행됩니다)"
npm install

echo ""
echo "[2/2] 게임 서버 시작 중..."
echo ""
echo " 브라우저에서 아래 주소로 접속하세요:"
echo " >>  http://localhost:3000"
echo ""
echo " 종료하려면 Ctrl+C 를 누르세요."
echo ""
npm run dev
