import React, { useEffect, useMemo, useState } from 'react';
import { nextCode, uiApi } from '../apis/uiApi';
import type { SectionConfig, UiRecord } from '../types';
import '../styles/modal.css';

const statusBadgeClass = (status: string) => {
  const value = status.toLowerCase();
  if (value.includes('pending')) return 'badge badge-pending';
  if (value.includes('approved') || value.includes('verified')) return 'badge badge-approved';
  if (value.includes('active') || value.includes('present') || value.includes('transit')) return 'badge badge-active';
  return 'badge badge-fulfilled';
};

const emptyData = (config: SectionConfig): Record<string, unknown> => {
  const result: Record<string, unknown> = {};
  config.fields.forEach((field) => { result[field.key] = ''; });
  return result;
};

export default function DataSection({ config }: { config: SectionConfig }) {
  const [records, setRecords] = useState<UiRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<UiRecord | null>(null);
  const [formData, setFormData] = useState<Record<string, unknown>>(emptyData(config));
  const [status, setStatus] = useState(config.statusOptions?.[0] ?? 'Pending');

  const load = async () => {
    setLoading(true);
    try {
      const data = await uiApi.list(config.moduleName, config.sectionName);
      setRecords(data);
      setError('');
    } catch (e) {
      setError('Failed to load records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(); }, [config.moduleName, config.sectionName]);
  useEffect(() => {
    setFormData(emptyData(config));
    setStatus(config.statusOptions?.[0] ?? 'Pending');
    setEditing(null);
  }, [config]);

  const openCreate = () => {
    setEditing(null);
    setFormData(emptyData(config));
    setStatus(config.statusOptions?.[0] ?? 'Pending');
    setIsOpen(true);
  };

  const openEdit = (record: UiRecord) => {
    setEditing(record);
    setFormData({ ...emptyData(config), ...record.data });
    setStatus(record.status || config.statusOptions?.[0] || 'Pending');
    setIsOpen(true);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const recordCode = editing?.recordCode ?? nextCode(config, records);
    const payload = {
      moduleName: config.moduleName,
      sectionName: config.sectionName,
      recordCode,
      status,
      data: formData,
    };
    if (editing) {
      await uiApi.update(editing.id, payload);
    } else {
      await uiApi.create(payload);
    }
    setIsOpen(false);
    await load();
  };

  const handleAction = async (record: UiRecord, action: string) => {
    if (action === 'edit' || action === 'view') {
      openEdit(record);
      return;
    }
    if (action === 'approve') await uiApi.updateStatus(record.id, 'Approved');
    if (action === 'reject') await uiApi.updateStatus(record.id, 'Rejected');
    await load();
  };

  const visibleColumns = useMemo(() => config.columns, [config]);

  return (
    <div className={`${config.moduleName}-content`}>
      <div className="content-header">
        <h2>{config.title}</h2>
        <button className="btn btn-primary" onClick={openCreate}>{config.buttonLabel}</button>
      </div>
      {error && <div className="error-message" style={{ marginBottom: 12 }}>{error}</div>}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              {visibleColumns.map((column) => <th key={column.key}>{column.label}</th>)}
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={visibleColumns.length + 1}>Loading...</td></tr>
            ) : records.length === 0 ? (
              <tr><td colSpan={visibleColumns.length + 1}>No records found.</td></tr>
            ) : records.map((record) => (
              <tr key={record.id}>
                {visibleColumns.map((column) => {
                  const value = column.key === 'recordCode' ? record.recordCode : column.key === 'status' ? record.status : record.data?.[column.key];
                  return <td key={column.key}>{column.isStatus ? <span className={statusBadgeClass(String(value ?? ''))}>{String(value ?? '')}</span> : String(value ?? '')}</td>;
                })}
                <td>
                  {(config.actions ?? ['edit']).map((action) => (
                    <button key={action} className={`btn-action ${action === 'approve' ? 'btn-approve' : action === 'reject' ? 'btn-reject' : ''}`} onClick={() => void handleAction(record, action)}>
                      {action.charAt(0).toUpperCase() + action.slice(1)}
                    </button>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isOpen && (
        <div className="modal-backdrop" onClick={() => setIsOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editing ? `Edit ${config.title}` : `Create ${config.title}`}</h3>
              <button className="modal-close" onClick={() => setIsOpen(false)}>×</button>
            </div>
            <form className="modal-form" onSubmit={submit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>{config.recordCodeLabel}</label>
                  <input value={editing?.recordCode ?? nextCode(config, records)} disabled />
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    {(config.statusOptions ?? ['Pending']).map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                </div>
                {config.fields.map((field) => (
                  <div className="form-group" key={field.key}>
                    <label>{field.label}</label>
                    {field.type === 'textarea' ? (
                      <textarea value={String(formData[field.key] ?? '')} onChange={(e) => setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))} required={field.required} />
                    ) : field.type === 'select' ? (
                      <select value={String(formData[field.key] ?? '')} onChange={(e) => setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))} required={field.required}>
                        <option value="">Select</option>
                        {field.options?.map((option) => <option key={option} value={option}>{option}</option>)}
                      </select>
                    ) : (
                      <input type={field.type ?? 'text'} value={String(formData[field.key] ?? '')} onChange={(e) => setFormData((prev) => ({ ...prev, [field.key]: field.type === 'number' ? Number(e.target.value) : e.target.value }))} required={field.required} />
                    )}
                  </div>
                ))}
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
