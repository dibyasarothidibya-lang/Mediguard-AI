import type { User } from "firebase/auth"

export const BACKEND_URL =
  typeof window !== "undefined"
    ? ""
    : (process.env.NEXT_PUBLIC_BACKEND_URL ||
       process.env.NEXT_PUBLIC_API_URL ||
       "http://127.0.0.1:8000")

export class BackendAuthError extends Error {}

export async function getCurrentBackendUser(user: User) {
  const token = await user.getIdToken()

  let response: Response

  try {
    response = await fetch(`${BACKEND_URL}/api/me/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
  } catch {
    throw new BackendAuthError(
      "Cannot reach MediGuard. Please try again."
    )
  }

  if (response.status === 401) {
    throw new BackendAuthError(
      "Your session was rejected. Please sign in again."
    )
  }

  if (!response.ok) {
    throw new BackendAuthError(
      "MediGuard could not complete sign-in. Please try again."
    )
  }

  return response.json()
}
export async function sendChatMessage(
  user: User,
  question: string,
  messages: ReadonlyArray<{ role: "user" | "assistant"; content: string }> = [],
  imageData?: string,
): Promise<string> {
  const token = await user.getIdToken();

  // Include only a contiguous suffix of complete, bounded exchanges.
  const history: Array<{ role: "user" | "assistant"; content: string }> = [];
  let historyLength = 0;
  for (let i = messages.length - 2; i >= 0 && history.length < 6; i -= 2) {
    const pair = messages.slice(i, i + 2);
    const size = pair.reduce((total, message) => total + message.content.length, 0);
    if (pair[0]?.role !== "user" || pair[1]?.role !== "assistant" ||
        pair.some((message) => !message.content.trim() || message.content.length > 4000) ||
        historyLength + size > 16000) break;
    history.unshift(...pair.map(({ role, content }) => ({ role, content })));
    historyLength += size;
  }

  let response: Response;

  try {
    response = await fetch(`${BACKEND_URL}/api/chat/`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question, history, image_data: imageData || "" }),
    });
  } catch {
    throw new Error(
      "Cannot reach MediGuard. Check your connection and try again.",
    );
  }

  if (response.status === 401) {
    throw new BackendAuthError(
      "Your session was rejected. Please sign in again.",
    );
  }

  if (response.status === 400) {
    throw new Error(
      "Enter a question between 1 and 4000 characters.",
    );
  }

  if (response.status === 429) {
    throw new Error(
      "You have reached the chat request limit. Please wait before trying again.",
    );
  }

  if (!response.ok) {
    throw new Error(
      "The medicine assistant is temporarily unavailable. Please try again later.",
    );
  }

  const data: unknown = await response.json();

  if (
    typeof data !== "object" ||
    data === null ||
    !("answer" in data) ||
    typeof data.answer !== "string" ||
    !data.answer.trim()
  ) {
    throw new Error("MediGuard returned an invalid response.");
  }

  return data.answer;
}

export type HistoryInteraction = {
  id: string;
  question: string;
  answer: string;
  created_at: string;
};

export async function fetchUserChatHistory(user: User): Promise<HistoryInteraction[]> {
  const token = await user.getIdToken();
  let response: Response;
  try {
    response = await fetch(`${BACKEND_URL}/api/chat/history/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
  } catch {
    return [];
  }

  if (!response.ok) {
    return [];
  }

  const data = await response.json();
  return Array.isArray(data?.history) ? data.history : [];
}

export type AdminOverviewData = {
  stats: {
    total_registered_users: number;
    active_users: number;
    total_queries: number;
  };
  users: Array<{
    id: number;
    email: string;
    display_name: string;
    firebase_uid: string;
    created_at: string;
    last_active_at: string;
    query_count: number;
  }>;
  queries: Array<{
    id: number;
    user_email: string;
    user_name: string;
    question: string;
    answer: string;
    created_at: string;
    client_ip: string;
  }>;
};

export async function fetchAdminOverview(user: User): Promise<AdminOverviewData> {
  const token = await user.getIdToken();
  let response: Response;
  try {
    response = await fetch(`${BACKEND_URL}/api/admin/overview/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
  } catch {
    throw new Error("Could not connect to MediGuard Admin API. Please ensure backend is running.");
  }

  if (response.status === 403) {
    throw new Error("Access denied. You do not have administrator permissions.");
  }

  if (response.status === 401) {
    throw new Error("Authentication required. Please sign in with an administrator account.");
  }

  if (!response.ok) {
    throw new Error("Failed to load admin analytics telemetry.");
  }

  return response.json();
}

export type DocsAccessInfo = {
  is_enabled: boolean;
  visible_from: string | null;
  visible_until: string | null;
  status: "public" | "hidden" | "scheduled" | "expired";
  is_publicly_visible: boolean;
  is_admin_preview: boolean;
  updated_at?: string | null;
  updated_by?: string;
  server_time: string;
};

export type PitchSectionItem = {
  id: number;
  order: number;
  title: string;
  slug: string;
  body: string;
  callout: string;
  is_active: boolean;
  updated_at: string | null;
};

export type TeamMemberItem = {
  id: number;
  name: string;
  role: string;
  email: string;
  avatar_data: string;
  display_order: number;
  updated_at: string | null;
};

export type DocsApiEndpoint = {
  path: string;
  name: string;
  methods: string[];
  auth_required: boolean;
  summary: string;
};

export type DocsTelemetryData = {
  recorded_at: string;
  database_counts: {
    registered_users: number;
    active_users: number;
    total_queries: number;
    catalog_products: number;
    catalog_datasets: number;
    catalog_import_batches: number;
    trusted_sources: number;
    evidence_records: number;
  };
  active_features: Array<{
    name: string;
    status: string;
    detail: string;
  }>;
  api_endpoints: DocsApiEndpoint[];
  service_health: {
    database: string;
    gemini_configured: boolean;
    gemini_model: string;
    openfda_configured: boolean;
    firebase_auth_configured: boolean;
  };
};

export type DocsOverviewResponse = {
  access: DocsAccessInfo;
  pitch_sections: PitchSectionItem[];
  team: TeamMemberItem[];
  system_telemetry: DocsTelemetryData;
};

export type DocsBlockedErrorPayload = {
  blocked: true;
  detail: string;
  access?: DocsAccessInfo;
};

export async function fetchDocsOverview(
  user?: User | null
): Promise<DocsOverviewResponse> {
  const headers: Record<string, string> = {};
  if (user) {
    try {
      headers.Authorization = `Bearer ${await user.getIdToken()}`;
    } catch {
      // Fall back to unauthenticated request
    }
  }

  const response = await fetch(`${BACKEND_URL}/api/docs/overview/`, {
    headers,
    cache: "no-store",
  });

  if (response.status === 403) {
    const errBody = await response.json().catch(() => ({}));
    const err = new Error(
      errBody?.detail || "Documentation is currently unavailable."
    ) as Error & DocsBlockedErrorPayload;
    err.blocked = true;
    err.detail = err.message;
    err.access = errBody?.access;
    throw err;
  }

  if (!response.ok) {
    throw new Error("Failed to load MediGuard documentation.");
  }

  return response.json();
}

export async function fetchDocsTelemetry(
  user?: User | null
): Promise<{ access: DocsAccessInfo; system_telemetry: DocsTelemetryData }> {
  const headers: Record<string, string> = {};
  if (user) {
    try {
      headers.Authorization = `Bearer ${await user.getIdToken()}`;
    } catch {
      // ignore
    }
  }

  const response = await fetch(`${BACKEND_URL}/api/docs/telemetry/`, {
    headers,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to refresh live telemetry.");
  }

  return response.json();
}

export type DocsAdminPayload = {
  settings: DocsAccessInfo;
  pitch_sections: PitchSectionItem[];
  team: TeamMemberItem[];
};

export async function fetchDocsAdminData(user: User): Promise<DocsAdminPayload> {
  const token = await user.getIdToken();
  const response = await fetch(`${BACKEND_URL}/api/docs/admin/`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body?.detail || "Failed to load docs admin settings.");
  }
  return response.json();
}

export async function updateDocsSettings(
  user: User,
  payload: {
    is_enabled?: boolean;
    visible_from?: string | null;
    visible_until?: string | null;
  }
): Promise<{ settings: DocsAccessInfo }> {
  const token = await user.getIdToken();
  const response = await fetch(`${BACKEND_URL}/api/docs/admin/settings/`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body?.detail || "Failed to update visibility settings.");
  }
  return response.json();
}

export async function updatePitchSection(
  user: User,
  id: number,
  payload: Partial<Pick<PitchSectionItem, "title" | "body" | "callout" | "order" | "is_active">>
): Promise<{ section: PitchSectionItem }> {
  const token = await user.getIdToken();
  const response = await fetch(`${BACKEND_URL}/api/docs/admin/pitch/${id}/`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body?.detail || "Failed to update pitch section.");
  }
  return response.json();
}

export async function createTeamMember(
  user: User,
  payload: {
    name: string;
    role: string;
    email?: string;
    display_order?: number;
    avatar_data?: string;
  }
): Promise<{ member: TeamMemberItem }> {
  const token = await user.getIdToken();
  const response = await fetch(`${BACKEND_URL}/api/docs/admin/team/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body?.detail || "Failed to create team member.");
  }
  return response.json();
}

export async function updateTeamMember(
  user: User,
  id: number,
  payload: {
    name?: string;
    role?: string;
    email?: string;
    display_order?: number;
    avatar_data?: string;
    clear_avatar?: boolean;
  }
): Promise<{ member: TeamMemberItem }> {
  const token = await user.getIdToken();
  const response = await fetch(`${BACKEND_URL}/api/docs/admin/team/${id}/`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body?.detail || "Failed to update team member.");
  }
  return response.json();
}

export async function deleteTeamMember(user: User, id: number): Promise<void> {
  const token = await user.getIdToken();
  const response = await fetch(`${BACKEND_URL}/api/docs/admin/team/${id}/`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body?.detail || "Failed to delete team member.");
  }
}
