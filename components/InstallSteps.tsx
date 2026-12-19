import { installSteps } from "@/config/content";

export default function InstallSteps() {
  return (
    <ol className="steps">
      {installSteps.map((step) => (
        <li key={step.title}>
          <b>{step.title}</b>
          <span>{step.body}</span>
        </li>
      ))}
    </ol>
  );
}
