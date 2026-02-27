import { useEffect, useMemo } from "react";
import { useRouter } from "next/router";
import { Login } from "./login";
import { Signup } from "./signup";

export function Auth() {
  const router = useRouter();

  const urlStatus = useMemo(() => {
    if (!router.isReady) return undefined;
    const s = router.query.status;
    return Array.isArray(s) ? s[0] : s; // status ممکنه آرایه بشه
  }, [router.isReady, router.query.status]);

  const status =
    urlStatus === "login" || urlStatus === "signup" ? urlStatus : "login";

  useEffect(() => {
    if (!router.isReady) return;

    if (!urlStatus || (urlStatus !== "login" && urlStatus !== "signup")) {
      router.replace(
        {
          pathname: router.pathname,
          query: { ...router.query, status: "login" },
        },
        undefined,
        { shallow: true },
      );
    }
  }, [router.isReady, urlStatus, router]);

  return <div>{status === "login" ? <Login /> : <Signup />}</div>;
}
