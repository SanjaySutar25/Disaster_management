import axios from 'axios';

const BASE = '/api';

export const fetchStates      = ()           => axios.get(`${BASE}/states`).then(r => r.data);
export const fetchStateData   = (state)      => axios.get(`${BASE}/state/${encodeURIComponent(state)}`).then(r => r.data);
export const fetchDashboard   = ()           => axios.get(`${BASE}/dashboard`).then(r => r.data);
export const fetchComparison  = (states)     => axios.get(`${BASE}/compare?states=${states.join(',')}`).then(r => r.data);
export const checkHealth      = ()           => axios.get(`${BASE}/health`).then(r => r.data);
