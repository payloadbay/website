"use client";

import { Chip } from "@heroui/react";

export function AlphaChip() {
  return (
    <Chip size="sm" color="accent" variant="soft">
      <Chip.Label>Alpha</Chip.Label>
    </Chip>
  );
}
