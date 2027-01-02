"use client";

/**
 * BackupView — encrypted archive backup management.
 *
 * Three actions:
 *   1. Create & Download — GET /api/backup/archive → browser download
 *   2. Push to Backy — server action → encrypted push to Backy
 *   3. Restore — upload ZIP + encryption key → POST /api/backup/restore
 */

import { Banner } from "@nocoo/basalt/components/banner";
import { Button } from "@nocoo/basalt/components/button";
import { FileDropzone } from "@nocoo/basalt/components/file-dropzone";
import { Input } from "@nocoo/basalt/components/input";
import { Label } from "@nocoo/basalt/components/label";
import { LayerCard } from "@nocoo/basalt/components/layer-card";
import {
  AlertTriangle,
  Archive,
  Check,
  Database,
  Download,
  Key,
  RefreshCw,
  Send,
  Upload,
} from "@nocoo/basalt/icons";
import { useState } from "react";
import { useDashboardState } from "@/contexts/dashboard-context";
import { cn } from "@/lib/utils";
import { formatFileSize, formatTimeAgo } from "@/models/backy";
import { useBackupViewModel } from "@/viewmodels/useBackupViewModel";

// ── Component ────────────────────────────────────────────────────────────

export function BackupView() {
  const vm = useBackupViewModel();
  const { encryptionEnabled } = useDashboardState();
  const [restoreKey, setRestoreKey] = useState("");

  const handleFilesRestore = async (files: File[]) => {
    const file = files[0];
    if (!file || !restoreKey) return;

    await vm.handleRestore(file, restoreKey);
    setRestoreKey("");
  };

  return (
    <div className="space-y-6">
      {/* Error banner */}
      {vm.error && (
        <Banner
          tone="danger"
          size="sm"
          role="alert"
          action={
            <Banner.Action variant="ghost" onClick={vm.clearError}>
              Dismiss
            </Banner.Action>
          }
        >
          {vm.error}
        </Banner>
      )}

      {/* Encryption key warning */}
      {!encryptionEnabled && (
        <Banner
          tone="warning"
          icon={<AlertTriangle />}
          title="Encryption key required"
          description="Set up your encryption key in Settings before creating or restoring backups."
          data-testid="encryption-warning"
        />
      )}

      {/* Legacy migration banner */}
      {vm.legacyBackupCount > 0 && (
        <Banner
          tone="info"
          icon={<Database />}
          title={`${vm.legacyBackupCount} exportable legacy backup${vm.legacyBackupCount > 1 ? "s" : ""} found`}
          description={
            <div className="space-y-2">
              <p>Export your old backups as encrypted archives before they are removed.</p>
              <a
                href="/api/backup/migrate"
                className={cn(
                  "inline-flex items-center gap-1 text-basalt-sm font-medium underline-offset-4 hover:underline",
                  !encryptionEnabled && "pointer-events-none opacity-50",
                )}
                data-testid="legacy-export-link"
              >
                <Download className="size-basalt-icon" />
                Export All Legacy Backups
              </a>
              {!encryptionEnabled && <p>Set up your encryption key in Settings first.</p>}
            </div>
          }
          data-testid="legacy-migration-banner"
        />
      )}

      {/* Create & Download */}
      <LayerCard padding="lg">
        <div className="flex items-center gap-2 mb-4">
          <Archive className="h-5 w-5 text-basalt-primary" />
          <h2 className="text-lg font-medium">Create & Download</h2>
        </div>
        <p className="text-xs text-basalt-muted-foreground mb-4">
          Create an encrypted ZIP archive of all your secrets and download it to your device.
        </p>
        <Button
          size="sm"
          icon={<Download />}
          onClick={() => vm.handleDownloadArchive()}
          disabled={vm.busy || !encryptionEnabled}
          data-testid="download-archive-btn"
        >
          Download Encrypted Archive
        </Button>
      </LayerCard>

      {/* Push to Backy */}
      <LayerCard padding="lg">
        <div className="flex items-center gap-2 mb-4">
          <Send className="h-5 w-5 text-basalt-primary" />
          <h2 className="text-lg font-medium">Push to Backy</h2>
        </div>
        <p className="text-xs text-basalt-muted-foreground mb-4">
          Encrypt and push your secrets to Backy for off-site storage.
        </p>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          <Button
            size="sm"
            icon={<Send />}
            onClick={() => vm.handlePushToBacky()}
            disabled={vm.busy || !encryptionEnabled}
            data-testid="push-backy-btn"
          >
            Push Backup
          </Button>
          <Button
            variant="outline"
            size="sm"
            icon={<RefreshCw />}
            onClick={() => vm.refreshHistory()}
            disabled={vm.busy}
          >
            Refresh History
          </Button>
        </div>

        {/* Push result */}
        {vm.lastPushResult && (
          <Banner
            tone="success"
            size="sm"
            icon={<Check />}
            title={vm.lastPushResult.message}
            {...(vm.lastPushResult.request
              ? {
                  description: `${vm.lastPushResult.request.secretCount} secrets · ${formatFileSize(vm.lastPushResult.request.fileSizeBytes)} · ${vm.lastPushResult.durationMs}ms`,
                }
              : {})}
            data-testid="push-result"
          />
        )}

        {/* History */}
        {vm.history && vm.history.recent_backups.length > 0 && (
          <div className="mt-4">
            <h3 className="text-sm font-medium mb-2">Recent Backups</h3>
            <ul className="space-y-2" aria-label="Backup history">
              {vm.history.recent_backups.slice(0, 5).map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-center justify-between text-xs text-basalt-muted-foreground py-1 border-b border-basalt-border last:border-0"
                >
                  <span className="min-w-0 truncate">{entry.tag || "Backup"}</span>
                  <span className="shrink-0 ml-2">
                    {formatTimeAgo(new Date(entry.created_at))}
                    {entry.file_size ? ` · ${formatFileSize(entry.file_size)}` : ""}
                  </span>
                </li>
              ))}
            </ul>
            {vm.history.total_backups > 5 && (
              <p className="text-xs text-basalt-muted-foreground mt-2">
                {vm.history.total_backups} total backups
              </p>
            )}
          </div>
        )}
      </LayerCard>

      {/* Restore */}
      <LayerCard padding="lg">
        <div className="flex items-center gap-2 mb-4">
          <Upload className="h-5 w-5 text-basalt-primary" />
          <h2 className="text-lg font-medium">Restore from Backup</h2>
        </div>
        <p className="text-xs text-basalt-muted-foreground mb-4">
          Upload an encrypted ZIP archive and enter the encryption key to restore secrets.
        </p>

        <div className="space-y-4">
          {/* Encryption key input */}
          <div className="space-y-2">
            <Label htmlFor="restore-key">Encryption Key</Label>
            <div className="flex items-center gap-2">
              <Key className="h-4 w-4 text-basalt-muted-foreground shrink-0" />
              <Input
                id="restore-key"
                type="password"
                value={restoreKey}
                onChange={(e) => setRestoreKey(e.target.value)}
                placeholder="Enter the encryption key used to create the archive"
                disabled={vm.busy}
                className="min-w-0 flex-1"
                data-testid="restore-key-input"
              />
            </div>
          </div>

          {/* Archive dropzone */}
          <FileDropzone
            label="Encrypted backup archive"
            description="Select or drop a .zip archive encrypted with the key above"
            accept=".zip"
            multiple={false}
            disabled={vm.busy || !restoreKey}
            browseLabel="Upload & Restore"
            onFilesAccepted={handleFilesRestore}
          />

          {/* Restore result */}
          {vm.lastRestoreResult && (
            <Banner
              tone="success"
              size="sm"
              icon={<Check />}
              title="Restore complete"
              description={`${vm.lastRestoreResult.imported} imported · ${vm.lastRestoreResult.skipped} skipped · ${vm.lastRestoreResult.duplicates} duplicates`}
              data-testid="restore-result"
            />
          )}
        </div>
      </LayerCard>
    </div>
  );
}
