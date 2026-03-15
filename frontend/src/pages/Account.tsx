import React, { useEffect, useState } from 'react';
import DataSection from '../components/DataSection';
import { sections } from '../config/sections';
import '../styles/account.css';

interface Props { activeSubSection?: string; }

const Account: React.FC<Props> = ({ activeSubSection: initialSubSection }) => {
  const [activeSubSection, setActiveSubSection] = useState<string>(initialSubSection || 'requisition-slip');

  useEffect(() => {
    if (initialSubSection) setActiveSubSection(initialSubSection);
  }, [initialSubSection]);

  const config = sections['account-' + activeSubSection];
  return <div className="account-container">{config ? <DataSection config={config} /> : <div className="account-content">No screen configured.</div>}</div>;
};

export default Account;
