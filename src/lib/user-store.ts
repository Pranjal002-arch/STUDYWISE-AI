const KEY      = 'studywise_user';
const USER_KEY = 'studywise_userId';

export type UserProfile = {
  name: string;
  email: string;
  emailNotif: boolean;
  aiAlerts: boolean;
  weeklySummary: boolean;
};

const defaults: UserProfile = {
  name:          'Student',
  email:         'student@example.com',
  emailNotif:    true,
  aiAlerts:      true,
  weeklySummary: false,
};

export function getUserProfile(): UserProfile {
  if (typeof window === 'undefined') return defaults;
  try {
    const stored = localStorage.getItem(KEY);
    return stored ? { ...defaults, ...JSON.parse(stored) } : defaults;
  } catch { return defaults; }
}

export function saveUserProfile(profile: Partial<UserProfile> & { userId?: string }) {
  const { userId, ...rest } = profile;
  const current = getUserProfile();
  localStorage.setItem(KEY, JSON.stringify({ ...current, ...rest }));
  // Cache userId for results-store
  if (userId) localStorage.setItem(USER_KEY, userId);
}

export function clearUserProfile() {
  localStorage.removeItem(KEY);
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem('studywise_scores');
}
