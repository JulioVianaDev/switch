const BASE_URL = 'http://localhost:5555';

export const API_ROUTES = {
    SAVE_FLUX: `${BASE_URL}/flux/save`,
    GET_FLUX: (fluxId: string) => `${BASE_URL}/flux/${fluxId}`,
    START_FLUX: (fluxId: string) => `${BASE_URL}/flux/${fluxId}/start`,
    NEXT_STEP: (fluxId: string) => `${BASE_URL}/flux/${fluxId}/next`,
};