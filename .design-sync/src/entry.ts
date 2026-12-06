// design-sync bundle entry for Runera's web components (apps/web has no
// library build). Order matters: the process shim must evaluate first.
import "./process-shim";

import "./fonts.css";

import "../../apps/web/src/styles/reset.css";
import "../../apps/web/src/styles/variables.css";
import "../../apps/web/src/styles/global.css";

export {
  Button,
  ButtonLink,
  WindowControls,
  FormField,
  FormRadio,
  Loading,
  Logo,
  Dialog,
  Panel,
  Card,
  CircleProgress,
} from "@/components/ui";
export { ConfirmDialog } from "@/components/ui/Dialog/ConfirmDialog/ConfirmDialog";
export {
  RunItem,
  RunItemFull,
  RunActions,
  RunFormPage,
  PaceScale,
  EffortCircle,
  SplitsChart,
} from "@/components/runs";
export { StatsPanel, Calendar, DayDetails } from "@/components/user";
export { Footer, Header } from "@/components/layout";
export { AuthCard, UserMenu } from "@/components/auth";

export { RuneraRoot, sampleUser, sampleRuns } from "./RuneraRoot";

// The app's icon set (react-icons picks), grouped: icons.general.edit,
// icons.running.clock, icons.weather.sunny, icons.runType.tempo, ...
export { icons } from "@/components/icons/icons";
