import React, { useEffect, useState } from 'react';
import DataSection from '../components/DataSection';
import { sections } from '../config/sections';
import '../styles/store.css';

interface Props { activeSubSection?: string; }

const Store: React.FC<Props> = ({ activeSubSection: initialSubSection }) => {
  const [activeSubSection, setActiveSubSection] = useState<string>(initialSubSection || 'request-slip');

  useEffect(() => {
    if (initialSubSection) setActiveSubSection(initialSubSection);
  }, [initialSubSection]);

  const config = sections['store-' + activeSubSection];
  return <div className="store-container">{config ? <DataSection config={config} /> : <div className="store-content">No screen configured.</div>}</div>;
};

export default Store;
