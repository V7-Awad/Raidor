import { agentAttackLessons } from "./agent-attacks";
import { capstoneLessons } from "./capstone";
import { cloudAttackLessons } from "./cloud-attacks";
import { embeddingAttackLessons } from "./embedding-attacks";
import { enterpriseAiSecurityLessons } from "./enterprise-ai-security";
import { foundationsLessons } from "./foundations";
import { frameworksLessons } from "./frameworks";
import { k8sAttackLessons } from "./k8s-attacks";
import { labSetupLessons } from "./lab-setup";
import { mcpAttackLessons } from "./mcp-attacks";
import { methodologyLessons } from "./methodology";
import { multiAgentA2ALessons } from "./multi-agent-a2a";
import { ragAttackLessons } from "./rag-attacks";
import { reconLessons } from "./recon";
import { referenceLessons } from "./reference";
import { supplyChainAttackLessons } from "./supply-chain-attacks";
import type { AiRedTeamingLesson } from "./types";

export type { AiRedTeamingLesson, LessonBlock } from "./types";
export { agentAttackLessons } from "./agent-attacks";
export { capstoneLessons } from "./capstone";
export { cloudAttackLessons } from "./cloud-attacks";
export { embeddingAttackLessons } from "./embedding-attacks";
export { enterpriseAiSecurityLessons } from "./enterprise-ai-security";
export { foundationsLessons } from "./foundations";
export { frameworksLessons } from "./frameworks";
export { k8sAttackLessons } from "./k8s-attacks";
export { labSetupLessons } from "./lab-setup";
export { mcpAttackLessons } from "./mcp-attacks";
export { methodologyLessons } from "./methodology";
export { multiAgentA2ALessons } from "./multi-agent-a2a";
export { ragAttackLessons } from "./rag-attacks";
export { reconLessons } from "./recon";
export { referenceLessons } from "./reference";
export { supplyChainAttackLessons } from "./supply-chain-attacks";

export const aiRedTeamingLessons: AiRedTeamingLesson[] = [
  ...foundationsLessons,
  ...frameworksLessons,
  ...labSetupLessons,
  ...reconLessons,
  ...agentAttackLessons,
  ...ragAttackLessons,
  ...embeddingAttackLessons,
  ...mcpAttackLessons,
  ...supplyChainAttackLessons,
  ...cloudAttackLessons,
  ...k8sAttackLessons,
  ...methodologyLessons,
  ...capstoneLessons,
  ...referenceLessons,
  ...multiAgentA2ALessons,
  ...enterpriseAiSecurityLessons,
].sort((a, b) => a.number - b.number);
