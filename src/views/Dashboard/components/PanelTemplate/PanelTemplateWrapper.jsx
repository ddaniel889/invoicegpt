import React, { memo, useMemo } from 'react';
import PanelTemplate from './PanelTemplate';
import { useSelector } from 'react-redux';

const PanelTemplateWrapper = (({ children, ...props }) => {
  return (
      <PanelTemplate {...props}>
        {children}
      </PanelTemplate>
  );
});


export default PanelTemplateWrapper; 