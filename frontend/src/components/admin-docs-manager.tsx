"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "firebase/auth";
import {
  CalendarClock,
  Check,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Save,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import {
  createTeamMember,
  deleteTeamMember,
  fetchDocsAdminData,
  updateDocsSettings,
  updatePitchSection,
  updateTeamMember,
  type DocsAccessInfo,
  type PitchSectionItem,
  type TeamMemberItem,
} from "@/lib/api";

function isoToLocalInput(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

function localInputToIso(val: string): string | null {
  if (!val.trim()) return null;
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString();
}

function readFileAsDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Please select a JPEG, PNG, or WebP image."));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      reject(new Error("Image must be 5 MB or smaller."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.readAsDataURL(file);
  });
}

const STATUS_BADGE: Record<DocsAccessInfo["status"], { label: string; cls: string }> = {
  public: { label: "Public", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  hidden: { label: "Hidden", cls: "bg-slate-100 text-slate-700 border-slate-200" },
  scheduled: { label: "Scheduled", cls: "bg-amber-50 text-amber-800 border-amber-200" },
  expired: { label: "Expired", cls: "bg-rose-50 text-rose-700 border-rose-200" },
};

export function AdminDocsManager({ user }: { user: User }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Settings state
  const [settings, setSettings] = useState<DocsAccessInfo | null>(null);
  const [isEnabled, setIsEnabled] = useState(true);
  const [visibleFrom, setVisibleFrom] = useState("");
  const [visibleUntil, setVisibleUntil] = useState("");
  const [savingSettings, setSavingSettings] = useState(false);

  // Pitch sections state
  const [sections, setSections] = useState<PitchSectionItem[]>([]);
  const [selectedSectionId, setSelectedSectionId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editOrder, setEditOrder] = useState(1);
  const [editActive, setEditActive] = useState(true);
  const [editBody, setEditBody] = useState("");
  const [editCallout, setEditCallout] = useState("");
  const [savingSection, setSavingSection] = useState(false);

  // Team state
  const [team, setTeam] = useState<TeamMemberItem[]>([]);
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newOrder, setNewOrder] = useState(1);
  const [newAvatarData, setNewAvatarData] = useState("");
  const [savingTeam, setSavingTeam] = useState(false);

  const [editingMemberId, setEditingMemberId] = useState<number | null>(null);
  const [mName, setMName] = useState("");
  const [mRole, setMRole] = useState("");
  const [mEmail, setMEmail] = useState("");
  const [mOrder, setMOrder] = useState(1);
  const [mAvatarData, setMAvatarData] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const selectSection = useCallback((sec: PitchSectionItem) => {
    setSelectedSectionId(sec.id);
    setEditTitle(sec.title);
    setEditOrder(sec.order);
    setEditActive(sec.is_active);
    setEditBody(sec.body);
    setEditCallout(sec.callout || "");
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = await fetchDocsAdminData(user);
      setSettings(payload.settings);
      setIsEnabled(payload.settings.is_enabled);
      setVisibleFrom(isoToLocalInput(payload.settings.visible_from));
      setVisibleUntil(isoToLocalInput(payload.settings.visible_until));
      setSections(payload.pitch_sections);
      if (payload.pitch_sections.length > 0) {
        selectSection(payload.pitch_sections[0]);
      }
      setTeam(payload.team);
      setNewOrder(payload.team.length + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load docs manager.");
    } finally {
      setLoading(false);
    }
  }, [user, selectSection]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleSaveSettings = async () => {
    setSavingSettings(true);
    setError(null);
    try {
      const res = await updateDocsSettings(user, {
        is_enabled: isEnabled,
        visible_from: localInputToIso(visibleFrom),
        visible_until: localInputToIso(visibleUntil),
      });
      setSettings(res.settings);
      setIsEnabled(res.settings.is_enabled);
      setVisibleFrom(isoToLocalInput(res.settings.visible_from));
      setVisibleUntil(isoToLocalInput(res.settings.visible_until));
      showToast("Visibility & schedule saved.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save visibility.");
    } finally {
      setSavingSettings(false);
    }
  };

  const handleSaveSection = async () => {
    if (!selectedSectionId) return;
    setSavingSection(true);
    setError(null);
    try {
      const res = await updatePitchSection(user, selectedSectionId, {
        title: editTitle,
        order: editOrder,
        is_active: editActive,
        body: editBody,
        callout: editCallout,
      });
      setSections((prev) =>
        prev
          .map((s) => (s.id === res.section.id ? res.section : s))
          .sort((a, b) => a.order - b.order)
      );
      showToast("Pitch section updated on /docs.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update pitch section.");
    } finally {
      setSavingSection(false);
    }
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingTeam(true);
    setError(null);
    try {
      const res = await createTeamMember(user, {
        name: newName,
        role: newRole,
        email: newEmail,
        display_order: newOrder,
        avatar_data: newAvatarData || undefined,
      });
      const updated = [...team, res.member].sort(
        (a, b) => a.display_order - b.display_order
      );
      setTeam(updated);
      setNewName("");
      setNewRole("");
      setNewEmail("");
      setNewAvatarData("");
      setNewOrder(updated.length + 1);
      showToast("Team member added (avatar auto-resized to 400x400).");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add team member.");
    } finally {
      setSavingTeam(false);
    }
  };

  const handleStartEditMember = (m: TeamMemberItem) => {
    setEditingMemberId(m.id);
    setMName(m.name);
    setMRole(m.role);
    setMEmail(m.email);
    setMOrder(m.display_order);
    setMAvatarData("");
  };

  const handleSaveMember = async (id: number) => {
    setSavingTeam(true);
    setError(null);
    try {
      const res = await updateTeamMember(user, id, {
        name: mName,
        role: mRole,
        email: mEmail,
        display_order: mOrder,
        ...(mAvatarData ? { avatar_data: mAvatarData } : {}),
      });
      setTeam((prev) =>
        prev
          .map((m) => (m.id === id ? res.member : m))
          .sort((a, b) => a.display_order - b.display_order)
      );
      setEditingMemberId(null);
      showToast("Team member updated.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update team member.");
    } finally {
      setSavingTeam(false);
    }
  };

  const handleDeleteMember = async (id: number) => {
    setSavingTeam(true);
    setError(null);
    try {
      await deleteTeamMember(user, id);
      setTeam((prev) => prev.filter((m) => m.id !== id));
      showToast("Team member removed.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete team member.");
    } finally {
      setSavingTeam(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white py-16 text-sm text-slate-500">
        <Loader2 className="mr-2 size-4 animate-spin" /> Loading /docs manager...
      </div>
    );
  }

  const badge = settings ? STATUS_BADGE[settings.status] : STATUS_BADGE.hidden;
  const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
          {error}
        </div>
      )}
      {toast && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <Check className="size-4" />
          {toast}
        </div>
      )}

      {/* 1. Visibility & Scheduling */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <CalendarClock className="size-4 text-[#0F172A]" />
              /docs Visibility &amp; Access Schedule
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Control public access to <code className="rounded bg-slate-100 px-1">/docs</code>. Admins can always preview.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <span className={`rounded-full border px-3 py-1 text-xs font-bold ${badge.cls}`}>
              Status: {badge.label}
            </span>
            <Link
              href="/docs"
              target="_blank"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Preview /docs <ExternalLink className="size-3" />
            </Link>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
            <div>
              <p className="text-xs font-bold text-slate-900">Public Access</p>
              <p className="text-[11px] text-slate-500">
                {isEnabled ? "Enabled (subject to schedule)" : "Disabled for all non-admins"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsEnabled((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                isEnabled
                  ? "bg-[#0F172A] text-white"
                  : "bg-slate-300 text-slate-800"
              }`}
            >
              {isEnabled ? <Eye className="size-3.5" /> : <EyeOff className="size-3.5" />}
              {isEnabled ? "ON" : "OFF"}
            </button>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Visible From ({localTz})
            </label>
            <input
              type="datetime-local"
              value={visibleFrom}
              onChange={(e) => setVisibleFrom(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#0F172A]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Visible Until ({localTz})
            </label>
            <input
              type="datetime-local"
              value={visibleUntil}
              onChange={(e) => setVisibleUntil(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#0F172A]"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setVisibleFrom("");
              setVisibleUntil("");
            }}
            className="text-xs font-semibold text-slate-500 hover:text-slate-900"
          >
            Clear Schedule Window
          </button>
          <button
            type="button"
            onClick={handleSaveSettings}
            disabled={savingSettings}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
          >
            <Save className="size-3.5" />
            {savingSettings ? "Saving..." : "Save Visibility Settings"}
          </button>
        </div>
      </section>

      {/* 2. Pitch Deck Editor */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-base font-bold text-slate-900">
            YC-Style Pitch Deck Editor (10 Sections)
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Select any section to edit its title, Markdown body, or callout disclaimer. Changes publish immediately to /docs.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <div className="space-y-1.5">
            {sections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => selectSection(sec)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                  selectedSectionId === sec.id
                    ? "bg-slate-900 text-white"
                    : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span className="truncate">{sec.title}</span>
                {!sec.is_active && (
                  <span className="ml-2 shrink-0 rounded bg-amber-200 px-1.5 py-0.5 text-[10px] text-amber-900">
                    Hidden
                  </span>
                )}
              </button>
            ))}
          </div>

          {selectedSectionId && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_90px_110px]">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Section Title
                  </label>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#0F172A]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={editOrder}
                    onChange={(e) => setEditOrder(Number(e.target.value) || 1)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#0F172A]"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => setEditActive((v) => !v)}
                    className={`w-full rounded-xl border px-3 py-2 text-xs font-bold ${
                      editActive
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-slate-200 bg-slate-100 text-slate-600"
                    }`}
                  >
                    {editActive ? "Active" : "Hidden"}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Markdown Body
                </label>
                <textarea
                  rows={9}
                  value={editBody}
                  onChange={(e) => setEditBody(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-xs text-slate-900 outline-none focus:border-[#0F172A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Highlighted Callout / Disclaimer (Optional)
                </label>
                <textarea
                  rows={2}
                  value={editCallout}
                  onChange={(e) => setEditCallout(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#0F172A]"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveSection}
                  disabled={savingSection}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] disabled:opacity-50"
                >
                  <Save className="size-3.5" />
                  {savingSection ? "Saving..." : "Save Section"}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Team Showcase Manager */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Users className="size-4 text-[#0F172A]" />
            Team Showcase Manager
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Uploaded avatars are validated server-side and auto-cropped/resized to 400x400 WebP/JPEG.
          </p>
        </div>

        {/* Add Member Form */}
        <form onSubmit={handleAddMember} className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2 lg:grid-cols-5">
          <input
            type="text"
            required
            placeholder="Full Name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#0F172A]"
          />
          <input
            type="text"
            required
            placeholder="Role (e.g. Founder & Architect)"
            value={newRole}
            onChange={(e) => setNewRole(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#0F172A]"
          />
          <input
            type="email"
            placeholder="Email (optional)"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#0F172A]"
          />
          <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#0F172A]">
            <Upload className="size-3.5" />
            <span className="truncate">{newAvatarData ? "Image Ready" : "Upload Photo"}</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                try {
                  const uri = await readFileAsDataUri(file);
                  setNewAvatarData(uri);
                } catch (err) {
                  setError(err instanceof Error ? err.message : "Invalid image.");
                }
              }}
            />
          </label>
          <button
            type="submit"
            disabled={savingTeam}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
          >
            <Plus className="size-3.5" />
            Add Member
          </button>
        </form>

        {/* Members List */}
        <div className="mt-5 space-y-3">
          {team.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-500">
              No team members added yet.
            </p>
          ) : (
            team.map((m) => (
              <div
                key={m.id}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                {editingMemberId === m.id ? (
                  <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-4">
                    <input
                      type="text"
                      value={mName}
                      onChange={(e) => setMName(e.target.value)}
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                    />
                    <input
                      type="text"
                      value={mRole}
                      onChange={(e) => setMRole(e.target.value)}
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                    />
                    <input
                      type="email"
                      value={mEmail}
                      onChange={(e) => setMEmail(e.target.value)}
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                    />
                    <label className="flex cursor-pointer items-center justify-center gap-1 rounded-lg border border-dashed border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-600">
                      <Upload className="size-3" />
                      {mAvatarData ? "New Photo" : "Change Photo"}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          try {
                            setMAvatarData(await readFileAsDataUri(f));
                          } catch (err) {
                            setError(err instanceof Error ? err.message : "Invalid image.");
                          }
                        }}
                      />
                    </label>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    {m.avatar_data ? (
                      <img
                        src={m.avatar_data}
                        alt={m.name}
                        className="size-11 rounded-full border border-slate-200 object-cover"
                      />
                    ) : (
                      <div className="flex size-11 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white uppercase">
                        {m.name?.[0] || "M"}
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-bold text-slate-900">{m.name}</p>
                      <p className="text-[11px] font-semibold text-[#3B4049]">{m.role}</p>
                      {m.email && <p className="text-[11px] text-slate-500">{m.email}</p>}
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  {editingMemberId === m.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleSaveMember(m.id)}
                        disabled={savingTeam}
                        className="rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E293B]"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingMemberId(null)}
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => handleStartEditMember(m)}
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMember(m.id)}
                        disabled={savingTeam}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
