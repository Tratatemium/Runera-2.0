// design-sync root wrapper for Runera components outside Next.js.
//
// In the app, components run under the Next App Router and the app's
// <Providers> (Auth, Runs, Dialog). RuneraRoot supplies both:
//   - Next router contexts with an inert router (push/back are no-ops),
//     a fixed pathname and empty search params, so useRouter, usePathname,
//     useSearchParams and <Link> work.
//   - The app's real <Providers>, seeded with a signed-in sample user and
//     sample runs (pass your own via `user` / `runs`, or `user={null}` for
//     the signed-out state).
"use client";

import type { ReactNode } from "react";
import type { Run, RunApi, UserState } from "@runera/shared";
import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

import { useLayoutEffect, useMemo, useState } from "react";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import {
  PathnameContext,
  SearchParamsContext,
} from "next/dist/shared/lib/hooks-client-context.shared-runtime";

import { Providers } from "@/components/layout";
import { useAuthContext } from "@/context/AuthContext";
import { useRunsContext } from "@/context/RunsContext";
import { normalizeMyRuns } from "@/utils/runs.utils";

const noop = () => {};
const inertRouter: AppRouterInstance = {
  back: noop,
  forward: noop,
  refresh: noop,
  push: noop,
  replace: noop,
  prefetch: noop as AppRouterInstance["prefetch"],
};

function daysAgo(days: number, hour: number, minute = 0) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

function apiRun(
  runId: string,
  days: number,
  hour: number,
  fields: Omit<RunApi, "runId" | "userId" | "startTime" | "date" | "createdAt" | "updatedAt" | "paceSecPerKm">,
): RunApi {
  const startTime = daysAgo(days, hour);
  return {
    runId,
    userId: "user-sample",
    startTime,
    date: startTime,
    createdAt: startTime,
    updatedAt: startTime,
    paceSecPerKm: fields.durationSec / (fields.distanceMeters / 1000),
    ...fields,
  };
}

const sampleRunsState = normalizeMyRuns({
  myRuns: [
    apiRun("run-1", 0, 7, { runType: "base", title: "Morning base run", durationSec: 2730, distanceMeters: 8200, perceivedEffort: 5, weather: "sunny", notes: "Easy loop along the river." }),
    apiRun("run-2", 2, 18, { runType: "interval", title: "6 × 800 m", durationSec: 2580, distanceMeters: 9100, perceivedEffort: 8, weather: "cloudy" }),
    apiRun("run-3", 4, 8, { runType: "recovery", title: "Recovery jog", durationSec: 1980, distanceMeters: 5000, perceivedEffort: 3, weather: "partlyCloudy" }),
    apiRun("run-4", 6, 9, { runType: "longRun", title: "Sunday long run", durationSec: 6420, distanceMeters: 18500, perceivedEffort: 7, weather: "cold" }),
    apiRun("run-5", 9, 17, { runType: "tempo", title: "Tempo 5k", durationSec: 1440, distanceMeters: 5000, perceivedEffort: 8, weather: "windy" }),
    apiRun("run-6", 13, 10, { runType: "race", title: "City 10k", durationSec: 2955, distanceMeters: 10000, perceivedEffort: 9, weather: "sunny" }),
  ],
});

/** Sample runs, normalized exactly as the app stores them (newest first). */
const sampleRuns: Run[] = Object.values(sampleRunsState);

const recordRun = (run: Run) => ({
  runId: run.runId,
  durationSec: run.durationSec,
  distanceMeters: run.distanceMeters,
  paceSecPerKm: run.paceSecPerKm,
  date: run.date,
});

/** A signed-in sample user with profile, preferences and stats. */
const sampleUser: UserState = {
  account: { email: "alex.runner@example.com", username: "alexruns" },
  profile: {
    firstName: "Alex",
    lastName: "Morgan",
    dateOfBirth: "1992-04-18",
    heightCm: 172,
    weightKg: 66,
    gender: "prefer_not_to_say",
    runningExperience: "some",
  },
  runningPreferences: {
    constraints: { availableDays: ["tuesday", "thursday", "saturday", "sunday"], maxRunMinutes: 90 },
    preferences: { runsPerWeek: 4, longRunDay: "sunday", runTypes: ["easy", "long", "tempo"] },
  },
  health: { items: [] },
  role: "user",
  stats: {
    allTime: { totalRuns: 142, totalTimeSec: 498600, totalDistanceMeters: 1384000, avgPaceSecPerKm: 330 },
    year: { totalRuns: 96, totalTimeSec: 331200, totalDistanceMeters: 921000, avgPaceSecPerKm: 324 },
    week: { totalRuns: 3, totalTimeSec: 7290, totalDistanceMeters: 22300, avgPaceSecPerKm: 327 },
    records: {
      longestRun: recordRun(sampleRunsState["run-4"]),
      longestRunDuration: recordRun(sampleRunsState["run-4"]),
      fastestPace: recordRun(sampleRunsState["run-5"]),
      "1k": { runId: "run-2", durationSec: 222, distanceMeters: 1000, paceSecPerKm: 222, date: sampleRunsState["run-2"].date },
      "5k": recordRun(sampleRunsState["run-5"]),
      "10k": recordRun(sampleRunsState["run-6"]),
      halfMarathon: null,
      marathon: null,
    },
  },
};

function Seed({ user, runs, children }: { user: UserState | null; runs: Run[]; children: ReactNode }) {
  const { loginUser, logoutUser } = useAuthContext();
  const { hydrateRunsState } = useRunsContext();
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    if (user) loginUser(user);
    else logoutUser();
    hydrateRunsState(Object.fromEntries(runs.map((r) => [r.runId, r])));
    setReady(true);
  }, [user, runs, loginUser, logoutUser, hydrateRunsState]);

  return ready ? <>{children}</> : null;
}

interface RuneraRootProps {
  children?: ReactNode;
  /** Signed-in user. Defaults to `sampleUser`; pass `null` for signed out. */
  user?: UserState | null;
  /** Runs in the runs store. Defaults to `sampleRuns`. */
  runs?: Run[];
  /** Pathname that usePathname() reports (Header highlights the matching link). */
  pathname?: string;
  /** Query string that useSearchParams() reports, e.g. "date=2026-12-01". */
  search?: string;
}

/** Root wrapper every Runera design needs: router stand-in + app providers. */
function RuneraRoot({ children, user = sampleUser, runs = sampleRuns, pathname = "/", search = "" }: RuneraRootProps) {
  const searchParams = useMemo(() => new URLSearchParams(search), [search]);
  return (
    <AppRouterContext.Provider value={inertRouter}>
      <PathnameContext.Provider value={pathname}>
        <SearchParamsContext.Provider value={searchParams}>
          <Providers>
            <Seed user={user} runs={runs}>
              {children}
            </Seed>
          </Providers>
        </SearchParamsContext.Provider>
      </PathnameContext.Provider>
    </AppRouterContext.Provider>
  );
}

export { RuneraRoot, sampleUser, sampleRuns };
export type { RuneraRootProps };
