'use client';

import styled from '@emotion/styled';
import { ExampleSummary } from './ExampleSummary';
import { GitHubStartLink } from './GitHubStartLink';

const Sharing = styled.section(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing.px24,
  backgroundColor: theme.colors.background.page,
  borderRadius: theme.radius.card,
  padding: theme.spacing.px32,
  '& header': { display: 'grid', gap: theme.spacing.px16 },
  '& header span': {
    ...theme.typography.caption,
    color: theme.colors.action.primary,
  },
  '& h2': theme.typography.display,
  '& header p': {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
  },
  '& > p': { ...theme.typography.caption, color: theme.colors.text.tertiary },
  '@media (max-width: 767px)': {
    padding: theme.spacing.none,
    '& header': {
      paddingBlockStart: theme.spacing.px24,
      paddingInline: theme.spacing.px24,
    },
    '& h2': theme.typography.heading,
    '& > p': {
      paddingBlockEnd: theme.spacing.px24,
      paddingInline: theme.spacing.px24,
    },
  },
}));

const FinalCall = styled.section(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: theme.spacing.px32,
  padding: theme.spacing.px48,
  backgroundColor: theme.colors.background.surface,
  border: `1px solid ${theme.colors.border}`,
  borderRadius: theme.radius.card,
  '& h2': theme.typography.display,
  '& p': {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.px12,
  },
  '@media (max-width: 767px)': {
    flexDirection: 'column',
    alignItems: 'stretch',
    paddingBlock: theme.spacing.px32,
    paddingInline: theme.spacing.px24,
    '& h2': theme.typography.heading,
  },
}));

export function LandingSharing() {
  return (
    <>
      <Sharing aria-labelledby="landing-sharing-title">
        <header>
          <span>CONTRIBUTIONS &amp; SHARING</span>
          <h2 id="landing-sharing-title">
            기여 현황과 공유를
            <br />
            한곳에서.
          </h2>
          <p>
            기여 요약에서 PR 상태를 선택하고, 공개 화면을 확인한 뒤 링크로
            공유하세요.
          </p>
        </header>
        <ExampleSummary wide />
        <p>
          공유 링크에는 생성 시점의 기록이 남습니다. 이후 동기화하거나 공개
          설정을 바꿔도 기존 공유본은 유지돼요.
        </p>
      </Sharing>
      <FinalCall aria-labelledby="landing-start-title">
        <div>
          <h2 id="landing-start-title">
            기여 기록을,
            <br />
            포트폴리오로.
          </h2>
          <p>
            GitHub PR을 정리해
            <br />
            포트폴리오 링크로 공유하세요.
          </p>
        </div>
        <GitHubStartLink />
      </FinalCall>
    </>
  );
}
