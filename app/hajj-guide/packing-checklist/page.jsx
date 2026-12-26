'use client';

import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Circle, Plus, RotateCcw, Trash2 } from 'lucide-react';
import GuidePageShell from '../../components/GuidePageShell';
import { defaultPackingItems, packingCategories } from '../../data/hajjGuideData';

const CHECKED_KEY = 'albait-packing-checked-v1';
const CUSTOM_KEY = 'albait-packing-custom-v1';

export default function PackingChecklistPage() {
  const [category, setCategory] = useState('all');
  const [checked, setChecked] = useState({});
  const [customItems, setCustomItems] = useState([]);
  const [newItem, setNewItem] = useState('');

  useEffect(() => {
    try {
      const savedChecked = localStorage.getItem(CHECKED_KEY);
      const savedCustom = localStorage.getItem(CUSTOM_KEY);
      if (savedChecked) setChecked(JSON.parse(savedChecked));
      if (savedCustom) setCustomItems(JSON.parse(savedCustom));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const allItems = useMemo(
    () => [...defaultPackingItems, ...customItems],
    [customItems]
  );

  const visibleItems = useMemo(() => {
    if (category === 'all') return allItems;
    return allItems.filter((i) => i.category === category);
  }, [allItems, category]);

  const packedCount = useMemo(
    () => allItems.filter((i) => checked[i.id]).length,
    [allItems, checked]
  );

  const toggleItem = (id) => {
    const next = { ...checked, [id]: !checked[id] };
    setChecked(next);
    try {
      localStorage.setItem(CHECKED_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const addCustomItem = (e) => {
    e.preventDefault();
    const label = newItem.trim();
    if (!label) return;
    const item = {
      id: `custom-${Date.now()}`,
      category: category === 'all' ? 'docs' : category,
      label,
      custom: true,
    };
    const next = [...customItems, item];
    setCustomItems(next);
    setNewItem('');
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const removeCustom = (id) => {
    const next = customItems.filter((i) => i.id !== id);
    setCustomItems(next);
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const resetAll = () => {
    setChecked({});
    try {
      localStorage.removeItem(CHECKED_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <GuidePageShell
      eyebrow="Pre-Departure Preparation"
      title="Smart Hajj Packing Checklist"
      subtitle="Tick off essentials for Ihram, women’s attire, Nusuk documents, heat care, and electronics. Your progress stays saved on this device."
      activeHref="/hajj-guide/packing-checklist"
    >
      <div className="guide-progress-bar-card">
        <div>
          <strong>
            {packedCount} of {allItems.length} Items Packed
          </strong>
          <small>Progress saved automatically in your browser</small>
        </div>
        <div className="guide-meter-actions">
          <div className="guide-meter">
            <div
              className="guide-meter-fill"
              style={{
                width: `${allItems.length ? Math.round((packedCount / allItems.length) * 100) : 0}%`,
              }}
            />
          </div>
          <button type="button" className="map-back-btn" onClick={resetAll}>
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="packing-filter-row" role="tablist" aria-label="Packing categories">
        {packingCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={category === cat.id}
            className={`map-chip ${category === cat.id ? 'active' : ''}`}
            onClick={() => setCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="guide-panel">
        <form className="packing-add-form" onSubmit={addCustomItem}>
          <input
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            placeholder="Add your own item (e.g., Extra prescription glasses)…"
            aria-label="Add custom packing item"
          />
          <button type="submit" className="btn btn-purple">
            <Plus size={16} aria-hidden="true" />
            <span>Add Item</span>
          </button>
        </form>

        <div className="packing-list">
          {visibleItems.map((item) => {
            const isDone = Boolean(checked[item.id]);
            return (
              <div key={item.id} className={`packing-row ${isDone ? 'is-done' : ''}`}>
                <button
                  type="button"
                  className="packing-toggle"
                  onClick={() => toggleItem(item.id)}
                >
                  {isDone ? (
                    <CheckCircle2 size={19} aria-hidden="true" />
                  ) : (
                    <Circle size={19} aria-hidden="true" />
                  )}
                  <span>{item.label}</span>
                </button>
                {item.custom && (
                  <button
                    type="button"
                    className="packing-del"
                    onClick={() => removeCustom(item.id)}
                    aria-label={`Remove ${item.label}`}
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </GuidePageShell>
  );
}
