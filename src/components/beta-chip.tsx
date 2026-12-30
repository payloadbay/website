"use client";

import { Chip } from "@heroui/react";

export function BetaChip() {
  return (
    <Chip size="sm" color="accent" variant="soft">
      <Chip.Label>Beta</Chip.Label>
    </Chip>
  );
}
