import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Inbox,
  Lock,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  TrendingUp,
  Upload,
  Users,
  X,
} from "lucide-react";
import {
  buildContactsCsv,
  deleteContactEntry,
  fetchContactEntries,
  importContactEntries,
  parseContactsCsv,
  SAMPLE_CONTACTS_CSV,
  type ContactEntry,
} from "../lib/contactApi";

const ADMIN_KEY_STORAGE = "vhois_admin_key";
const IDLE_LOCK_MS = 30 * 60 * 1000;

function downloadFile(filename: string, content: string, mime = "text/csv;charset=utf-8;") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function ContactAdmin() {
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem(ADMIN_KEY_STORAGE) || "");
  const [inputKey, setInputKey] = useState("");
  const [authed, setAuthed] = useState(false);
  const [entries, setEntries] = useState<ContactEntry[]>([]);
  const [smtpConfigured, setSmtpConfigured] = useState(false);
  const [encryptionLabel, setEncryptionLabel] = useState("AES-256-GCM");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [useCaseFilter, setUseCaseFilter] = useState("ALL");
  const [selected, setSelected] = useState<ContactEntry | null>(null);
  const [importing, setImporting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Prevent search engine indexing of this encrypted admin portal
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Encrypted Enquiries Vault | Vhois AI";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow, noarchive";
    document.head.appendChild(meta);
    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);

  const handleLock = useCallback(() => {
    sessionStorage.removeItem(ADMIN_KEY_STORAGE);
    setAdminKey("");
    setInputKey("");
    setAuthed(false);
    setEntries([]);
    setSelected(null);
    setNotice(null);
  }, []);

  // Auto-lock session after 30 minutes of inactivity
  useEffect(() => {
    if (!authed) return;
    let timer = window.setTimeout(handleLock, IDLE_LOCK_MS);
    const reset = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(handleLock, IDLE_LOCK_MS);
    };
    window.addEventListener("mousemove", reset);
    window.addEventListener("keydown", reset);
    window.addEventListener("click", reset);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("mousemove", reset);
      window.removeEventListener("keydown", reset);
      window.removeEventListener("click", reset);
    };
  }, [authed, handleLock]);

  const load = useCallback(async (keyToUse: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchContactEntries(keyToUse);
      setEntries(res.entries);
      setSmtpConfigured(res.smtpConfigured);
      setEncryptionLabel(res.encryption);
      setAuthed(true);
      sessionStorage.setItem(ADMIN_KEY_STORAGE, keyToUse);
      setAdminKey(keyToUse);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Invalid admin key or API unreachable. Check WAITLIST_ADMIN_SECRET."
      );
      setAuthed(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (adminKey) {
      void load(adminKey);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputKey.trim()) return;
    void load(inputKey.trim());
  };

  const useCases = useMemo(() => {
    const set = new Set<string>();
    entries.forEach((e) => {
      if (e.use_case) set.add(e.use_case);
    });
    return Array.from(set).sort();
  }, [entries]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((e) => {
      if (useCaseFilter !== "ALL" && e.use_case !== useCaseFilter) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        (e.company || "").toLowerCase().includes(q) ||
        (e.phone || "").toLowerCase().includes(q) ||
        (e.role || "").toLowerCase().includes(q) ||
        e.use_case.toLowerCase().includes(q) ||
        e.message.toLowerCase().includes(q)
      );
    });
  }, [entries, searchQuery, useCaseFilter]);

  const stats = useMemo(() => {
    const todayPrefix = new Date().toISOString().slice(0, 10);
    const today = entries.filter((e) => e.created_at?.startsWith(todayPrefix)).length;
    const companies = new Set(
      entries.map((e) => (e.company || "").trim().toLowerCase()).filter(Boolean)
    ).size;
    return { total: entries.length, today, companies };
  }, [entries]);

  const handleExportCsv = () => {
    const csv = buildContactsCsv(filtered);
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(`vhois-enquiries-${stamp}.csv`, csv);
    setNotice(`Exported ${filtered.length} enquiry row(s) to CSV.`);
  };

  const handleDownloadTemplate = () => {
    downloadFile("vhois-enquiries-template.csv", SAMPLE_CONTACTS_CSV);
  };

  const handleCsvFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setImporting(true);
    setError(null);
    setNotice(null);
    try {
      const text = await file.text();
      const parsed = parseContactsCsv(text);
      if (parsed.length === 0) {
        throw new Error(
          "No valid rows found. Ensure your CSV has Name and Email columns (download template for example)."
        );
      }
      const res = await importContactEntries(adminKey, parsed);
      setNotice(
        `CSV imported cleanly: ${res.imported} added${res.skipped ? `, ${res.skipped} skipped` : ""} (all PII AES-256-GCM encrypted).`
      );
      await load(adminKey);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to import CSV");
    } finally {
      setImporting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Permanently delete this enquiry?")) return;
    setDeletingId(id);
    setError(null);
    try {
      await deleteContactEntry(adminKey, id);
      setEntries((prev) => prev.filter((item) => item.id !== id));
      if (selected?.id === id) setSelected(null);
      setNotice("Enquiry deleted.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setDeletingId(null);
    }
  };

  /* =========================================================
     LOCKED VIEW (Encrypted Vault Login)
     ========================================================= */
  if (!authed) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-[#f8faff] to-white flex items-center justify-center px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md rounded-3xl border border-gray-200 bg-white shadow-soft-lg p-7 sm:p-8"
        >
          <div className="flex items-center gap-3.5 mb-6">
            <div className="w-11 h-11 rounded-2xl bg-primary-600 text-white flex items-center justify-center shadow-glow-primary shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl text-gray-900">
                Contact Enquiries Vault
              </h1>
              <p className="text-xs text-gray-500">
                AES-256-GCM encrypted · Timing-safe auth
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-secret-input"
                className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1.5"
              >
                Admin Secret Key
              </label>
              <input
                id="admin-secret-input"
                type="password"
                autoComplete="current-password"
                required
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                placeholder="Enter your admin key"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15"
              />
            </div>

            {error && (
              <p className="text-xs font-mono text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-primary-600 text-white text-sm font-semibold shadow-glow-primary hover:bg-primary-700 disabled:opacity-60 transition-all"
            >
              {loading ? "Decrypting Vault..." : "Unlock Encrypted Portal"}
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400 font-mono">
            <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              TLS + AES-256-GCM
            </span>
            <span>noindex protected</span>
          </div>
        </motion.div>
      </div>
    );
  }

  /* =========================================================
     UNLOCKED ENCRYPTED ADMIN DASHBOARD
     ========================================================= */
  return (
    <div className="min-h-screen bg-gray-50/70 pt-24 sm:pt-28 pb-16">
      <div className="page-bleed max-w-7xl mx-auto space-y-6">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-primary-600 text-white flex items-center justify-center shadow-glow-primary shrink-0">
              <Inbox className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight">
                  Contact Enquiries
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10.5px] font-mono font-bold text-emerald-700">
                  <ShieldCheck className="w-3 h-3" />
                  {encryptionLabel}
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10.5px] font-mono font-bold ${
                    smtpConfigured
                      ? "bg-primary-50 border-primary-200 text-primary-700"
                      : "bg-amber-50 border-amber-200 text-amber-700"
                  }`}
                >
                  <Mail className="w-3 h-3" />
                  {smtpConfigured ? "SMTP Connected (info@vhoisai.in)" : "SMTP Pending Env"}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-gray-500">
                <span>All website enquiries, encrypted at rest</span>
                <span className="text-gray-300">·</span>
                <Link to="/admin/waitlist" className="text-primary-600 hover:underline font-medium">
                  Waitlist Admin
                </Link>
                <Link
                  to="/admin/cc-validation"
                  className="text-primary-600 hover:underline font-medium"
                >
                  QA Validation Admin
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void load(adminKey)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-gray-200 text-xs font-semibold text-gray-700 hover:border-primary-300 hover:text-primary-700 shadow-sm transition-all"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,text/csv"
              onChange={handleCsvFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={importing}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-primary-200 text-xs font-semibold text-primary-700 hover:bg-primary-50 shadow-sm transition-all"
            >
              <Upload className="w-3.5 h-3.5" />
              {importing ? "Importing..." : "Import CSV"}
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary-600 text-white text-xs font-semibold hover:bg-primary-700 shadow-sm transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV ({filtered.length})
            </button>

            <button
              type="button"
              onClick={handleDownloadTemplate}
              title="Download sample CSV import template"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs font-semibold text-gray-600 hover:text-gray-900 shadow-sm transition-all"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Sample CSV
            </button>

            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-rose-200 text-xs font-semibold text-rose-600 hover:bg-rose-50 shadow-sm transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              Lock
            </button>
          </div>
        </div>

        {/* Notifications */}
        {notice && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-800 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              {notice}
            </span>
            <button type="button" onClick={() => setNotice(null)} className="text-emerald-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-mono text-rose-700 flex items-center justify-between gap-2">
            <span>{error}</span>
            <button type="button" onClick={() => setError(null)} className="text-rose-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { label: "Total Enquiries", value: stats.total, icon: Users, tone: "text-primary-600" },
            { label: "Received Today", value: stats.today, icon: TrendingUp, tone: "text-emerald-600" },
            { label: "Unique Companies", value: stats.companies, icon: Building2, tone: "text-sky-600" },
            {
              label: "Vault Encryption",
              value: "AES-256",
              icon: ShieldCheck,
              tone: "text-violet-600",
            },
          ].map(({ label, value, icon: Icon, tone }) => (
            <div
              key={label}
              className="rounded-2xl border border-gray-200/90 bg-white p-4 sm:p-5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-gray-500">
                  {label}
                </span>
                <Icon className={`w-4 h-4 ${tone}`} />
              </div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-gray-900">
                {value}
              </div>
            </div>
          ))}
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, company, phone, or message..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-gray-900 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15"
            />
          </div>
          <select
            value={useCaseFilter}
            onChange={(e) => setUseCaseFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-gray-700 font-medium focus:outline-none focus:border-primary-500"
          >
            <option value="ALL">All Use Cases ({entries.length})</option>
            {useCases.map((uc) => (
              <option key={uc} value={uc}>
                {uc}
              </option>
            ))}
          </select>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block rounded-3xl border border-gray-200/90 bg-white shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/80 text-[11px] font-mono uppercase tracking-wider text-gray-500">
                  <th className="px-5 py-3.5">Contact</th>
                  <th className="px-4 py-3.5">Company &amp; Role</th>
                  <th className="px-4 py-3.5">Use Case</th>
                  <th className="px-4 py-3.5">Message</th>
                  <th className="px-4 py-3.5">Date</th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => setSelected(row)}
                    className="hover:bg-primary-50/35 cursor-pointer transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <div className="font-semibold text-gray-900 flex items-center gap-1.5">
                        {row.name}
                        {row.encrypted && (
                          <span title="Stored AES-256-GCM encrypted">
                            <Lock className="w-3 h-3 text-emerald-500" />
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-primary-600">{row.email}</div>
                      {row.phone && <div className="text-xs text-gray-500 font-mono">{row.phone}</div>}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="text-gray-900 font-medium">{row.company || "-"}</div>
                      {row.role && <div className="text-xs text-gray-500">{row.role}</div>}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-block px-2.5 py-1 rounded-full bg-primary-50 border border-primary-100 text-xs font-semibold text-primary-700 whitespace-nowrap">
                        {row.use_case}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 max-w-xs">
                      <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                        {row.message}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-gray-500 font-mono whitespace-nowrap">
                      {new Date(row.created_at).toLocaleString()}
                    </td>
                    <td
                      className="px-4 py-3.5 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        disabled={deletingId === row.id}
                        onClick={() => void handleDelete(row.id)}
                        aria-label="Delete enquiry"
                        className="p-2 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-16 text-sm text-gray-400 font-mono">
                No matching enquiries found.
              </div>
            )}
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-3">
          {filtered.map((row) => (
            <div
              key={row.id}
              onClick={() => setSelected(row)}
              className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-bold text-sm text-gray-900">{row.name}</div>
                  <div className="text-xs text-primary-600">{row.email}</div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-primary-50 text-[10px] font-semibold text-primary-700 shrink-0">
                  {row.use_case}
                </span>
              </div>
              {(row.company || row.phone) && (
                <div className="text-xs text-gray-500">
                  {[row.company, row.role, row.phone].filter(Boolean).join(" · ")}
                </div>
              )}
              <p className="text-xs text-gray-700 line-clamp-2 leading-relaxed">{row.message}</p>
              <div className="text-[10px] font-mono text-gray-400">
                {new Date(row.created_at).toLocaleString()}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-sm text-gray-400 font-mono bg-white rounded-2xl border border-gray-200">
              No matching enquiries found.
            </div>
          )}
        </div>
      </div>

      {/* Full Enquiry Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-gray-900/40 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl border border-gray-200 bg-white shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/70 flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-display font-bold text-lg text-gray-900">{selected.name}</h2>
                  <p className="text-xs text-gray-500 font-mono">
                    {new Date(selected.created_at).toLocaleString()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-gray-50 border border-gray-100 p-3">
                    <div className="text-gray-400 font-mono uppercase text-[10px]">Email</div>
                    <a
                      href={`mailto:${selected.email}`}
                      className="text-primary-600 font-semibold hover:underline break-all"
                    >
                      {selected.email}
                    </a>
                  </div>
                  <div className="rounded-xl bg-gray-50 border border-gray-100 p-3">
                    <div className="text-gray-400 font-mono uppercase text-[10px]">Phone</div>
                    {selected.phone ? (
                      <a href={`tel:${selected.phone}`} className="text-gray-900 font-semibold">
                        {selected.phone}
                      </a>
                    ) : (
                      <span className="text-gray-400">Not provided</span>
                    )}
                  </div>
                  <div className="rounded-xl bg-gray-50 border border-gray-100 p-3">
                    <div className="text-gray-400 font-mono uppercase text-[10px]">
                      Company &amp; Role
                    </div>
                    <div className="text-gray-900 font-semibold">
                      {[selected.company, selected.role].filter(Boolean).join(" · ") || "Not provided"}
                    </div>
                  </div>
                  <div className="rounded-xl bg-gray-50 border border-gray-100 p-3">
                    <div className="text-gray-400 font-mono uppercase text-[10px]">Use Case</div>
                    <div className="text-primary-700 font-semibold">{selected.use_case}</div>
                  </div>
                </div>

                <div>
                  <div className="text-[10.5px] font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                    Message
                  </div>
                  <div className="rounded-2xl bg-slate-50 border border-gray-200/80 p-4 text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
                    {selected.message}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: Vhois AI Enquiry - ${selected.use_case}`)}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary-600 text-white text-xs font-semibold hover:bg-primary-700 shadow-sm"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Reply via Email
                    </a>
                    {selected.phone && (
                      <a
                        href={`tel:${selected.phone}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 text-xs font-semibold hover:border-primary-300"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        Call
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDelete(selected.id)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
