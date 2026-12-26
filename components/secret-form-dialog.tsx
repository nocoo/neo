"use client";

/**
 * SecretFormDialog — shared form for creating and editing secrets.
 * Includes a color picker for assigning card colors.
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
import { Input } from "@nocoo/basalt/components/input";
import { Check } from "@nocoo/basalt/icons";
import * as RadioGroupPrimitive from "@nocoo/basalt/primitives/radio-group";
import { useCallback, useEffect, useRef, useState } from "react";
import { CARD_THEMES, resolveThemeKey } from "@/components/secret-card";
import { cn } from "@/lib/utils";
import type { CreateSecretInput, Secret, UpdateSecretInput } from "@/models/types";

// ── Types ────────────────────────────────────────────────────────────────

export interface SecretFormDialogProps {
  /** If provided, edit mode; otherwise, create mode. */
  secret?: Secret;
  /** Whether the dialog is open. */
  open: boolean;
  /** Close the dialog. */
  onClose: () => void;
  /** Create handler (create mode). */
  onCreate?: (input: CreateSecretInput) => Promise<boolean>;
  /** Update handler (edit mode). */
  onUpdate?: (input: UpdateSecretInput) => Promise<boolean>;
  /** Optional element that should regain focus after the dialog closes. */
  returnFocusRef?: React.RefObject<HTMLElement | null>;
  /** Whether an operation is in progress. */
  busy?: boolean;
}

// ── Component ────────────────────────────────────────────────────────────

export function SecretFormDialog({
  secret,
  open,
  onClose,
  onCreate,
  onUpdate,
  returnFocusRef,
  busy = false,
}: SecretFormDialogProps) {
  const isEdit = !!secret;

  const [name, setName] = useState("");
  const [account, setAccount] = useState("");
  const [secretValue, setSecretValue] = useState("");
  const [color, setColor] = useState<string>("");
  const [formError, setFormError] = useState<string | null>(null);
  const triggerFocusRef = useRef<HTMLElement | null>(null);

  // Sync form when opening in edit mode
  useEffect(() => {
    if (open && secret) {
      setName(secret.name);
      setAccount(secret.account || "");
      setSecretValue(secret.secret);
      // Resolve the effective displayed color (user-set or hash-derived)
      setColor(resolveThemeKey(secret));
      setFormError(null);
    } else if (open) {
      setName("");
      setAccount("");
      setSecretValue("");
      setColor("");
      setFormError(null);
    }
  }, [open, secret]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setFormError(null);

      if (!name.trim()) {
        setFormError("Name is required");
        return;
      }

      if (!isEdit && !secretValue.trim()) {
        setFormError("Secret key is required");
        return;
      }

      if (isEdit && secret && onUpdate) {
        const input: UpdateSecretInput = { id: secret.id, name: name.trim() };
        if (account.trim()) input.account = account.trim();
        input.color = color;
        const success = await onUpdate(input);
        if (success) onClose();
      } else if (onCreate) {
        const input: CreateSecretInput = {
          name: name.trim(),
          secret: secretValue.trim(),
        };
        if (account.trim()) input.account = account.trim();
        if (color) input.color = color;
        const success = await onCreate(input);
        if (success) onClose();
      }
    },
    [name, account, secretValue, color, isEdit, secret, onCreate, onUpdate, onClose],
  );

  return (
    <Dialog open={open} onOpenChange={(next) => (!next ? onClose() : undefined)}>
      <DialogContent
        closeLabel="Close dialog"
        aria-label={isEdit ? "Edit secret" : "Create secret"}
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
          <DialogTitle>{isEdit ? "Edit Secret" : "Add Secret"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Field label="Name *" htmlFor="secret-name">
            <Input
              id="secret-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., GitHub"
              className="w-full"
            />
          </Field>

          <Field label="Account" htmlFor="secret-account">
            <Input
              id="secret-account"
              type="text"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              placeholder="e.g., user@example.com"
              className="w-full"
            />
          </Field>

          {!isEdit && (
            <Field label="Secret Key *" htmlFor="secret-key">
              <Input
                id="secret-key"
                type="text"
                value={secretValue}
                onChange={(e) => setSecretValue(e.target.value)}
                placeholder="Base32 encoded key"
                className="w-full font-mono"
              />
            </Field>
          )}

          {/* Color picker */}
          <fieldset>
            <legend className="block text-basalt-base font-medium mb-2">Color</legend>
            <RadioGroupPrimitive.Root
              value={color}
              onValueChange={(value) => value && setColor(value)}
              aria-label="Card color"
              className="flex flex-wrap gap-2"
            >
              {CARD_THEMES.map((opt) => (
                <RadioGroupPrimitive.Item
                  key={opt.key}
                  value={opt.key}
                  aria-label={opt.label}
                  className={cn(
                    "basalt-focus h-7 w-7 cursor-pointer rounded-basalt-full border-2 p-0 flex items-center justify-center transition-transform",
                    opt.bg,
                    color === opt.key
                      ? "border-basalt-foreground scale-110"
                      : opt.key === "white"
                        ? "border-basalt-border hover:border-basalt-muted-foreground/50"
                        : "border-transparent hover:border-basalt-muted-foreground/50",
                  )}
                >
                  {color === opt.key && (
                    <Check className={cn("h-3.5 w-3.5 drop-shadow", opt.text)} />
                  )}
                </RadioGroupPrimitive.Item>
              ))}
            </RadioGroupPrimitive.Root>
          </fieldset>

          {formError && (
            <p className="text-sm text-basalt-danger" role="alert">
              {formError}
            </p>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? "Saving..." : isEdit ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
