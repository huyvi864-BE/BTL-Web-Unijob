import { useEffect, useRef, useState } from "react";
import {
  deleteMyProfile,
  getMyProfile,
  patchMyProfile,
  saveMyProfile,
} from "../api/userApi.js";
import { errorMessage } from "../utils/profile.js";

export default function useProfile(role, userId) {
  const key = `${role}:${userId}`;
  const [snapshot, setSnapshot] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [mutation, setMutation] = useState(null);
  const loadRequest = useRef(null);
  const pendingMutation = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    loadRequest.current = controller;
    getMyProfile(role, { signal: controller.signal })
      .then((profile) => {
        if (!controller.signal.aborted)
          setSnapshot({ key, profile, status: "ready", error: "" });
      })
      .catch((error) => {
        if (!controller.signal.aborted && error.code !== "ERR_CANCELED") {
          setSnapshot({
            key,
            profile: null,
            status: "error",
            error: errorMessage(error),
          });
        }
      });
    return () => {
      controller.abort();
      if (loadRequest.current === controller) loadRequest.current = null;
    };
  }, [role, key, attempt]);

  useEffect(
    () => () => {
      pendingMutation.current?.abort();
      pendingMutation.current = null;
    },
    [key],
  );

  const current = snapshot?.key === key ? snapshot : null;
  const currentMutation = mutation?.key === key ? mutation : null;

  function clearError() {
    setMutation((value) => ({
      key,
      busy: value?.key === key ? value.busy : "",
      error: "",
    }));
  }

  function retry() {
    loadRequest.current?.abort();
    setSnapshot(null);
    setAttempt((value) => value + 1);
  }

  async function mutate(action, values, partial = true) {
    if (pendingMutation.current || current?.status !== "ready") return false;
    const controller = new AbortController();
    pendingMutation.current = controller;
    setMutation({ key, busy: action, error: "" });
    try {
      let profile = null;
      if (action === "delete") {
        await deleteMyProfile(role, { signal: controller.signal });
      } else {
        const payload = { ...values };
        if (role === "student" && !partial) {
          for (const field of [
            "languages",
            "certifications",
            "employmentHistory",
            "experiences",
          ]) {
            if (!(field in payload))
              payload[field] = current.profile?.[field] ?? [];
          }
        }
        if (role === "student" && "graduationYear" in payload) {
          payload.graduationYear =
            payload.graduationYear === ""
              ? null
              : Number(payload.graduationYear);
        }
        const save = partial ? patchMyProfile : saveMyProfile;
        profile = await save(role, payload, { signal: controller.signal });
      }
      if (controller.signal.aborted) return false;
      setSnapshot({ key, profile, status: "ready", error: "" });
      return true;
    } catch (error) {
      if (!controller.signal.aborted && error.code !== "ERR_CANCELED") {
        setMutation({ key, busy: "", error: errorMessage(error) });
      }
      return false;
    } finally {
      if (pendingMutation.current === controller)
        pendingMutation.current = null;
      if (!controller.signal.aborted) {
        setMutation((value) =>
          value?.key === key ? { ...value, busy: "" } : value,
        );
      }
    }
  }

  return {
    profile: current?.profile ?? null,
    loadState: current?.status ?? "loading",
    loadError: current?.error ?? "",
    busy: currentMutation?.busy ?? "",
    error: currentMutation?.error ?? "",
    retry,
    clearError,
    saveProfile: (values, { partial = true } = {}) =>
      mutate("save", values, partial),
    removeProfile: () => mutate("delete"),
  };
}
