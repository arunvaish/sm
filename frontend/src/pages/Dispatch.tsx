import React, { useEffect, useState } from 'react';
import DataSection from '../components/DataSection';
import { sections } from '../config/sections';
import '../styles/dispatch.css';

interface Props { activeSubSection?: string; }

const Dispatch: React.FC<Props> = ({ activeSubSection: initialSubSection }) => {
  const [activeSubSection, setActiveSubSection] = useState<string>(initialSubSection || 'requisition-slip');

  useEffect(() => {
    if (initialSubSection) setActiveSubSection(initialSubSection);
  }, [initialSubSection]);

  const config = sections['dispatch-' + activeSubSection];
  return <div className="dispatch-container">{config ? <DataSection config={config} /> : <div className="dispatch-content">No screen configured.</div>}</div>;
};

export default Dispatch;
