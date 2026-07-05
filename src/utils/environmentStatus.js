// 교사가 단계 이름이나 설명을 바꾸기 쉽도록 모든 상태 문구를 한곳에 모았습니다.
// 배열 순서는 0~20, 21~40, 41~60, 61~80, 81~100 구간과 대응합니다.
export const environmentStatus = {
  fragmentation: {
    label: '서식지 파편화',
    positive: false,
    levels: [
      { name: '연결된 숲', description: '숲이 거의 단절되지 않아 동물이 자유롭게 이동하고 식물이 넓게 번식할 수 있습니다.' },
      { name: '대체로 연결됨', description: '작은 도로나 빈터가 있지만 숲 사이 이동 경로가 충분히 남아 있습니다.' },
      { name: '일부 단절됨', description: '숲이 여러 구역으로 나뉘었지만 몇몇 생태 통로가 개체군을 연결합니다.' },
      { name: '심하게 파편화됨', description: '숲 조각 사이 거리가 멀어지고 생물의 이동과 짝 찾기가 어려워집니다.' },
      { name: '대부분 파편화됨', description: '작고 고립된 숲만 남아 개체군 고립과 지역 멸종 가능성이 매우 높습니다.' },
    ],
  },
  climateChange: {
    label: '기후 변화',
    positive: false,
    levels: [
      { name: '안정적인 기후', description: '기온과 강수 패턴이 안정적이며 생물의 계절 활동도 평년과 비슷합니다.' },
      { name: '미세한 변화', description: '개화와 이동 시기가 조금 달라지지만 생태계가 대부분 적응할 수 있습니다.' },
      { name: '뚜렷한 변화', description: '더위와 강수 변화가 잦아 일부 종의 서식 범위와 활동 시기가 달라집니다.' },
      { name: '강한 기후 압력', description: '폭염과 가뭄이 반복되어 수분 부족과 먹이 시기 불일치가 나타납니다.' },
      { name: '극심한 기후 위기', description: '극한 기상이 빈번하고 다수 종의 생존 조건과 탄소 순환이 크게 흔들립니다.' },
    ],
  },
  invasiveSpecies: {
    label: '외래종 유입',
    positive: false,
    levels: [
      { name: '외래종 미발견', description: '외래종의 영향이 거의 없고 토착종 중심의 생태 관계가 유지됩니다.' },
      { name: '소수 관찰됨', description: '일부 외래종이 발견되지만 토착종과 먹이그물에 미치는 영향은 제한적입니다.' },
      { name: '확산 중', description: '외래종이 여러 구역으로 퍼지며 토착종과 먹이·공간을 경쟁하기 시작합니다.' },
      { name: '우점 범위 확대', description: '외래종이 넓은 지역을 차지해 토착종의 개체 수와 먹이그물 균형이 약해집니다.' },
      { name: '토착종을 압도함', description: '외래종이 생태계를 지배하며 토착종의 생존과 기존 먹이 관계를 심각하게 위협합니다.' },
    ],
  },
  pollution: {
    label: '오염 수준',
    positive: false,
    levels: [
      { name: '청정한 환경', description: '물과 토양이 깨끗해 다양한 생물이 안전하게 먹고 번식할 수 있습니다.' },
      { name: '낮은 오염', description: '국지적인 오염 흔적이 있으나 생태계 기능에 미치는 영향은 작습니다.' },
      { name: '오염 징후', description: '일부 하천과 토양에서 오염이 관찰되어 민감한 생물부터 영향을 받습니다.' },
      { name: '높은 오염', description: '물과 토양의 질이 낮아져 생물의 건강과 번식 성공률이 감소합니다.' },
      { name: '심각한 오염', description: '오염 물질이 넓게 축적되어 서식지 기능과 여러 생물의 생존을 위협합니다.' },
    ],
  },
  restoration: {
    label: '복원 노력',
    positive: true,
    levels: [
      { name: '관리 활동 없음', description: '보호와 복원 활동이 거의 없어 훼손된 지역이 자연적으로 회복되기 어렵습니다.' },
      { name: '기초 관리 시작', description: '일부 지역에서 조사와 정화가 시작됐지만 연결된 복원 체계는 아직 부족합니다.' },
      { name: '지역 단위 복원', description: '나무 심기와 오염 제거, 작은 생태 통로 조성이 여러 구역에서 진행됩니다.' },
      { name: '적극적인 복원', description: '핵심 서식지를 보호하고 생태 통로와 토착종 복원을 지속적으로 확대합니다.' },
      { name: '광범위한 복원', description: '숲 전체를 연결하는 장기 관리로 서식지와 생물 개체군이 빠르게 회복됩니다.' },
    ],
  },
};

export const statusColors = {
  good: { badge: 'bg-emerald-100 text-emerald-800', panel: 'border-emerald-100 bg-emerald-50/70', dot: '#10b981' },
  fair: { badge: 'bg-lime-100 text-lime-800', panel: 'border-lime-100 bg-lime-50/70', dot: '#84cc16' },
  watch: { badge: 'bg-amber-100 text-amber-800', panel: 'border-amber-100 bg-amber-50/70', dot: '#f59e0b' },
  poor: { badge: 'bg-orange-100 text-orange-800', panel: 'border-orange-100 bg-orange-50/70', dot: '#f97316' },
  danger: { badge: 'bg-rose-100 text-rose-800', panel: 'border-rose-100 bg-rose-50/70', dot: '#f43f5e' },
};

export function getLevelIndex(value) {
  if (value <= 20) return 0;
  if (value <= 40) return 1;
  if (value <= 60) return 2;
  if (value <= 80) return 3;
  return 4;
}

export function getVariableStatus(key, value) {
  const definition = environmentStatus[key];
  const levelIndex = getLevelIndex(value);
  // 압력 변수는 낮을수록 좋고, 복원 노력만 높을수록 좋습니다.
  const visualIndex = definition.positive ? 4 - levelIndex : levelIndex;
  const tone = ['good', 'fair', 'watch', 'poor', 'danger'][visualIndex];

  return { ...definition.levels[levelIndex], levelIndex, tone, color: statusColors[tone] };
}

