/*
 * ---------------------------------------------------------------------------
 * Copyright © 2026 71 Degrees. All rights reserved.
 * ---------------------------------------------------------------------------
 */

/** Blazor's script API (blazor.web.js), for the type check only (`quality scripts`); nothing here ships. The reconnect box (ReconnectModal.razor.js) uses it. */
declare const Blazor: {
    reconnect(): Promise<boolean>;
    resumeCircuit(): Promise<boolean>;
};
