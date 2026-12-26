"use client";

/**
 * ImportDialog — allows users to import secrets from various formats.
 */

import { Button } from "@nocoo/basalt/components/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@nocoo/basalt/components/dialog";
import { Field } from "@nocoo/basalt/components/field";
import { FileDropzone } from "@nocoo/basalt/components/file-dropzone";
import { Textarea } from "@nocoo/basalt/components/textarea";
import { useCallback, useRef, useState } from "react";
import type { ImportFormat, ParsedSecret } from "@/models/types";

// ── Types ────────────────────────────────────────────────────────────────

export interface ImportDialogProps {
  open: boolean;
  onClose: () => void;
  onParse: (content: string, format?: ImportFormat) => void;
  onImport: (
    secrets: { name: string; secret: string; account?: string }[],
  ) => Promise<{ imported: number; skipped: number; duplicates: number } | null>;
  parsedSecrets: ParsedSecret[];
  detectedFormat: ImportFormat | null;
  error: string | null;
  /** Whether an operation is in progress. */
  busy?: boolean;
  /** Optional element that should regain focus after the dialog closes. */
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

// ── Component ────────────────────────────────────────────────────────────

export function ImportDialog({
  open,
  onClose,
  onParse,
  onImport,
  parsedSecrets,
  detectedFormat,
  error,
  busy = false,
  returnFocusRef,
}: ImportDialogProps) {
  const [content, setContent] = useState("");
  const triggerFocusRef = useRef<HTMLElement | null>(null);

  const handleFilesAccepted = useCallback(
    (files: File[]) => {
      const file = files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setContent(text);
        onParse(text);
      };
      reader.readAsText(file);
    },
    [onParse],
  );

  const handlePaste = useCallback(() => {
    if (content.trim()) {
      onParse(content);
    }
  }, [content, onParse]);

  const handleImport = useCallback(async () => {
    const input = parsedSecrets.map((s) => ({
      name: s.name,
      secret: s.secret,
      ...(s.account ? { account: s.account } : {}),
    }));
    const result = await onImport(input);
    if (result) {
      onClose();
    }
  }, [parsedSecrets, onImport, onClose]);

  return (
    <Dialog open={open} onOpenChange={(next) => (!next ? onClose() : undefined)}>
      <DialogContent
        size="lg"
        closeLabel="Close dialog"
        aria-label="Import secrets"
        onOpenAutoFocus={() => {
          triggerFocusRef.current =
            returnFocusRef?.current ??
            (document.activeElement instanceof HTMLElement ? document.activeElement : null);
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          if (triggerFocusRef.current?.isConnected) triggerFocusRef.current.focus();
        }}
      >
        <DialogHeader>
          <DialogTitle>Import Secrets</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* File upload */}
          <FileDropzone
            label="Import secrets file"
            description="JSON, text, CSV or RTF import source"
            accept=".json,.txt,.csv,.rtf"
            multiple={false}
            onFilesAccepted={handleFilesAccepted}
          />

          {/* Or paste content */}
          <div className="space-y-2">
            <Field label="Or paste content" htmlFor="import-content">
              <Textarea
                id="import-content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste otpauth:// URIs, JSON, or CSV..."
                rows={4}
                className="w-full font-mono"
              />
            </Field>
            <Button variant="outline" size="sm" onClick={handlePaste} disabled={!content.trim()}>
              Parse
            </Button>
          </div>

          {/* Results */}
          {detectedFormat && (
            <p className="text-sm text-basalt-muted-foreground">
              Detected format: <strong>{detectedFormat}</strong>
            </p>
          )}

          {parsedSecrets.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-2">
                Found {parsedSecrets.length} secret{parsedSecrets.length !== 1 ? "s" : ""}
              </p>
              <ul className="max-h-40 overflow-y-auto space-y-1" aria-label="Parsed secrets">
                {parsedSecrets.map((s) => (
                  <li
                    key={`${s.name}::${s.account ?? ""}::${s.secret}`}
                    className="text-xs text-basalt-muted-foreground"
                  >
                    {s.name}
                    {s.account ? ` (${s.account})` : ""}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {error && (
            <p className="text-sm text-basalt-danger" role="alert">
              {error}
            </p>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleImport} disabled={parsedSecrets.length === 0 || busy}>
            {busy
              ? "Importing..."
              : `Import ${parsedSecrets.length} Secret${parsedSecrets.length !== 1 ? "s" : ""}`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
