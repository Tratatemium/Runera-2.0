import { Suspense, type CSSProperties } from "react";

import { RequireAuth } from "@/components/auth";
import { Loading } from "@/components/ui";
import bg from "@/assets/bg1.png";

import styles from "./layout.module.css";

export default function UserLayout({ children }: LayoutProps<"/user">) {
  return (
    // RequireAuth reads the search params, which needs a Suspense boundary to build
    <Suspense fallback={<Loading />}>
      <RequireAuth>
        <div
          className={styles.layout}
          style={
            { "--layout-background-image": `url(${bg.src})` } as CSSProperties
          }
        >
          {children}
        </div>
      </RequireAuth>
    </Suspense>
  );
}
