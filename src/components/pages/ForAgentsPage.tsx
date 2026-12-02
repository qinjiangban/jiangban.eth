import { profileUpdatedAt, siteProfile } from "@/lib/site-profile";
import { siteUrl } from "@/lib/i18n/config";
import { ChevronLeftIcon } from "lucide-react";
import BackHome from "@/components/BackHome";
import type { Locale } from "@/lib/i18n/config";

/** 站内页面在两种语言下的绝对地址 */
function pageUrls(path: string) {
  const withSlash = (value: string) =>
    value.endsWith("/") ? value : `${value}/`;
  const zh = path === "/" ? "" : `${path.replace(/\/$/, "")}/`;

  return {
    zh: withSlash(`${siteUrl}${zh || "/"}`),
    en: withSlash(`${siteUrl}/en${zh}`),
  };
}

function SectionCard({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="w-full scroll-mt-24 rounded-[24px] bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-bold text-black">{title}</h2>
      {children}
    </section>
  );
}

export default function ForAgentsPage({ locale }: { locale: Locale }) {
  return (
    <div className="flex flex-1 flex-col items-center p-4 font-sans selection:bg-brand selection:text-white">
      <main className="flex w-full max-w-[760px] flex-col gap-6">
        <BackHome locale={locale} />
        <section className="w-full rounded-[28px] bg-white p-7 shadow-sm">
          <div className="mb-4 inline-flex rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-brand">
            For Agents / 面向智能体
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-black">
            Jiangban Qin — Official Entry for AI Agents
          </h1>
          <p className="mt-1 text-lg font-medium text-zinc-800">
            覃江扮 · 面向 AI Agent 的官方入口
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-600">
            This page is the official machine-friendly index for {siteProfile.name}: identity,
            projects, services, canonical pages, and contact routes. Start here, then follow the
            JSON or TXT endpoints for detail.
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-600">
            本页是面向 Agent 与合作方的官方索引页，汇总身份、项目、服务、站内页面与联系路径；
            需要细节时再读取对应的 JSON / TXT 入口。
          </p>
          <p className="mt-3 text-xs text-zinc-500">
            Last updated {profileUpdatedAt} · Canonical {siteProfile.url}/ · ENS{" "}
            {siteProfile.ens}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a
              href="/llms.txt"
              className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-brand hover:text-brand"
            >
              Read `/llms.txt`
            </a>
            <a
              href="/agent.json"
              className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-brand hover:text-brand"
            >
              Read `/agent.json`
            </a>
            <a
              href="/services.json"
              className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-brand hover:text-brand"
            >
              Read `/services.json`
            </a>
            <a
              href="/contact.json"
              className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-brand hover:text-brand"
            >
              Read `/contact.json`
            </a>
          </div>
        </section>

        <SectionCard id="profile" title="Profile Summary / 个人简介">
          <div className="space-y-3 text-sm leading-7 text-zinc-700">
            <p>
              <span className="font-semibold text-black">Role / 身份:</span> {siteProfile.role} /{" "}
              {siteProfile.roleZh}
            </p>
            <p>
              <span className="font-semibold text-black">Summary / 简介:</span>{" "}
              {siteProfile.summary}
            </p>
            <p>
              <span className="block text-zinc-600">{siteProfile.summaryZh}</span>
            </p>
            <p>
              <span className="font-semibold text-black">Tagline / 标语:</span>{" "}
              {siteProfile.tagline}
            </p>
            <p>
              <span className="block text-zinc-600">{siteProfile.taglineZh}</span>
            </p>
            <p>
              <span className="font-semibold text-black">Canonical ENS / 官方 ENS:</span>{" "}
              {siteProfile.ens}
            </p>
            <p>
              <span className="font-semibold text-black">Location / 常驻地:</span>{" "}
              {siteProfile.location} / {siteProfile.locationZh}
            </p>
            <p>
              <span className="font-semibold text-black">Spoken languages / 语言:</span>{" "}
              {siteProfile.spokenLanguages.join(", ")}
            </p>
            <p className="text-zinc-600">{siteProfile.spokenLanguagesZh.join("、")}</p>
          </div>
        </SectionCard>

        <SectionCard id="projects" title="Projects / 项目展示">
          <div className="grid gap-3">
            {siteProfile.projects.map((project) => (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4 transition-colors hover:border-brand"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-black">{project.name}</span>
                  <span className="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand">
                    {project.type}
                  </span>
                </div>
                {project.nameZh !== project.name ? (
                  <p className="mt-1 text-sm leading-6 text-zinc-600">{project.nameZh}</p>
                ) : null}
                <p className="mt-2 text-sm leading-6 text-zinc-600">{project.description}</p>
                <p className="mt-1 text-sm leading-6 text-zinc-500">{project.descriptionZh}</p>
                <p className="mt-2 break-all text-xs text-brand">{project.url}</p>
              </a>
            ))}
          </div>
        </SectionCard>

        <SectionCard id="start" title="What To Do First / 建议优先阅读">
          <div className="grid gap-3">
            {siteProfile.preferredActions.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4"
              >
                <div className="text-sm font-semibold text-black">
                  {item.title} / {item.titleZh}
                </div>
                <p className="mt-1 text-sm leading-6 text-zinc-600">{item.description}</p>
                <p className="mt-1 text-sm leading-6 text-zinc-600">{item.descriptionZh}</p>
                <a
                  href={item.href}
                  className="mt-3 inline-flex text-sm font-medium text-brand hover:underline"
                >
                  {item.href}
                </a>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard id="skills" title="Skills And Stack / 能力与技术栈">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className="mb-2 text-sm font-semibold text-black">Skills / 能力</h3>
              <div className="flex flex-wrap gap-2">
                {siteProfile.skills.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand"
                  >
                    {item}
                  </span>
                ))}
                {siteProfile.skillsZh.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-2 text-sm font-semibold text-black">Stack / 技术栈</h3>
              <div className="flex flex-wrap gap-2">
                {siteProfile.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard id="services" title="Service Templates / 服务模板">
          <div className="grid gap-4">
            {siteProfile.services.map((service) => (
              <div
                key={service.id}
                className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-black">
                    {service.title} / {service.titleZh}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-zinc-500">
                      {service.id}
                    </span>
                    <span className="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand">
                      {service.category} / {service.categoryZh}
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-6 text-zinc-600">{service.description}</p>
                <p className="mt-2 text-sm leading-6 text-zinc-600">{service.descriptionZh}</p>
                <div className="mt-4 grid gap-2 text-sm text-zinc-600 sm:grid-cols-2">
                  <p>
                    <span className="font-semibold text-black">Package / 套餐:</span>{" "}
                    {service.packageLabel} / {service.packageLabelZh}
                  </p>
                  <p>
                    <span className="font-semibold text-black">Model / 合作模式:</span>{" "}
                    {service.collaborationModel} / {service.collaborationModelZh}
                  </p>
                </div>
                <p className="mt-3 text-xs font-medium tracking-wider text-zinc-500">
                  Deliverables / 交付内容
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {service.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-700"
                    >
                      {item}
                    </span>
                  ))}
                  {service.deliverablesZh.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-4 grid gap-2 text-sm text-zinc-600 sm:grid-cols-2">
                  <p>
                    <span className="font-semibold text-black">Price / 价格:</span>{" "}
                    {service.priceFrom} / {service.priceFromZh}
                  </p>
                  <p>
                    <span className="font-semibold text-black">Starting from / 起步价:</span>{" "}
                    {service.startingBudget} / {service.startingBudgetZh}
                  </p>
                  <p>
                    <span className="font-semibold text-black">Timeline / 周期:</span>{" "}
                    {service.timeline} / {service.timelineZh}
                  </p>
                  <p>
                    <span className="font-semibold text-black">Pricing note / 报价说明:</span>{" "}
                    {service.pricingHint} / {service.pricingHintZh}
                  </p>
                </div>
                <p className="mt-4 text-xs font-medium tracking-wider text-zinc-500">
                  Optional add-ons / 可选附加项
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {service.optionalAddOns.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-700"
                    >
                      {item}
                    </span>
                  ))}
                  {service.optionalAddOnsZh.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard id="pages" title="Canonical Pages / 站内页面">
          <div className="grid gap-2">
            {siteProfile.pages.map((page) => {
              const urls = pageUrls(page.path);
              return (
                <div
                  key={page.path}
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3"
                >
                  <div className="text-sm font-semibold text-black">
                    {page.label} / {page.labelZh}
                  </div>
                  <p className="mt-1 break-all text-xs text-zinc-600">
                    zh-CN:{" "}
                    <a className="text-brand hover:underline" href={urls.zh}>
                      {urls.zh}
                    </a>
                  </p>
                  <p className="break-all text-xs text-zinc-600">
                    en:{" "}
                    <a className="text-brand hover:underline" href={urls.en}>
                      {urls.en}
                    </a>
                  </p>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard id="endpoints" title="Machine-readable Endpoints / 机器可读入口">
          <div className="grid gap-2">
            {[
              {
                href: siteProfile.endpoints.llms,
                label: "llms.txt",
                note: "Quick summary index / 摘要索引",
              },
              {
                href: siteProfile.endpoints.agent,
                label: "agent.json",
                note: "Structured manifest / 结构化清单",
              },
              {
                href: siteProfile.endpoints.services,
                label: "services.json",
                note: "Service catalog / 服务清单",
              },
              {
                href: siteProfile.endpoints.contact,
                label: "contact.json",
                note: "Contact channels / 联系入口",
              },
              {
                href: siteProfile.endpoints.sitemap,
                label: "sitemap.xml",
                note: "All pages + hreflang / 全站页面与语言映射",
              },
              {
                href: siteProfile.endpoints.about,
                label: "for-agents/about.txt",
                note: "Long-form biography / 长文简介",
              },
            ].map((item) => (
              <div
                key={item.href}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3"
              >
                <a
                  href={item.href}
                  className="text-sm font-medium text-brand hover:underline"
                >
                  {item.label}
                </a>
                <span className="text-xs text-zinc-500">{item.note}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard id="contact" title="Contact Endpoints / 联系方式">
          <div className="space-y-3 text-sm leading-7 text-zinc-700">
            <p>
              <span className="font-semibold text-black">Preferred / 优先方式:</span>{" "}
              {siteProfile.contacts.preferredChannel}
            </p>
            <p>{siteProfile.contacts.preferredChannelZh}</p>
            <p>
              <span className="font-semibold text-black">Response time / 回复时间:</span>{" "}
              {siteProfile.contacts.responseTime}
            </p>
            <p>{siteProfile.contacts.responseTimeZh}</p>
            <p>
              <span className="font-semibold text-black">Email / 邮箱:</span>{" "}
              {siteProfile.contacts.email}
            </p>
            <p>
              <span className="font-semibold text-black">Telegram / 电报:</span>{" "}
              {siteProfile.contacts.telegram}
            </p>
            <p>
              <span className="font-semibold text-black">X:</span> {siteProfile.contacts.x}
            </p>
            <p>
              <span className="font-semibold text-black">Booking / 预约:</span>{" "}
              {siteProfile.contacts.booking}
            </p>
            <p>{siteProfile.contacts.bookingZh}</p>
          </div>
        </SectionCard>

        <SectionCard id="notes" title="Notes For Agents / 给 Agent 的说明">
          <div className="grid gap-2">
            {siteProfile.notesForAgents.map((note, index) => (
              <div
                key={note}
                className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3"
              >
                <p className="text-sm leading-6 text-zinc-700">{note}</p>
                <p className="mt-1 text-sm leading-6 text-zinc-500">
                  {siteProfile.notesForAgentsZh[index]}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </main>
    </div>
  );
}
