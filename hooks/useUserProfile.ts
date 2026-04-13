"use client";

import { useState, useEffect, useCallback } from "react";
import type { UserProfile } from "@/lib/types";
import { getStoredProfile, setStoredProfile } from "@/lib/localStorage";

export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setProfile(getStoredProfile());
    setLoaded(true);
  }, []);

  const saveProfile = useCallback((p: UserProfile) => {
    setStoredProfile(p);
    setProfile(p);
  }, []);

  return { profile, saveProfile, loaded };
}
