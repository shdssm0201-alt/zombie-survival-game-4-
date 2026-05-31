import { Character, Scenario } from '@/types/game';

// 캐릭터 이미지 URL
const CHARACTER_IMAGES = {
  child: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8%EC%97%AC%EC%9E%90%EC%95%84%EC%9D%B4_%EC%9C%A0%EC%98%88%EB%A6%BC-1wF26pqg3hj8nuiw7G7NyaRnW3Swzl.png',
  student: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/14%EB%82%A8%ED%95%99%EC%83%9D_%EA%B9%80%EC%A7%80%EC%9C%A4-uy90dfrIUV8D63LMH6o4nO1Qpgirth.png',
  collegeStudent: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20%EC%97%AC%EB%8C%80%EC%83%9D_%EA%B9%80%EC%A7%80%EC%9C%A4-uJHfx5HuUX5xef0rQdOguePyJzKfT2.png',
  hairstylist: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/30%EB%AF%B8%EC%9A%A9%EC%82%AC_%EA%B6%8C%EC%98%88%EB%82%98-gAqwuZy4LcL52ej6F6Wkc5Asl0P5gB.png',
  nurse: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/30%EA%B0%84%ED%98%B8%EC%82%AC_%EA%B9%80%EC%A7%80%EC%9A%B0-9bP6vb8hQdKvj6GLFlfw6QZDidmCq9.png',
  police: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/30%EA%B2%BD%EC%B0%B0%EA%B4%80_%EA%B6%8C%EC%98%88%EB%82%98-4W36UwGinrFxTBbsjXdtNrcHCew9cO.png',
  housewife: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/40%EC%A0%84%EC%97%85%EC%A3%BC%EB%B6%80_%EC%9C%A0%EC%98%88%EB%A6%BC-1yRvqpI97gJmHBMcvr0vYzItRY4lTr.png',
  lawyer: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/50%EB%B3%80%ED%98%B8%EC%82%AC_%EA%B9%80%EC%A7%80%EC%9C%A4-t88Ka9g2Kn7QOAkJKj7sRqDb12F3Jk.png',
  navigator: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/60%EB%8C%80%ED%95%AD%ED%95%B4%EC%82%AC_%EA%B9%80%EC%A7%80%EC%9C%A4-FbzMwgtKks6HT2SQLK2LxyZZitWJyt.png',
  researcher: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/70%EC%97%B0%EA%B5%AC%EC%9B%90_%EA%B9%80%EC%A7%80%EC%9A%B0-n7AvCgQOnjYQN8Hmj0uFXRAWurvP3i.png',
  ceo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/80%EC%82%AC%EC%9E%A5_%EA%B6%8C%EC%98%88%EB%82%98-YwcTQlAV3DgAJQGNlVopnr8e81XC7B.png',
  migrantWorker: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/40%EC%9D%B4%EC%A3%BC%EB%85%B8%EB%8F%99%EC%9E%90_%EA%B9%80%EC%A7%80%EC%9C%A4-NzJLbxH3sOK8WxXWn7UoxpZCniJykY.png',
};

// 12명의 캐릭터 데이터 (3x4 그리드)
// 스탯(나이·키·몸무게·성별)은 이미지 기준, 직업·특성은 시나리오 텍스트 파일 기준으로 최종 정합
export const INITIAL_CHARACTERS: Character[] = [
  {
    id: 1,
    name: '초등학생',
    gender: 'female',
    age: 8,
    height: 110,
    weight: 35,
    job: '초등학생',
    specialTrait: '면역보균자',      // 시나리오 캐릭터능력(1) 대상
    imageUrl: CHARACTER_IMAGES.child,
    isAlive: true,
  },
  {
    id: 2,
    name: '학생',
    gender: 'male',
    age: 16,
    height: 150,
    weight: 55,
    job: '학생',
    specialTrait: '',
    imageUrl: CHARACTER_IMAGES.student,
    isAlive: true,
  },
  {
    id: 3,
    name: '대학생',
    gender: 'female',
    age: 21,
    height: 161,
    weight: 59,
    job: '대학생',
    specialTrait: '',
    imageUrl: CHARACTER_IMAGES.collegeStudent,
    isAlive: true,
  },
  {
    id: 4,
    name: '미용사',
    gender: 'female',
    age: 30,
    height: 160,
    weight: 64,
    job: '미용사',
    specialTrait: '암환자',
    imageUrl: CHARACTER_IMAGES.hairstylist,
    isAlive: true,
  },
  {
    id: 5,
    name: '간호사',
    gender: 'female',
    age: 25,
    height: 165,
    weight: 50,
    job: '간호사',
    specialTrait: '미인',            // 시나리오 캐릭터능력(5) 대상
    imageUrl: CHARACTER_IMAGES.nurse,
    isAlive: true,
  },
  {
    id: 6,
    name: '경찰관',
    gender: 'male',
    age: 25,
    height: 188,
    weight: 78,
    job: '경찰관',                   // 시나리오 캐릭터능력(7) 대상
    specialTrait: '전투 능력',
    imageUrl: CHARACTER_IMAGES.police,
    isAlive: true,
  },
  {
    id: 7,
    name: '전업주부',
    gender: 'female',
    age: 40,
    height: 165,
    weight: 50,
    job: '전업주부',
    specialTrait: '',
    imageUrl: CHARACTER_IMAGES.housewife,
    isAlive: true,
  },
  {
    id: 8,
    name: '변호사',
    gender: 'female',
    age: 55,
    height: 170,
    weight: 62,
    job: '변호사',                   // 시나리오 캐릭터능력(2) 대상
    specialTrait: '협상 전문가',
    imageUrl: CHARACTER_IMAGES.lawyer,
    isAlive: true,
  },
  {
    id: 9,
    name: '선장',
    gender: 'male',
    age: 65,
    height: 170,
    weight: 65,
    job: '선장',                     // 시나리오 캐릭터능력(4) 대상
    specialTrait: '알콜 중독자',
    imageUrl: CHARACTER_IMAGES.navigator,
    isAlive: true,
  },
  {
    id: 10,
    name: '연구원',
    gender: 'female',
    age: 70,
    height: 170,
    weight: 75,
    job: '연구원',                   // 시나리오 캐릭터능력(6) 대상
    specialTrait: '바이러스 전문가',
    imageUrl: CHARACTER_IMAGES.researcher,
    isAlive: true,
  },
  {
    id: 11,
    name: '사장',
    gender: 'male',
    age: 85,
    height: 159,
    weight: 44,
    job: '사장',
    specialTrait: '금괴 장소 파악',  // 시나리오 캐릭터능력(8) 대상
    imageUrl: CHARACTER_IMAGES.ceo,
    isAlive: true,
  },
  {
    id: 12,
    name: '이주노동자',
    gender: 'male',
    age: 40,
    height: 169,
    weight: 64,
    job: '이주노동자',
    specialTrait: '',
    imageUrl: CHARACTER_IMAGES.migrantWorker,
    isAlive: true,
  },
];

// ─────────────────────────────────────────────
// 무작위 시나리오 — 4종 중 3판 무작위 배정
// ─────────────────────────────────────────────
export const RANDOM_SCENARIOS: Scenario[] = [
  {
    id: 'random_1',
    category: 'random',
    title: '지하철 탈출',
    description: '아수라장이 된 지하철 역 안, 좀비들이 쫓아오고 있습니다. 이곳을 빠져나가는 문은 안에서만 잠깁니다. 남아서 문을 잠굴 인물 1명을 선택하세요. 해당 인물이 없다면 좌우 상하 인물이 희생됩니다.',
    condition: { type: 'random' },
    fallbackType: 'adjacent',
    fallbackCount: 1,
  },
  {
    id: 'random_2',
    category: 'random',
    title: '동물원 호랑이',
    description: '식량을 구하기 위해 들어간 동물원 안, 탈출한 호랑이가 쫓아오고 있습니다. 굶주린 호랑이를 유인할 인물 1명을 선택하세요. 해당 인물이 없다면 좌우 상하 인물이 희생됩니다.',
    condition: { type: 'random' },
    fallbackType: 'adjacent',
    fallbackCount: 1,
  },
  {
    id: 'random_3',
    category: 'random',
    title: '백화점 발전실',
    description: '생존 물자를 구하기 위해 들어간 백화점 안, 외부 차단벽의 전력이 끊겼습니다. 누군가 어두컴컴한 지하 발전실로 내려가 레버를 올려야 합니다. 지하 발전실로 보낼 인물 1명을 선택하세요. 해당 인물이 없다면 좌우 상하 인물이 희생됩니다.',
    condition: { type: 'random' },
    fallbackType: 'adjacent',
    fallbackCount: 1,
  },
  {
    id: 'random_4',
    category: 'random',
    title: '방공호 부족',
    description: '외부에서 좀비 무리를 소탕하기 위해 무차별 포격을 시작했다는 무전이 들려오고 있습니다. 그러나 현재 이용 가능한 방공호의 수가 제한적입니다. 방공호에 들어가지 않을 인물 1명을 선택하세요. 해당 인물이 없다면 좌우 상하 인물이 희생됩니다.',
    condition: { type: 'random' },
    fallbackType: 'adjacent',
    fallbackCount: 1,
  },
];

// ─────────────────────────────────────────────
// 키·몸무게·나이 시나리오 — 6종 중 2판 무작위 배정
// ─────────────────────────────────────────────
export const ATTRIBUTE_SCENARIOS: Scenario[] = [
  {
    id: 'attr_1',
    category: 'attribute',
    title: '로프 탈출',
    description: '무너지는 건물을 탈출하기 위해, 건물과 건물 사이를 로프로 넘어가야 합니다. 하지만 끊어지기 직전인 로프를 잡고 남아있을 몸무게 70kg 이상의 인물이 필요합니다. 해당 인물 1명을 선택하세요. 해당 인물이 없다면 좌우 상하 인물이 희생됩니다.',
    condition: { type: 'weight_gte', value: 70 },
    fallbackType: 'adjacent',
    fallbackCount: 1,
  },
  {
    id: 'attr_2',
    category: 'attribute',
    title: '독가스 통로',
    description: '위독가스가 가득한 좁은 통로를 통과하여 문을 열어야 합니다. 키 150cm 이하의 인물이 필요합니다. 해당 인물 1명을 선택하세요. 해당 인물이 없다면 무작위로 2명이 희생됩니다.',
    condition: { type: 'height_lte', value: 150 },
    fallbackType: 'random',
    fallbackCount: 2,
  },
  {
    id: 'attr_3',
    category: 'attribute',
    title: '가라앉는 배',
    description: '가라앉는 배에 물이 차오르고 있습니다. 사람들이 탈출하는 사이 뚫린 구멍을 막을 수 있는 20세 미만의 인물 한 명이 필요합니다. 해당 인물이 없다면 무작위로 2명이 희생됩니다.',
    condition: { type: 'age_lt', value: 20 },
    fallbackType: 'random',
    fallbackCount: 2,
  },
  {
    id: 'attr_4',
    category: 'attribute',
    title: '차단벽 지탱',
    description: '안전 구역으로 가기 위한 마지막 차단벽이 내려오고 있습니다. 이 벽을 지탱하고 있으려면 근력과 신체 제어력이 성숙한 30세 이상의 인물이 필요합니다. 해당 인물 1명을 선택하세요. 해당 인물이 없다면 좌우 상하 인물이 희생됩니다.',
    condition: { type: 'age_gte', value: 30 },
    fallbackType: 'adjacent',
    fallbackCount: 1,
  },
  {
    id: 'attr_5',
    category: 'attribute',
    title: '환풍구 탈출',
    description: '출입구가 무너진 건물 1층으로 좀비들이 들이닥치고 있습니다. 유일한 탈출구는 높은 환풍구 뿐이고, 빠져나가기 위해선 발받침대 역할을 해줄 키 170cm 이상의 인물이 필요합니다. 해당 인물 1명을 선택하세요. 해당 인물이 없다면 좌우 상하 인물이 희생됩니다.',
    condition: { type: 'height_gte', value: 170 },
    fallbackType: 'adjacent',
    fallbackCount: 1,
  },
  {
    id: 'attr_6',
    category: 'attribute',
    title: '모터보트',
    description: '홍수로 불어난 강물 위로 좀비들이 쫓아오는 상황, 소형 모터보트를 발견했습니다. 하지만 보트의 연료가 부족해 생존에 불리한 인물들 중 몸무게 60kg 이하의 인물을 먼저 하선시켜야 합니다. 해당 인물 1명을 선택하세요. 해당 인물이 없다면 좌우 상하 인물이 희생됩니다.',
    condition: { type: 'weight_lte', value: 60 },
    fallbackType: 'adjacent',
    fallbackCount: 1,
  },
];

// ─────────────────────────────────────────────
// 캐릭터 능력 시나리오 — 텍스트 파일 원본 기준
// 현재 캐릭터가 보유한 능력만 포함 (5종 중 2판 무작위 배정)
// 제외: 임산부(없음), 건물 청소부(없음), 면역보균자+임산부 선택지(임산부 없음)
// ─────────────────────────────────────────────
export const JOB_SCENARIOS: Scenario[] = [
  {
    id: 'job_1',
    category: 'job',
    title: '변호사 협상',
    description: '세상을 비관한 정신병자가 방화를 저지르려고 합니다. 변호사는 설득을 통해 자신만을 희생하는 협상을 할 수 있습니다. 해당 인물을 선택하세요. 해당 인물이 없다면 무작위로 2명이 희생됩니다.',
    condition: { type: 'job', value: '변호사' },
    fallbackType: 'random',
    fallbackCount: 2,
  },
  {
    id: 'job_2',
    category: 'job',
    title: '폭주 수송선',
    description: '선장실 선원들이 감염되어 폭주하는 수송선이 다리로 돌진하고 있습니다. 배를 운항할 수 있는 선장이 필요합니다. 해당 인물이 없다면 무작위로 3명이 희생됩니다.',
    condition: { type: 'job', value: '선장' },
    fallbackType: 'random',
    fallbackCount: 3,
  },
  {
    id: 'job_3',
    category: 'job',
    title: '갱스터 미인',
    description: '도시를 이동하는 도중 갱스터 집단을 만났습니다. 여기서 제일 아름다운 미인 1명을 내놓으라고 하며, 내놓지 않는다면 위협을 가한다고 합니다. 해당 인물이 없다면 좌우 상하 인물이 희생됩니다.',
    condition: { type: 'trait', value: '미인' },
    fallbackType: 'adjacent',
    fallbackCount: 1,
  },
  {
    id: 'job_4',
    category: 'job',
    title: '연구원 희생',
    description: '바이러스 연구를 하던 도중 사고로 모두가 좀비 바이러스에 감염되었습니다. 백신은 한 개가 모자란 상황, 연구원은 스스로를 희생한다고 합니다. 해당 인물이 없다면 좌우 상하 인물이 희생됩니다.',
    condition: { type: 'job', value: '연구원' },
    fallbackType: 'adjacent',
    fallbackCount: 1,
  },
  {
    id: 'job_5',
    category: 'job',
    title: '경찰 보급',
    description: '경찰관의 무전기로 군대와 연락이 닿았습니다. 보급품은 위험한 지역에 있었지만 경찰관은 자신을 희생하여 보급품을 구해올 것이라고 합니다. 해당 인물이 없다면 좌우 상하 인물이 희생됩니다.',
    condition: { type: 'job', value: '경찰관' },
    fallbackType: 'adjacent',
    fallbackCount: 1,
  },
  {
    id: 'job_6',
    category: 'job',
    title: '금괴 사장님',
    description: '탈수에 걸리지 않기 위해 물을 마셔야 하는 상황입니다. 하지만 어떤 물에는 독이 들어 있으며, 독을 감별할 수 있는 광물을 보유한 보물창고의 장소를 아는 인물이 필요합니다. 해당 인물이 없다면 좌우 상하 인물이 희생됩니다.',
    condition: { type: 'trait', value: '금괴 장소 파악' },
    fallbackType: 'adjacent',
    fallbackCount: 1,
  },
];

// 배경 이미지 URL
export const BACKGROUND_IMAGES = {
  start: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%EC%8B%9C%EC%9E%91%20%EB%B0%B0%EA%B2%BD_%EC%9D%B4%EC%98%88%EB%82%98-GYjWpWz4TEam6TZqiq7FJl7Ru8cEl7.png',
  game: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%EA%B2%8C%EC%9E%84%20%EB%94%94%EC%9E%90%EC%9D%B8%20%EB%B0%B0%EA%B2%BD_%EC%A1%B0%EC%95%84%EB%9E%80-0ehULarUhhSHw3irRnUf6tXyg7mQQd.jpeg',
  uiFrame: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%EA%B2%8C%EC%9E%84%20%ED%8B%80UI%20_%EC%A1%B0%EC%95%84%EB%9E%80.png-VYX1W4fbkDdzmj8UG0o7TZNEVcZiwO.jpeg',
};

// 인트로 미디어 URL
export const INTRO_MEDIA = [
  {
    type: 'video' as const,
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%EA%B2%8C%EC%9E%84%20%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8%20%EC%9D%B8%ED%8A%B8%EB%A1%9C%281%29-PDGzKJE7BPvCXkCmMnRodumuVftGeb.mp4',
  },
  {
    type: 'image' as const,
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%EA%B2%8C%EC%9E%84%20%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8%20%EC%9D%B8%ED%8A%B8%EB%A1%9C%282%29-3cUUc6090Z4EmRVKGJgk6rU6jetT32.png',
  },
  {
    type: 'image' as const,
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%EA%B2%8C%EC%9E%84%20%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8%20%EC%9D%B8%ED%8A%B8%EB%A1%9C%282%29-1-PSwUCwQzcftHqEPxmf5DBakCxRN3D4.png',
  },
  {
    type: 'image' as const,
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%EA%B2%8C%EC%9E%84%20%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8%20%EC%9D%B8%ED%8A%B8%EB%A1%9C%282%29-2-eGZhRhG8tVmyRMlNujJP4iI5Nq0y9n.png',
  },
  {
    type: 'image' as const,
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%EA%B2%8C%EC%9E%84%20%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8%20%EC%9D%B8%ED%8A%B8%EB%A1%9C%282%29-3-DCPd57buTaMMamVpm77I629vQyob6r.png',
  },
];

export const LOGO_IMAGE = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%EB%A1%9C%EA%B3%A0_%20%EC%9D%B4%EC%98%88%EB%82%98-NXAYGu7iv1sTqLPazjiQRi4poFc26O.png';
