import { Link } from "react-router-dom";
import { FirstScreen } from "../components/FirstScreen";
import { btn, eyebrow, script } from "../ui";
import { usePageTitle } from "../usePageTitle";

export function NotFound() {
  usePageTitle("Page not found");

  return (
    <FirstScreen className="flex items-center px-5">
      <div className="mx-auto w-full max-w-[1160px]">
        <p className={eyebrow}>404</p>
        <h1 className={`${script} mt-3 max-w-[12ch] text-[clamp(3.5rem,8vw,6.5rem)]`}>
          This page has wandered off
        </h1>
        <p className="mt-4 mb-8 max-w-md text-ink-soft">
          The link might be old. The gathering is still on Sunday.
        </p>
        <Link className={btn} to="/">
          Back home
        </Link>
      </div>
    </FirstScreen>
  );
}
