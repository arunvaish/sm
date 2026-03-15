import React, { useEffect, useState } from 'react';
import DataSection from '../components/DataSection';
import { sections } from '../config/sections';
import '../styles/quality.css';

interface Props { activeSubSection?: string; }

const Quality: React.FC<Props> = ({ activeSubSection: initialSubSection }) => {
  const [activeSubSection, setActiveSubSection] = useState<string>(initialSubSection || 'requisition-slip');

  useEffect(() => {
    if (initialSubSection) setActiveSubSection(initialSubSection);
  }, [initialSubSection]);

  const config = sections['quality-' + activeSubSection];
  return <div className="quality-container">{config ? <DataSection config={config} /> : <div className="quality-content">No screen configured.</div>}</div>;
};

export default Quality;
