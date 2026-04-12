import React from 'react';

export default function TerminalHeader({
  cwd,
  onNewTerminal,
  onClearTerminal,
  onSplitTerminal,
}) {
  return (
    <header className="terminal-header">
      <div className="terminal-header__path" title={`${cwd || 'workspace/project'} >`}>
        {`${cwd || 'workspace/project'} >`}
      </div>
      <div className="terminal-header__actions" aria-label="Terminal controls">
        <button type="button" className="terminal-header__btn" onClick={onNewTerminal} title="New terminal" aria-label="New terminal">+</button>
        <button type="button" className="terminal-header__btn" onClick={onClearTerminal} title="Clear terminal" aria-label="Clear terminal">Clear</button>
        <button type="button" className="terminal-header__btn" onClick={onSplitTerminal} title="Split terminal" aria-label="Split terminal">Split</button>
      </div>
    </header>
  );
}
