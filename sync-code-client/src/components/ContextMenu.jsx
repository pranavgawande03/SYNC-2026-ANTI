import React from 'react';

export default function ContextMenu({ x, y, options, onClose }) {
  return (
    <div className="explorer-context-backdrop" onClick={onClose} role="presentation">
      <div
        className="explorer-context-menu"
        style={{ left: x, top: y }}
        role="menu"
        onClick={(event) => event.stopPropagation()}
      >
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="explorer-context-item"
            role="menuitem"
            onClick={() => {
              console.log(`[explorer context] ${option.id}`);
              option.onClick();
              onClose();
            }}
            disabled={option.disabled}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
