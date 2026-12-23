import { useEffect } from "react";
import { ArrowLeft, Printer } from "lucide-react";
import { PROFILE, PROJECTS, SKILLS_MATRIX } from "../data/portfolio";

interface ResumeViewProps {
  onClose: () => void;
}

export function ResumeView({ onClose }: ResumeViewProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    window.scrollTo({ top: 0 });
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="min-h-[100dvh] bg-[#0B0E14] py-6 sm:py-10 print:bg-white print:py-0">
      {/* Top toolbar — hidden when printing */}
      <div className="no-print mx-auto mb-6 flex max-w-[820px] flex-wrap items-center justify-between gap-3 px-4 sm:px-0">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/12 bg-[#111620] px-4 py-2 text-sm text-slate-200 transition hover:border-white/25 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </button>

        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-xs text-slate-400 sm:inline">
            Tip: Enable &ldquo;Background graphics&rdquo; off &amp; A4 paper
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-[#06241B] transition hover:bg-emerald-400 active:translate-y-px"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Printable A4 Resume Sheet */}
      <article className="print-sheet mx-auto max-w-[820px] rounded-xl border border-white/12 bg-white px-7 py-9 text-slate-900 shadow-2xl sm:px-11 sm:py-11">
        {/* Header */}
        <header className="border-b-2 border-slate-900 pb-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950">
              {PROFILE.name}
            </h1>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
              {PROFILE.role}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-slate-700">
            <span>{PROFILE.location}</span>
            <span>·</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="underline-offset-2 hover:underline"
            >
              {PROFILE.email}
            </a>
            <span>·</span>
            <a href={PROFILE.phoneHref} className="hover:underline">
              {PROFILE.phone}
            </a>
            <span>·</span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              {PROFILE.githubHandle}
            </a>
            <span>·</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              {PROFILE.linkedinHandle}
            </a>
            <span>·</span>
            <a
              href={PROFILE.portfolio}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              {PROFILE.portfolioHandle}
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-4">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-900">
            Summary
          </h2>
          <p className="mt-1.5 text-[12px] leading-relaxed text-slate-700">
            Quality Assurance Automation Engineer at Vital Sync (UAE, Remote)
            transitioning into DevOps & Cloud Engineering, with hands-on
            experience automating healthcare systems and AI agents (voice &
            chat) using Playwright, Selenium, k6, Azure DevOps, and GitHub
            Actions. Proven ability to design, automate, and harden live cloud
            platforms across AWS (ECS Fargate, VPC, CloudFront, RDS,
            ElastiCache), Terraform, Ansible over AWS SSM, Kubernetes, and Argo
            CD GitOps — with private-by-default networking, keyless OIDC CI/CD,
            automated security scanning, and full-stack observability. MCA
            graduate (University of Kerala, 2023–2025).
          </p>
        </section>

        {/* Technical Skills */}
        <section className="mt-4 border-t border-slate-200 pt-3.5">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-900">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1 text-[11.5px] leading-snug text-slate-700">
            {SKILLS_MATRIX.map((group) => (
              <div key={group.domain}>
                <span className="font-semibold text-slate-950">
                  {group.domain}:{" "}
                </span>
                <span>{group.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-4 border-t border-slate-200 pt-3.5">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-900">
            Selected DevOps &amp; Cloud Projects
          </h2>
          <div className="mt-2.5 space-y-3.5">
            {PROJECTS.map((project) => (
              <div key={project.id} className="print-keep">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-[13px] font-bold text-slate-950">
                      {project.name}
                    </span>
                    <span className="ml-2 font-mono text-[10.5px] text-slate-600">
                      {project.environment}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[10.5px] text-slate-600">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      {project.liveLabel}
                    </a>
                    <span>·</span>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      GitHub
                    </a>
                    <span>·</span>
                    <span>{project.period}</span>
                  </div>
                </div>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-[11.5px] leading-snug text-slate-700">
                  {project.resumeBullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="print-keep mt-4 border-t border-slate-200 pt-3.5">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-900">
            Experience
          </h2>
          {PROFILE.experience.map((exp) => (
            <div key={exp.role} className="mt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="text-[13px] font-bold text-slate-950">
                    {exp.role}
                  </span>
                  <span className="text-[12px] text-slate-600">
                    {" "}
                    — {exp.company}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-600">
                  {exp.duration}
                </span>
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-[11.5px] leading-snug text-slate-700">
                {exp.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Education */}
        <section className="print-keep mt-4 border-t border-slate-200 pt-3.5">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-900">
            Education
          </h2>
          <div className="mt-2 space-y-1.5">
            {PROFILE.education.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-wrap items-baseline justify-between gap-2 text-[11.5px]"
              >
                <div>
                  <span className="font-semibold text-slate-950">
                    {edu.degree}
                  </span>
                  <span className="text-slate-600"> — {edu.institution}</span>
                </div>
                <span className="font-mono text-[11px] text-slate-600">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
