'use client';

import React, { useState } from 'react';
import { Illustration } from '@/components/illustrations/Illustration';
import { PlusIcon, TrashIcon } from '@/components/illustrations/BrandIcons';
import {
  COMMUNICATION_CATEGORIES,
  COMMUNICATION_SYMBOLS,
} from '@/content/en/communication';
import type { CommunicationCategoryId, CustomCommunicationSymbol } from '@/types';

const CUSTOM_ICON_CHOICES: { key: string; label: string }[] = [
  { key: 'sym-caregiver', label: 'Family / Person' },
  { key: 'sym-friend', label: 'Two People' },
  { key: 'sym-teacher', label: 'Adult / Teacher' },
  { key: 'sym-snack', label: 'Fruit / Snack' },
  { key: 'sym-meal', label: 'Meal / Plate' },
  { key: 'sym-water', label: 'Drink' },
  { key: 'sym-play', label: 'Toy / Play' },
  { key: 'sym-book', label: 'Book' },
  { key: 'sym-music', label: 'Music' },
  { key: 'sym-home', label: 'Home / Place' },
  { key: 'sym-outside', label: 'Outside / Park' },
  { key: 'feel-happy', label: 'Happy / Smile' },
  { key: 'sym-help', label: 'Help' },
  { key: 'cat', label: 'Pet / Cat' },
];

interface CommunicationTilesEditorProps {
  hiddenSymbols: string[];
  labelOverrides: Record<string, string>;
  customSymbols: CustomCommunicationSymbol[];
  onToggleSymbolVisibility: (symbolId: string) => void;
  onRenameSymbol: (symbolId: string, nextLabel: string) => void;
  onAddCustomSymbol: (symbol: CustomCommunicationSymbol) => void;
  onRemoveCustomSymbol: (symbolId: string) => void;
}

export function CommunicationTilesEditor({
  hiddenSymbols,
  labelOverrides,
  customSymbols,
  onToggleSymbolVisibility,
  onRenameSymbol,
  onAddCustomSymbol,
  onRemoveCustomSymbol,
}: CommunicationTilesEditorProps) {
  const [filterCategory, setFilterCategory] = useState<CommunicationCategoryId>('people');
  const [newLabel, setNewLabel] = useState('');
  const [newCategory, setNewCategory] = useState<CommunicationCategoryId>('people');
  const [newIcon, setNewIcon] = useState('sym-caregiver');
  const [addError, setAddError] = useState<string | null>(null);

  const handleAddTile = () => {
    setAddError(null);
    const trimmed = newLabel.trim();
    if (!trimmed) {
      setAddError('Please enter a name for the new tile (for example: Mama, Dada, or Mango).');
      return;
    }
    if (customSymbols.length >= 40) {
      setAddError('You can add up to 40 custom tiles per learner profile.');
      return;
    }

    const id = `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    onAddCustomSymbol({
      id,
      label: trimmed,
      spokenText: trimmed,
      category: newCategory,
      illustration: newIcon,
    });
    setNewLabel('');
    setFilterCategory(newCategory);
  };

  const builtInForCategory = COMMUNICATION_SYMBOLS.filter((s) => s.category === filterCategory);

  return (
    <section aria-labelledby="comm-tiles-heading" className="pipkin-card p-6 space-y-6">
      <div className="space-y-1">
        <h2 id="comm-tiles-heading" className="text-xl font-bold text-[var(--pipkin-ink)]">
          Customize speaking tiles
        </h2>
        <p className="text-sm text-[var(--pipkin-muted-ink)]">
          Add your own tiles (such as Mama, Dada, Nani, a sibling, pet, or favourite food) and
          rename or hide any existing tile. Remember to click Save preferences below when done.
        </p>
      </div>

      {/* Add a Custom Tile */}
      <div className="rounded-[14px] border border-[var(--pipkin-border-strong)] bg-[var(--pipkin-page)] p-4 sm:p-5 space-y-4">
        <h3 className="text-base font-bold text-[var(--pipkin-ink)]">Add a new tile</h3>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="custom-tile-name" className="block text-sm font-bold text-[var(--pipkin-ink)]">
              Tile name (also spoken aloud)
            </label>
            <input
              id="custom-tile-name"
              type="text"
              maxLength={40}
              value={newLabel}
              onChange={(e) => {
                setNewLabel(e.target.value);
                setAddError(null);
              }}
              placeholder="e.g., Mama, Dada, Nani, Mango, Swing"
              className="pipkin-input"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="custom-tile-category" className="block text-sm font-bold text-[var(--pipkin-ink)]">
              Category
            </label>
            <select
              id="custom-tile-category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as CommunicationCategoryId)}
              className="pipkin-input"
            >
              {COMMUNICATION_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <fieldset className="space-y-2">
          <legend className="text-sm font-bold text-[var(--pipkin-ink)]">Choose a picture</legend>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-7">
            {CUSTOM_ICON_CHOICES.map((icon) => {
              const selected = newIcon === icon.key;
              return (
                <button
                  key={icon.key}
                  type="button"
                  onClick={() => setNewIcon(icon.key)}
                  aria-pressed={selected}
                  className={`flex flex-col items-center gap-1 rounded-[10px] border-2 p-2 text-center cursor-pointer ${
                    selected
                      ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-sage)]'
                      : 'border-[var(--pipkin-border)] bg-[var(--pipkin-surface)] hover:border-[var(--pipkin-forest)]'
                  }`}
                >
                  <div className="w-10">
                    <Illustration name={icon.key} alt="" decorative />
                  </div>
                  <span className="text-[11px] font-bold leading-tight text-[var(--pipkin-ink)]">
                    {icon.label}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {addError && (
          <p role="alert" className="text-sm font-bold text-[var(--pipkin-danger)]">
            {addError}
          </p>
        )}

        <div>
          <button
            type="button"
            onClick={handleAddTile}
            className="pipkin-btn pipkin-btn-primary text-sm"
          >
            <PlusIcon size={18} />
            <span>Add tile</span>
          </button>
        </div>
      </div>

      {/* Custom Tiles Already Added */}
      {customSymbols.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-base font-bold text-[var(--pipkin-ink)]">
            Your custom tiles ({customSymbols.length})
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {customSymbols.map((sym) => {
              const cat = COMMUNICATION_CATEGORIES.find((c) => c.id === sym.category);
              return (
                <li
                  key={sym.id}
                  className="flex items-center justify-between gap-3 rounded-[12px] border border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)] p-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-12 shrink-0 rounded-[8px] bg-[var(--pipkin-page)] p-0.5">
                      <Illustration name={sym.illustration} alt="" decorative />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-[var(--pipkin-ink)] truncate">
                        {sym.label}
                      </p>
                      <p className="text-xs text-[var(--pipkin-muted-ink)]">
                        {cat?.label ?? sym.category}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveCustomSymbol(sym.id)}
                    aria-label={`Remove custom tile ${sym.label}`}
                    className="pipkin-btn pipkin-btn-secondary min-h-[40px] px-2.5 py-1 text-xs text-[var(--pipkin-danger)]"
                  >
                    <TrashIcon size={16} />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Rename or Show/Hide Built-in Tiles by Category */}
      <div className="space-y-3 pt-2 border-t border-[var(--pipkin-border)]">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-[var(--pipkin-ink)]">
            Rename or hide built-in tiles
          </h3>
          <p className="text-xs text-[var(--pipkin-muted-ink)]">
            Choose a category below to rename any tile (for example, rename &ldquo;Caregiver /
            Family&rdquo; to &ldquo;Mama&rdquo;) or uncheck tiles you want hidden.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tiles by category">
          {COMMUNICATION_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilterCategory(cat.id)}
              aria-pressed={filterCategory === cat.id}
              className={`pipkin-btn min-h-[40px] px-3 py-1.5 text-xs ${
                filterCategory === cat.id ? 'pipkin-btn-primary' : 'pipkin-btn-secondary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {builtInForCategory.map((sym) => {
            const visible = !hiddenSymbols.includes(sym.id);
            const currentCustomLabel = labelOverrides[sym.id] ?? '';
            return (
              <div
                key={sym.id}
                className={`flex items-center gap-3 rounded-[12px] border p-3 ${
                  visible
                    ? 'border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)]'
                    : 'border-[var(--pipkin-border)] bg-[var(--pipkin-page)] opacity-75'
                }`}
              >
                <input
                  type="checkbox"
                  checked={visible}
                  onChange={() => onToggleSymbolVisibility(sym.id)}
                  aria-label={`Show tile ${sym.label}`}
                  className="h-5 w-5 shrink-0 accent-[var(--pipkin-forest)] cursor-pointer"
                />
                <div className="w-12 shrink-0 rounded-[8px] bg-[var(--pipkin-page)] p-0.5">
                  <Illustration name={sym.illustration} alt="" decorative />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <label
                    htmlFor={`rename-${sym.id}`}
                    className="block text-xs font-bold text-[var(--pipkin-muted-ink)]"
                  >
                    Default: {sym.label}
                  </label>
                  <input
                    id={`rename-${sym.id}`}
                    type="text"
                    maxLength={40}
                    value={currentCustomLabel}
                    onChange={(e) => onRenameSymbol(sym.id, e.target.value)}
                    placeholder={sym.label}
                    className="w-full min-h-[38px] rounded-[8px] border border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)] px-2.5 py-1 text-sm text-[var(--pipkin-ink)]"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
