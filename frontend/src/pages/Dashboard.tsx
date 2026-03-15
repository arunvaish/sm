
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Store from './Store';
import Purchase from './Purchase';
import Production from './Production';
import Quality from './Quality';
import HR from './HR';
import Account from './Account';
import Dispatch from './Dispatch';
import '../styles/dashboard.css';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const roleRaw = user?.role ?? 'STAFF';
  const role = roleRaw.toLowerCase();
  const roleClass = roleRaw.replace(/\s+/g, '-').replace('/', '-').toLowerCase();
  const [activeSection, setActiveSection] = useState<string>('dashboard');
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({ store:false, purchase:false, production:false, quality:false, dispatch:false, account:false, hr:false });

  const stats = { totalProducts: 150, lowStockItems: 12, totalValue: 45230.5, lastUpdate: new Date().toLocaleDateString() };
  const handleLogout = () => { logout(); navigate('/login'); };

  const departmentMenuWithSubItems = [
    { id:'dashboard', label:'Dashboard', icon:'📊', isModule:false },
    { id:'store', label:'Store', icon:'🏪', isModule:true, subItems:[
      { id:'store-request-slip', label:'Request Slip' },{ id:'store-request-approval', label:'Request Approval' },{ id:'store-material-issued', label:'Material Issued' },{ id:'store-material-received', label:'Material Received' },{ id:'store-material-gate-pass', label:'Material Gate Pass' },] },
    { id:'purchase', label:'Purchase', icon:'🛒', isModule:true, subItems:[
      { id:'purchase-unit-master', label:'Unit Master' },{ id:'purchase-item-master', label:'Item Master' },{ id:'purchase-purchase-order', label:'Purchase Order' },{ id:'purchase-approve-po', label:'Approve PO' },{ id:'purchase-vendor-master', label:'Vendor Master' },] },
    { id:'production', label:'Production', icon:'🏭', isModule:true, subItems:[
      { id:'production-requisition-slip', label:'Requisition Slip' },{ id:'production-request-approval', label:'Request Approval' },{ id:'production-material-request', label:'Production Material Request' },{ id:'production-material-approval', label:'Material Approval' },{ id:'production-send-quality', label:'Send to Quality' },] },
    { id:'quality', label:'Quality', icon:'✓', isModule:true, subItems:[
      { id:'quality-requisition-slip', label:'Requisition Slip' },{ id:'quality-requisition-approval', label:'Requisition Approval' },{ id:'quality-material-received', label:'Material Received' },{ id:'quality-send-dispatch', label:'Send to Dispatch' },] },
    { id:'dispatch', label:'Dispatch', icon:'🚚', isModule:true, subItems:[
      { id:'dispatch-requisition-slip', label:'Requisition Slip' },{ id:'dispatch-requisition-approval', label:'Requisition Approval' },{ id:'dispatch-quality-material-received', label:'Quality Material Received' },{ id:'dispatch-dispatch-note', label:'Dispatch Note' },{ id:'dispatch-dispatch-approval', label:'Dispatch Approval' },] },
    { id:'account', label:'Account', icon:'💰', isModule:true, subItems:[
      { id:'account-requisition-slip', label:'Requisition Slip' },{ id:'account-requisition-approval', label:'Requisition Approval' },{ id:'account-bill-entry', label:'Bill Entry' },{ id:'account-payment-entry', label:'Payment Entry' },] },
    { id:'hr', label:'HR', icon:'👥', isModule:true, subItems:[
      { id:'hr-department-master', label:'Department Master' },{ id:'hr-employee-master', label:'Employee Master' },{ id:'hr-designation-master', label:'Designation Master' },{ id:'hr-salary-grade', label:'Salary Grade Wise' },{ id:'hr-attendance-check', label:'Attendance Check' },{ id:'hr-requisition-slip', label:'Requisition Slip' },{ id:'hr-requisition-approval', label:'Requisition Approval' },] },
  ];

  const toggleMenu = (menuId: string) => { setExpandedMenus((prev) => { if (prev[menuId]) return { ...prev, [menuId]: false }; const next: Record<string, boolean> = {}; Object.keys(prev).forEach((key) => next[key] = key === menuId); return next; }); };
  const getParentDepartment = (sectionId: string) => sectionId.includes('-') ? sectionId.split('-')[0] : null;
  const isMenuItemActive = (menuId: string) => activeSection === menuId || getParentDepartment(activeSection) === menuId;
  const shouldMenuBeExpanded = (menuId: string) => expandedMenus[menuId] || isMenuItemActive(menuId);

  const renderModuleContent = () => {
    if (activeSection.startsWith('store-')) return <Store activeSubSection={activeSection.replace('store-', '')} />;
    if (activeSection.startsWith('purchase-')) return <Purchase activeSubSection={activeSection.replace('purchase-', '')} />;
    if (activeSection.startsWith('production-')) return <Production activeSubSection={activeSection.replace('production-', '')} />;
    if (activeSection.startsWith('quality-')) return <Quality activeSubSection={activeSection.replace('quality-', '')} />;
    if (activeSection.startsWith('account-')) return <Account activeSubSection={activeSection.replace('account-', '')} />;
    if (activeSection.startsWith('hr-')) return <HR activeSubSection={activeSection.replace('hr-', '')} />;
    if (activeSection.startsWith('dispatch-')) return <Dispatch activeSubSection={activeSection.replace('dispatch-', '')} />;
    if (activeSection === 'store') return <Store />;
    if (activeSection === 'purchase') return <Purchase />;
    if (activeSection === 'production') return <Production />;
    if (activeSection === 'quality') return <Quality />;
    if (activeSection === 'hr') return <HR />;
    if (activeSection === 'account') return <Account />;
    if (activeSection === 'dispatch') return <Dispatch />;
    return null;
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-left"><h1 className="navbar-title">📦 Stock Management</h1></div>
        <div className="navbar-right">
          <span className="user-info">{user?.username} <span className={`role-badge role-${roleClass}`}>{roleRaw.toUpperCase()}</span></span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </nav>
      <div className="dashboard-body">
        <aside className="sidebar">
          <div className="sidebar-menu">
            {departmentMenuWithSubItems.map((item) => (
              <div key={item.id} className="menu-item-container">
                <button className={`menu-item ${isMenuItemActive(item.id) ? 'active' : ''}`} onClick={() => { if (item.isModule) toggleMenu(item.id); else setActiveSection(item.id); }}>
                  <span className="menu-icon">{item.icon}</span>
                  <span>{item.label}</span>
                  {item.isModule && <span className={`menu-arrow ${shouldMenuBeExpanded(item.id) ? 'expanded' : ''}`}>▼</span>}
                </button>
                {item.isModule && shouldMenuBeExpanded(item.id) && item.subItems && (
                  <div className="sub-menu">
                    {item.subItems.map((sub) => (
                      <button key={sub.id} className={`sub-menu-item ${activeSection === sub.id ? 'active' : ''}`} onClick={() => setActiveSection(sub.id)}>{sub.label}</button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </aside>
        <main className="main-content">
          {activeSection === 'dashboard' ? (
            <>
              <div className="dashboard-header">
                <h2>{role === 'admin' ? 'Admin' : role === 'manager' ? 'Manager' : 'Staff'} Dashboard</h2>
                <p>Complete module overview matching your shared UI.</p>
              </div>
              <div className="stats-grid">
                <div className={`stat-card ${roleClass}-stat`}><h3>Total Records</h3><p className="stat-value">{stats.totalProducts}</p><span className="stat-label">Across all modules</span></div>
                <div className={`stat-card ${roleClass}-stat`}><h3>Low Stock</h3><p className="stat-value">{stats.lowStockItems}</p><span className="stat-label">Needs attention</span></div>
                <div className={`stat-card ${roleClass}-stat`}><h3>Inventory Value</h3><p className="stat-value">${stats.totalValue.toFixed(2)}</p><span className="stat-label">Estimated value</span></div>
                <div className={`stat-card ${roleClass}-stat`}><h3>Last Update</h3><p className="stat-value">{stats.lastUpdate}</p><span className="stat-label">Today</span></div>
              </div>
            </>
          ) : renderModuleContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
