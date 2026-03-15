import { axiosInstance } from './authApi';
import type { ApiEnvelope, SectionConfig, UiRecord } from '../types';

export interface UiRecordPayload {
  moduleName: string;
  sectionName: string;
  recordCode: string;
  status: string;
  data: Record<string, unknown>;
}

export const uiApi = {
  async list(moduleName: string, sectionName: string) {
    const response = await axiosInstance.get<ApiEnvelope<UiRecord[]>>('/ui-records', { params: { moduleName, sectionName } });
    return response.data.data;
  },
  async create(payload: UiRecordPayload) {
    const response = await axiosInstance.post<ApiEnvelope<UiRecord>>('/ui-records', payload);
    return response.data.data;
  },
  async update(id: number, payload: UiRecordPayload) {
    const response = await axiosInstance.put<ApiEnvelope<UiRecord>>(`/ui-records/${id}`, payload);
    return response.data.data;
  },
  async updateStatus(id: number, status: string) {
    const response = await axiosInstance.patch<ApiEnvelope<UiRecord>>(`/ui-records/${id}/status`, { status });
    return response.data.data;
  },
};

export const nextCode = (config: SectionConfig, records: UiRecord[]) => {
  const maxNum = records.reduce((max, item) => {
    const match = item.recordCode.match(/(\d+)(?!.*\d)/);
    const num = match ? Number(match[1]) : 0;
    return Math.max(max, num);
  }, 0);
  return `${config.recordCodePrefix}${String(maxNum + 1).padStart(3, '0')}`;
};
