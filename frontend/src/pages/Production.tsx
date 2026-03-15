import React, { useEffect, useState } from 'react';
import DataSection from '../components/DataSection';
import { sections } from '../config/sections';
import '../styles/production.css';

interface Props { activeSubSection?: string; }

const Production: React.FC<Props> = ({ activeSubSection: initialSubSection }) => {
  const [activeSubSection, setActiveSubSection] = useState<string>(initialSubSection || 'requisition-slip');

  useEffect(() => {
    if (initialSubSection) setActiveSubSection(initialSubSection);
  }, [initialSubSection]);

  const config = sections['production-' + activeSubSection];
  return <div className="production-container">{config ? <DataSection config={config} /> : <div className="production-content">No screen configured.</div>}</div>;
};

export default Production;
