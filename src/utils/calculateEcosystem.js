// 모든 점수가 교육용 지표 범위(0~100)를 벗어나지 않도록 제한합니다.
const clamp = (value) => Math.min(100, Math.max(0, value));

export function calculateEcosystem(variables) {
  const { fragmentation, climateChange, invasiveSpecies, pollution, restoration } = variables;

  // 각 환경 변수가 생태계에 주는 영향을 가중치로 계산합니다.
  const biodiversity = clamp(
    100 - fragmentation * 0.3 - climateChange * 0.2 - invasiveSpecies * 0.25
      - pollution * 0.2 + restoration * 0.25,
  );

  const foodWebStability = clamp(
    100 - invasiveSpecies * 0.35 - pollution * 0.25 - fragmentation * 0.25
      + restoration * 0.2,
  );

  const extinctionRisk = clamp(
    fragmentation * 0.3 + climateChange * 0.25 + invasiveSpecies * 0.25
      + pollution * 0.2 - restoration * 0.2,
  );

  const carbonStorage = clamp(
    100 - fragmentation * 0.35 - climateChange * 0.25 - pollution * 0.15
      + restoration * 0.25,
  );

  const ecosystemHealth = clamp(
    (biodiversity + foodWebStability + carbonStorage + (100 - extinctionRisk)) / 4,
  );

  // 계산 정밀도는 유지하고, 화면에 보여줄 최종 값만 정수로 반올림합니다.
  return Object.fromEntries(
    Object.entries({ biodiversity, foodWebStability, extinctionRisk, carbonStorage, ecosystemHealth })
      .map(([key, value]) => [key, Math.round(value)]),
  );
}
