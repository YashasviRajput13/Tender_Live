import axios from 'axios';

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim()
  || (import.meta.env.DEV ? 'http://127.0.0.1:8000' : '');

if (!configuredApiUrl) {
  throw new Error('VITE_API_URL must be set for production builds.');
}

export const API_BASE_URL = configuredApiUrl.replace(/\/+$/, '');

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (!axios.isAxiosError(error)) {
    return error instanceof Error ? error.message : fallback;
  }

  const status = error.response?.status;
  const responseData = error.response?.data;
  const detail = responseData && typeof responseData === 'object' && 'detail' in responseData
    ? responseData.detail
    : undefined;

  if (status === 401) {
    return typeof detail === 'string' ? detail : 'Authentication failed. Please sign in again.';
  }

  if (status !== undefined && status >= 500) {
    const message = typeof detail === 'string'
      ? detail
      : typeof responseData === 'string'
        ? responseData
        : error.response?.statusText;
    return message
      ? `Server error (HTTP ${status}): ${message}`
      : `Server error (HTTP ${status}). Check the backend logs.`;
  }

  if (status !== undefined) {
    if (typeof detail === 'string') return detail;
    if (Array.isArray(detail)) {
      return detail
        .map((item) => item && typeof item === 'object' && 'msg' in item ? String(item.msg) : '')
        .filter(Boolean)
        .join('; ') || `Request failed with HTTP ${status}.`;
    }
    return `Request failed with HTTP ${status}.`;
  }

  if (error.request || error.code === 'ERR_NETWORK') {
    return `No response from ${API_BASE_URL}. Check network connectivity, CORS, TLS, and backend availability.`;
  }

  return error.message || fallback;
}

export const DEMO_COMPANY = {
  id: 1,
  user_id: 1,
  name: 'NexaTech Infrasoft Pvt. Ltd.',
  industry: 'IT Infrastructure, Software Development & Cybersecurity',
  turnover: 1250,
  registration_numbers: 'CIN: U72200DL2015PTC287645 | DPIIT Startup India: DIPP123456',
  certifications: 'ISO 9001:2015, ISO 27001:2022, CMMI Level 3, NIC Empanelled Vendor (Category A), STQC Certified, GeM Verified Seller, MeitY Empanelled',
  gst_details: '07AABCN1234D1Z5',
  msme_status: true,
  past_projects: [
    {
      title: 'Integrated E-Governance Platform for Municipal Services',
      client: 'Ministry of Housing & Urban Affairs (MoHUA), Government of India',
      value: 45000000,
      description: 'End-to-end development and deployment of a unified citizen services portal.',
      year: 2024,
    },
    {
      title: 'Secure Data Center Setup & Network Infrastructure Modernisation',
      client: 'National Informatics Centre (NIC), Delhi',
      value: 32000000,
      description: 'Tier-2 equivalent data center with redundant network infrastructure.',
      year: 2024,
    },
  ],
  team_strength: 120,
  geographic_coverage: [
    'New Delhi',
    'Maharashtra',
    'Karnataka',
    'Telangana',
    'Tamil Nadu',
    'Gujarat',
  ],
  required_categories: [
    'IT Infrastructure',
    'Software Development',
    'Cloud Computing & Migration',
    'Cybersecurity & VAPT',
    'Network Setup & Maintenance',
    'Data Center Services',
  ],
  updated_at: '2026-01-01T00:00:00.000Z',
};
