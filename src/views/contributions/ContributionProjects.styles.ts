import styled from "@emotion/styled";

// Restore the project cards and PR rows from before the legacy CSS removal.
export const ContributionProjects = styled.section`
  display: grid;
  gap: ${({ theme }) => theme.spacing.px24}px;
  .contribution-project-list {
    display: grid;
    gap: 16px;
  }
  .contribution-project-card {
    background: #fff;
    border: 1px solid #e0e5e1;
    border-radius: 16px;
    overflow: hidden;
  }
  .contribution-project-card > header {
    display: grid;
    grid-template-columns: 52px minmax(0,1fr) auto auto;
    align-items: center;
    gap: 16px;
    padding: 22px 24px;
  }
  .contribution-project-card header > img {
    width: 52px;
    height: 52px;
    border-radius: 13px;
    object-fit: cover;
    border: 1px solid #e4e8e5;
  }
  .contribution-project-title span {
    color: #32805b;
    font-size: 11px;
    font-weight: 750;
  }
  .contribution-project-title h3 {
    margin: 3px 0 5px;
    font-size: 18px;
  }
  .contribution-project-title p {
    color: #7a837e;
    font-size: 12px;
    margin: 0;
  }
  .contribution-project-diff {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    justify-self: end;
    gap: 16px;
    min-width: 96px;
    font-size: 13px;
    font-weight: 700;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .contribution-project-diff strong {
    color: #1a7f37;
  }
  .contribution-project-diff span {
    font-weight: inherit;
  }
  .contribution-hide-button {
    border: 1px solid #e1e5e2;
    background: #fff;
    color: #68716c;
    padding: 8px 11px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 12px;
  }
  .contribution-hide-button:hover {
    color: #b42318;
    border-color: #f1b9b4;
  }
  .contribution-pr-list {
    border-top: 1px solid #edf0ed;
  }
  .contribution-pr-row {
    width: 100%;
    display: grid;
    grid-template-columns: 64px minmax(0,1fr) auto 18px;
    gap: 12px;
    align-items: center;
    padding: 13px 24px;
    border: 0;
    border-bottom: 1px solid #f0f2f0;
    background: #fff;
    text-align: left;
    color: inherit;
    text-decoration: none;
    cursor: pointer;
  }
  .contribution-pr-row:hover {
    background: #f8faf8;
  }
  .contribution-pr-row > span {
    font-size: 11px;
    font-weight: 800;
  }
  .contribution-pr-row .is-merged {
    color: #8250df;
  }
  .contribution-pr-row .is-open {
    color: #1a7f37;
  }
  .contribution-pr-row .is-closed {
    color: #cf222e;
  }
  .contribution-pr-row strong {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 13px;
  }
  .contribution-pr-row small {
    color: #858d88;
  }
  .contribution-expand-button {
    width: 100%;
    border: 0;
    background: #fafbfa;
    padding: 11px;
    color: #52645b;
    font-weight: 700;
    cursor: pointer;
  }
  .contribution-hidden-projects {
    margin-top: 26px;
    padding: 18px 20px;
    border: 1px solid #e1e5e2;
    border-radius: 14px;
    background: #fff;
  }
  .contribution-hidden-projects summary {
    cursor: pointer;
    font-weight: 800;
  }
  .contribution-hidden-projects ul {
    list-style: none;
    padding: 12px 0 0;
    margin: 0;
  }
  .contribution-hidden-projects li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
    border-top: 1px solid #eef0ee;
  }
  .contribution-hidden-projects li div {
    display: flex;
    flex-direction: column;
  }
  .contribution-hidden-projects li span {
    color: #818984;
    font-size: 12px;
  }
  .contribution-hidden-projects li button {
    border: 1px solid #d8ded9;
    background: #fff;
    border-radius: 6px;
    padding: 5px 8px;
    color: #52605a;
    font-family: inherit;
    font-size: 11px;
    font-weight: 600;
    line-height: 1.2;
    cursor: pointer;
  }
  .contribution-project-title h3 { font-weight: 600; overflow-wrap: anywhere; }
  .contribution-additions { color: ${({ theme }) => theme.colors.status.open}; }
  .contribution-deletions { color: ${({ theme }) => theme.colors.status.closed}; }
  .mypage-empty {
    display: grid;
    justify-items: center;
    gap: ${({ theme }) => theme.spacing.px8}px;
    padding: ${({ theme }) => theme.spacing.px24}px;
    background: ${({ theme }) => theme.colors.background.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.large}px;
    text-align: center;
  }

  @media (max-width: 720px) {
    .contribution-project-card > header {
      grid-template-columns: 44px minmax(0,1fr);
      padding: 18px;
    }
    .contribution-project-card header > img {
      width: 44px;
      height: 44px;
    }
    .contribution-project-diff, .contribution-hide-button {
      grid-column: 2;
    }
    .contribution-project-diff {
      justify-self: end;
    }
    .contribution-hide-button {
      justify-self: start;
    }
    .contribution-pr-row {
      grid-template-columns: 58px minmax(0,1fr) 16px;
      padding: 13px 18px;
    }
    .contribution-pr-row small {
      display: none;
    }
  }
`;
