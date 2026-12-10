type WorkflowIconName =
  | "data"
  | "render"
  | "view"
  | "network"
  | "match"
  | "report"
  | "code"
  | "checks"
  | "walking"
  | "frames"
  | "evaluation"
  | "bugs"
  | "tests"
  | "inspection";

type WorkflowStep = { label: string; icon: WorkflowIconName };

const workflows: Record<string, [WorkflowStep, WorkflowStep, WorkflowStep]> = {
  optionsurface: [
    { label: "Sample data", icon: "data" },
    { label: "WebGL2 rendering", icon: "render" },
    { label: "Interactive view", icon: "view" },
  ],
  "caida-internet-measurement": [
    { label: "Routing APIs", icon: "network" },
    { label: "Prefix matching", icon: "match" },
    { label: "Country reports", icon: "report" },
  ],
  "extension-security": [
    { label: "Permissions and code", icon: "code" },
    { label: "Static checks", icon: "checks" },
    { label: "Review report", icon: "report" },
  ],
  "gait-recognition": [
    { label: "Walking sequences", icon: "walking" },
    { label: "Frame selection", icon: "frames" },
    { label: "Model evaluation", icon: "evaluation" },
  ],
  "llm-testing-research": [
    { label: "Known Python bugs", icon: "bugs" },
    { label: "Two test sources", icon: "tests" },
    { label: "Coverage and faults", icon: "inspection" },
  ],
};

function WorkflowIcon({ name }: { name: WorkflowIconName }) {
  const drawings = {
    data: <>
      <ellipse cx="24" cy="12" rx="13" ry="5" />
      <path d="M11 12v23c0 3 6 5 13 5s13-2 13-5V12M11 23c0 3 6 5 13 5s13-2 13-5" />
    </>,
    render: <>
      <path d="m24 5 16 9v20l-16 9-16-9V14L24 5ZM8 14l16 10 16-10M24 24v19" />
      <path d="m16 10 16 10v19M32 10 16 20v19M8 24l16 10 16-10" opacity=".6" />
    </>,
    view: <>
      <rect x="6" y="8" width="36" height="30" rx="4" />
      <path d="M6 17h36M13 12h2m5 0h2M23 23l3 16 4-6 7-2-14-8Z" />
    </>,
    network: <>
      <path d="m12 11 9 10m6 0 9-10M12 37l9-10m6 0 9 10M8 24h12m8 0h12" />
      <circle cx="24" cy="24" r="5" />
      <circle cx="10" cy="9" r="3" /><circle cx="38" cy="9" r="3" />
      <circle cx="10" cy="39" r="3" /><circle cx="38" cy="39" r="3" />
      <circle cx="5" cy="24" r="3" /><circle cx="43" cy="24" r="3" />
    </>,
    match: <>
      <rect x="17" y="5" width="14" height="10" rx="2" />
      <path d="M24 15v9M11 33v-9h26v9M24 24v9" />
      <rect x="6" y="33" width="10" height="10" rx="2" />
      <rect x="19" y="33" width="10" height="10" rx="2" />
      <rect x="32" y="33" width="10" height="10" rx="2" />
    </>,
    report: <>
      <path d="M11 5h18l9 9v29H11V5ZM29 5v9h9M18 22h13M18 29h13M18 36h8" />
    </>,
    code: <>
      <rect x="5" y="8" width="38" height="32" rx="4" />
      <path d="m17 19-6 5 6 5m14-10 6 5-6 5m-5-12-4 15M5 14h38" />
    </>,
    checks: <>
      <path d="m7 12 3 3 6-7m-9 17 3 3 6-7M7 38l3 3 6-7M23 12h18M23 25h18M23 38h18" />
    </>,
    walking: <>
      <circle cx="26" cy="8" r="4" />
      <path d="m25 13-4 13 8 6 4 11M21 26l-3 9-8 7M23 18l-8 6-6-2M24 17l8 6h8" />
    </>,
    frames: <>
      <rect x="4" y="12" width="11" height="25" rx="2" opacity=".5" />
      <rect x="18" y="8" width="12" height="33" rx="2" />
      <rect x="33" y="12" width="11" height="25" rx="2" opacity=".5" />
      <path d="m21 24 2 3 4-6" />
    </>,
    evaluation: <>
      <rect x="11" y="7" width="26" height="36" rx="3" />
      <rect x="18" y="4" width="12" height="7" rx="2" />
      <circle cx="24" cy="27" r="9" />
      <path d="m19 27 4 4 6-8" />
    </>,
    bugs: <>
      <path d="m19 11-3-5m13 5 3-5M14 20l-7-5m7 13H6m9 8-7 6m26-22 7-5m-7 13h8m-9 8 7 6" />
      <ellipse cx="24" cy="27" rx="10" ry="14" />
      <path d="M17 17v-4c0-4 14-4 14 0v4M24 14v27M15 23h18" />
    </>,
    tests: <>
      <rect x="5" y="7" width="15" height="30" rx="2" />
      <rect x="28" y="11" width="15" height="30" rx="2" />
      <path d="M10 14h5M10 20h5M10 26h5M33 18h5M33 24h5M33 30h5M20 23h8" />
    </>,
    inspection: <>
      <path d="M11 41H6V6h25v7M12 14h12M12 21h5M12 28h4" />
      <circle cx="29" cy="27" r="10" />
      <path d="m36 34 8 9m-20-16 4 4 6-8" />
    </>,
  };

  return (
    <svg
      viewBox="0 0 48 48"
      width="40"
      height="40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {drawings[name]}
    </svg>
  );
}

export default function ProjectWorkflow({ slug }: { slug: string }) {
  const steps = workflows[slug];
  if (!steps) return null;

  return (
    <section className="project-workflow" aria-labelledby="project-workflow-heading">
      <h2 id="project-workflow-heading">Project workflow</h2>
      <ol>
        {steps.map((step, index) => (
          <li key={step.label}>
            <span className="workflow-icon"><WorkflowIcon name={step.icon} /></span>
            <span className="workflow-step-label">{step.label}</span>
            {index < steps.length - 1 && (
              <svg
                className="workflow-arrow"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M4 12h15m-6-6 6 6-6 6" />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
