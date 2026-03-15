import React, { useEffect, useState } from 'react';
import DataSection from '../components/DataSection';
import { sections } from '../config/sections';
import '../styles/hr.css';

interface Props { activeSubSection?: string; }

const HR: React.FC<Props> = ({ activeSubSection: initialSubSection }) => {
  const [activeSubSection, setActiveSubSection] = useState<string>(initialSubSection || 'department-master');

  useEffect(() => {
    if (initialSubSection) setActiveSubSection(initialSubSection);
  }, [initialSubSection]);

  const config = sections['hr-' + activeSubSection];
  return <div className="hr-container">{config ? <DataSection config={config} /> : <div className="hr-content">No screen configured.</div>}</div>;
};

export default HR;
