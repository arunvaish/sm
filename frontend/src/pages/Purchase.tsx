import React, { useEffect, useState } from 'react';
import DataSection from '../components/DataSection';
import { sections } from '../config/sections';
import '../styles/purchase.css';

interface Props { activeSubSection?: string; }

const Purchase: React.FC<Props> = ({ activeSubSection: initialSubSection }) => {
  const [activeSubSection, setActiveSubSection] = useState<string>(initialSubSection || 'unit-master');

  useEffect(() => {
    if (initialSubSection) setActiveSubSection(initialSubSection);
  }, [initialSubSection]);

  const config = sections['purchase-' + activeSubSection];
  return <div className="purchase-container">{config ? <DataSection config={config} /> : <div className="purchase-content">No screen configured.</div>}</div>;
};

export default Purchase;
