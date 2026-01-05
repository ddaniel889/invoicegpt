  
export const getOptimizedReactFlowConfig = () => ({
  nodesDraggable: true,
  nodesConnectable: true,
  elementsSelectable: true,
  
  zoomOnScroll: true,
  panOnScroll: false,
  minZoom: 0.1,
  maxZoom: 1.5,
  fitView: false, 
  
  connectionMode: "loose",
  snapToGrid: false,
  selectNodesOnDrag: false,
  
  onlyRenderVisibleElements: false,
  preventScrolling: false,
  zoomOnDoubleClick: false,
  panOnDrag: true,
  
  proOptions: { hideAttribution: true },
  
  defaultViewport: { x: 0, y: 0, zoom: 1 },
  
  onError: (error) => {
    if (error.message && error.message.includes('ResizeObserver')) {
      return; 
    }
    console.error('ReactFlow error:', error);
  },
  
  nodeOrigin: [0.5, 0.5],
  connectionRadius: 20,
  deleteKeyCode: 'Delete',
  multiSelectionKeyCode: 'Shift',
  selectionKeyCode: 'Shift',
  panActivationKeyCode: 'Space',
  zoomActivationKeyCode: 'Meta',
  
  autoConnect: false,
  autoConnectRadius: 10,
  autoConnectOnConnect: false,
  autoConnectOnConnectStart: false,
  autoConnectOnConnectEnd: false,
  
  defaultEdgeOptions: {
    type: 'default',
    animated: false,
    style: { stroke: '#b1b1b7' }
  }
}); 