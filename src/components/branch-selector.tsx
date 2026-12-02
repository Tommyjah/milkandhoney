"use client";

import React from "react";
import { BRANCHES } from "@/lib/branches";

interface BranchSelectorProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function BranchSelector({ value, onChange, disabled }: BranchSelectorProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white transition-colors hover:border-amber-200 disabled:opacity-50 disabled:cursor-not-allowed"
      disabled={disabled}
    >
      <option value="" disabled>Select Branch</option>
      {Object.values(BRANCHES).map((branch) => (
        <option key={branch.id} value={branch.id} className="text-gray-700">
          {branch.label}
        </option>
      ))}
    </select>
  );
}