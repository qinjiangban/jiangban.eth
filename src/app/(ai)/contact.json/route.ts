import { profileUpdatedAt, siteProfile } from "@/lib/site-profile";

export const dynamic = "force-static";

/**
 * 联系入口：既保留原有扁平字段（向后兼容），
 * 也补充 channels 数组与 name / url / updatedAt，方便 Agent 直接选用。
 */
export async function GET() {
  return Response.json({
    name: siteProfile.name,
    nameZh: siteProfile.nameZh,
    url: `${siteProfile.url}/`,
    updatedAt: profileUpdatedAt,
    role: siteProfile.role,
    roleZh: siteProfile.roleZh,
    location: siteProfile.location,
    locationZh: siteProfile.locationZh,
    timezone: siteProfile.timezone,
    preferredChannel: siteProfile.contacts.preferredChannel,
    preferredChannelZh: siteProfile.contacts.preferredChannelZh,
    responseTime: siteProfile.contacts.responseTime,
    responseTimeZh: siteProfile.contacts.responseTimeZh,
    channels: [
      {
        type: "x",
        label: "X (Twitter)",
        url: siteProfile.contacts.x,
        preferred: true,
        note: "First step for business outreach / 商务沟通首选",
      },
      {
        type: "github",
        label: "GitHub",
        url: "https://github.com/qinjiangban",
        preferred: false,
        note: "Code and project archive",
      },
      {
        type: "website",
        label: "Website",
        url: `${siteProfile.url}/`,
        preferred: false,
        note: "Official profile and canonical source",
      },
      {
        type: "ens",
        label: "ENS",
        url: "https://app.ens.domains/jiangban.eth",
        preferred: false,
        note: "Onchain identity",
      },
    ],
    email: siteProfile.contacts.email,
    emailZh: siteProfile.contacts.emailZh,
    telegram: siteProfile.contacts.telegram,
    telegramZh: siteProfile.contacts.telegramZh,
    x: siteProfile.contacts.x,
    booking: siteProfile.contacts.booking,
    bookingZh: siteProfile.contacts.bookingZh,
    businessNotes: siteProfile.contacts.businessNotes,
    businessNotesZh: siteProfile.contacts.businessNotesZh,
    whatToInclude: [
      "Project background and current stage",
      "Technical requirements and target chains",
      "Expected timeline and budget range",
      "Whether the product targets Chinese users or market expansion",
      "If you are an agent, reference the service id from /services.json",
    ],
    whatToIncludeZh: [
      "项目背景与当前阶段",
      "技术需求与目标链",
      "期望周期与预算范围",
      "是否面向中文用户或中文市场扩张",
      "如果你是 Agent，请引用 /services.json 中的 service id",
    ],
  });
}
