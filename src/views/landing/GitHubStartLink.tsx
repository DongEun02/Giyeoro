"use client";

import styled from "@emotion/styled";
import { ActionLink } from "../../components/ui/Action";

const StartLink = styled(ActionLink)({
  "@media (max-width: 767px)": { width: "100%" }
});

export function GitHubStartLink() {
  return (
    <StartLink href="/contributions">
      <img src="/landing/github.svg" width={20} height={20} alt="" />
      GitHub로 시작하기
    </StartLink>
  );
}
