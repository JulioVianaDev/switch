import { API_ROUTES } from './api-routes';
import type { FluxDefinition, NextStepResult } from '@global-types/src/flux';

export interface SaveFluxResponse {
    fluxId: string;
}

export interface StartSessionResponse {
    sessionId: string;
    currentNodeId: string;
}

/** Save a flux definition (nodes + edges) to the backend. */
export async function saveFlux(
    nodes: FluxDefinition['nodes'],
    edges: FluxDefinition['edges'],
): Promise<SaveFluxResponse> {
    const res = await fetch(API_ROUTES.SAVE_FLUX, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
    });
    if (!res.ok) throw new Error(`saveFlux failed: ${res.status}`);
    return res.json();
}

/** Get a stored flux definition by id. */
export async function getFlux(fluxId: string): Promise<FluxDefinition> {
    const res = await fetch(API_ROUTES.GET_FLUX(fluxId));
    if (!res.ok) throw new Error(`getFlux failed: ${res.status}`);
    return res.json();
}

/** Start a new flux session (returns sessionId + initial currentNodeId). */
export async function startFluxSession(fluxId: string): Promise<StartSessionResponse> {
    const res = await fetch(API_ROUTES.START_FLUX(fluxId), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error(`startFluxSession failed: ${res.status}`);
    return res.json();
}

/** Ask the backend for the next step in the flux. */
export async function nextFluxStep(
    fluxId: string,
    sessionId: string,
    context?: Record<string, unknown>,
): Promise<NextStepResult> {
    const res = await fetch(API_ROUTES.NEXT_STEP(fluxId), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, context }),
    });
    if (!res.ok) throw new Error(`nextFluxStep failed: ${res.status}`);
    return res.json();
}
