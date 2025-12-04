import axios from 'axios';
import type {
  Profile,
  Site,
  SiteVisit,
  ActionItem,
  DataVerification,
  Query,
  Alert,
  Document,
  ProtocolDeviation,
  Communication,
  DashboardStats,
} from '@/types/types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
});

export const profilesApi = {
  async getAll() {
    const { data } = await api.get<Profile[]>('/profiles');
    return data;
  },

  async getById(id: string) {
    const { data } = await api.get<Profile>(`/profiles/${id}`);
    return data;
  },

  async update(id: string, updates: Partial<Profile>) {
    const { data } = await api.put<Profile>(`/profiles/${id}`, updates);
    return data;
  },
};

export const sitesApi = {
  async getAll() {
    const { data } = await api.get<Site[]>('/sites');
    return data;
  },

  async getById(id: string) {
    const { data } = await api.get<Site>(`/sites/${id}`);
    return data;
  },

  async create(site: Omit<Site, 'id' | 'created_at' | 'updated_at'>) {
    const { data } = await api.post<Site>('/sites', site);
    return data;
  },

  async update(id: string, updates: Partial<Site>) {
    const { data } = await api.put<Site>(`/sites/${id}`, updates);
    return data;
  },

  async delete(id: string) {
    await api.delete(`/sites/${id}`);
  },
};

export const siteVisitsApi = {
  async getAll() {
    const { data } = await api.get<SiteVisit[]>('/site-visits');
    return data;
  },

  async getBySite(siteId: string) {
    const { data } = await api.get<SiteVisit[]>('/site-visits', { params: { site_id: siteId } });
    return data;
  },

  async create(visit: Omit<SiteVisit, 'id' | 'created_at' | 'updated_at'>) {
    const { data } = await api.post<SiteVisit>('/site-visits', visit);
    return data;
  },

  async update(id: string, updates: Partial<SiteVisit>) {
    const { data } = await api.put<SiteVisit>(`/site-visits/${id}`, updates);
    return data;
  },

  async delete(id: string) {
    await api.delete(`/site-visits/${id}`);
  },
};

export const actionItemsApi = {
  async getAll() {
    const { data } = await api.get<ActionItem[]>('/action-items');
    return data;
  },

  async getBySite(siteId: string) {
    const { data } = await api.get<ActionItem[]>('/action-items', { params: { site_id: siteId } });
    return data;
  },

  async create(item: Omit<ActionItem, 'id' | 'created_at' | 'updated_at'>) {
    const { data } = await api.post<ActionItem>('/action-items', item);
    return data;
  },

  async update(id: string, updates: Partial<ActionItem>) {
    const { data } = await api.put<ActionItem>(`/action-items/${id}`, updates);
    return data;
  },

  async delete(id: string) {
    await api.delete(`/action-items/${id}`);
  },
};

export const dataVerificationsApi = {
  async getAll() {
    const { data } = await api.get<DataVerification[]>('/data-verifications');
    return data;
  },

  async getBySite(siteId: string) {
    const { data } = await api.get<DataVerification[]>('/data-verifications', { params: { site_id: siteId } });
    return data;
  },

  async create(verification: Omit<DataVerification, 'id' | 'created_at' | 'updated_at'>) {
    const { data } = await api.post<DataVerification>('/data-verifications', verification);
    return data;
  },

  async update(id: string, updates: Partial<DataVerification>) {
    const { data } = await api.put<DataVerification>(`/data-verifications/${id}`, updates);
    return data;
  },

  async delete(id: string) {
    await api.delete(`/data-verifications/${id}`);
  },
};

export const queriesApi = {
  async getAll() {
    const { data } = await api.get<Query[]>('/queries');
    return data;
  },

  async getBySite(siteId: string) {
    const { data } = await api.get<Query[]>('/queries', { params: { site_id: siteId } });
    return data;
  },

  async create(query: Omit<Query, 'id' | 'created_at' | 'updated_at'>) {
    const { data } = await api.post<Query>('/queries', query);
    return data;
  },

  async update(id: string, updates: Partial<Query>) {
    const { data } = await api.put<Query>(`/queries/${id}`, updates);
    return data;
  },

  async delete(id: string) {
    await api.delete(`/queries/${id}`);
  },
};

export const alertsApi = {
  async getAll() {
    const { data } = await api.get<Alert[]>('/alerts');
    return data;
  },

  async getActive() {
    const { data } = await api.get<Alert[]>('/alerts', { params: { active_only: true } });
    return data;
  },

  async create(alert: Omit<Alert, 'id' | 'created_at' | 'updated_at'>) {
    const { data } = await api.post<Alert>('/alerts', alert);
    return data;
  },

  async update(id: string, updates: Partial<Alert>) {
    const { data } = await api.put<Alert>(`/alerts/${id}`, updates);
    return data;
  },

  async acknowledge(id: string, userId: string) {
    // Update status to acknowledged
    return await this.update(id, { status: 'acknowledged' } as Partial<Alert>);
  },
};

export const documentsApi = {
  async getAll() {
    const { data } = await api.get<Document[]>('/documents');
    return data;
  },

  async getBySite(siteId: string) {
    const { data } = await api.get<Document[]>('/documents', { params: { site_id: siteId } });
    return data;
  },

  async create(document: Omit<Document, 'id' | 'created_at' | 'updated_at'>) {
    const { data } = await api.post<Document>('/documents', document);
    return data;
  },

  async update(id: string, updates: Partial<Document>) {
    const { data } = await api.put<Document>(`/documents/${id}`, updates);
    return data;
  },

  async delete(id: string) {
    await api.delete(`/documents/${id}`);
  },

  async uploadFile(file: File, siteId: string) {
    const formData = new FormData();
    formData.append('file', file);
    if (siteId) {
      formData.append('site_id', siteId);
    }

    const { data } = await api.post<{ path: string; url: string }>('/documents/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },
};

export const protocolDeviationsApi = {
  async getAll() {
    const { data } = await api.get<ProtocolDeviation[]>('/protocol-deviations');
    return data;
  },

  async getBySite(siteId: string) {
    const { data } = await api.get<ProtocolDeviation[]>('/protocol-deviations', { params: { site_id: siteId } });
    return data;
  },

  async create(deviation: Omit<ProtocolDeviation, 'id' | 'created_at' | 'updated_at'>) {
    const { data } = await api.post<ProtocolDeviation>('/protocol-deviations', deviation);
    return data;
  },

  async update(id: string, updates: Partial<ProtocolDeviation>) {
    const { data } = await api.put<ProtocolDeviation>(`/protocol-deviations/${id}`, updates);
    return data;
  },

  async delete(id: string) {
    await api.delete(`/protocol-deviations/${id}`);
  },
};

export const communicationsApi = {
  async getAll() {
    const { data } = await api.get<Communication[]>('/communications');
    return data;
  },

  async getForUser(userId: string) {
    const { data } = await api.get<Communication[]>('/communications', { params: { user_id: userId } });
    return data;
  },

  async create(communication: Omit<Communication, 'id' | 'created_at'>) {
    const { data } = await api.post<Communication>('/communications', communication);
    return data;
  },

  async markAsRead(id: string) {
    // Update read status
    return await this.update(id, { read: true } as Partial<Communication>);
  },

  async update(id: string, updates: Partial<Communication>) {
    const { data } = await api.put<Communication>(`/communications/${id}`, updates);
    return data;
  },

  async delete(id: string) {
    await api.delete(`/communications/${id}`);
  },
};

export const dashboardApi = {
  async getStats(): Promise<DashboardStats> {
    const { data } = await api.get<DashboardStats>('/dashboard/stats');
    return data;
  },
};
