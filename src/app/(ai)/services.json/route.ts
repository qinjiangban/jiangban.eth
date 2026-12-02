import { profileUpdatedAt, siteProfile } from "@/lib/site-profile";

export const dynamic = "force-static";

export async function GET() {
  return Response.json({
    name: siteProfile.name,
    nameZh: siteProfile.nameZh,
    url: `${siteProfile.url}/`,
    updatedAt: profileUpdatedAt,
    role: siteProfile.role,
    roleZh: siteProfile.roleZh,
    summary: siteProfile.summary,
    summaryZh: siteProfile.summaryZh,
    pricingNotes: {
      currency: ["USD", "CNY"],
      note: "All pricing is indicative and depends on scope, delivery timeline, and integration complexity.",
      noteZh:
        "所有价格均为参考区间，实际报价取决于需求范围、交付周期和集成复杂度。",
    },
    howToStart: [
      "Pick a service id below, then read /contact.json for the outreach channel.",
      "Include project background, current stage, technical requirements, timeline, and budget range.",
      "If the project targets Chinese users or market expansion, mention it in the first message.",
    ],
    howToStartZh: [
      "先选择下方的 service id，再通过 /contact.json 找到联系入口。",
      "沟通时请说明项目背景、当前阶段、技术需求、时间规划与预算范围。",
      "如果项目面向中文用户或中文市场扩张，请在第一条消息中说明。",
    ],
    endpoints: {
      agent: `${siteProfile.url}${siteProfile.endpoints.agent}`,
      llms: `${siteProfile.url}${siteProfile.endpoints.llms}`,
      contact: `${siteProfile.url}${siteProfile.endpoints.contact}`,
    },
    services: siteProfile.services,
  });
}
