const factorNames = {
  fragmentation: '서식지 파편화',
  climateChange: '기후 변화',
  invasiveSpecies: '외래종 유입',
  pollution: '오염 수준',
};

// 나중에 이 함수의 내부만 OpenAI API 호출로 바꾸면 UI 코드는 그대로 사용할 수 있습니다.
export function generateMockAIAnalysis(variables, results) {
  const harmfulFactors = Object.entries(variables)
    .filter(([key]) => key !== 'restoration')
    .sort((a, b) => b[1] - a[1]);
  const [mainFactorKey, mainFactorValue] = harmfulFactors[0];
  const mainFactor = factorNames[mainFactorKey];

  const status = results.ecosystemHealth >= 70
    ? '전반적으로 안정적이지만 지속적인 관리가 필요한 상태입니다.'
    : results.ecosystemHealth >= 40
      ? '일부 지표가 약화되어 선제적인 관리가 필요한 상태입니다.'
      : '생태계 기능이 크게 저하되어 적극적인 복원이 필요한 상태입니다.';

  const causes = {
    fragmentation: '숲이 여러 조각으로 나뉘면 생물의 이동과 번식이 어려워지고 개체군이 고립됩니다.',
    climateChange: '온도와 강수 패턴의 변화는 생물의 서식 조건과 탄소 순환을 불안정하게 만듭니다.',
    invasiveSpecies: '외래종은 토착종과 먹이·공간을 경쟁하며 먹이그물의 균형을 바꿀 수 있습니다.',
    pollution: '오염 물질은 토양과 물의 질을 낮추고 생물의 생존과 번식을 방해합니다.',
  };

  return {
    summary: `생태계 건강 점수는 ${results.ecosystemHealth}점입니다. ${status}`,
    mainProblem: `${mainFactor}(${mainFactorValue}점)가 현재 가장 큰 압력 요인입니다.`,
    cause: causes[mainFactorKey],
    strategies: [
      '단절된 숲 사이에 생태 통로를 만들고 핵심 서식지를 보호합니다.',
      '외래종과 오염원을 정기적으로 조사하고 우선 지역부터 줄여 나갑니다.',
      `복원 노력을 현재 ${variables.restoration}점에서 단계적으로 높이고 변화를 꾸준히 기록합니다.`,
    ],
    conclusion: `가장 먼저 ${mainFactor}을 줄이면서 서식지 연결성과 복원 노력을 함께 높이는 것이 효과적입니다.`,
  };
}
