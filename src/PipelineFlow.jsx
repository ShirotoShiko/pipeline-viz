import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import CustomNode from './components/CustomNode';
import Legend from './components/Legend';
import PlayButton from './components/PlayButton';
import DetailPanel from './components/DetailPanel';
import { NODE_COLORS } from './constants/colors';

const nodeTypes = { custom: CustomNode };

const PLAY_INTERVAL_MS = 1500;

export default function PipelineFlow() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [playSteps, setPlaySteps] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [highlightedNodeId, setHighlightedNodeId] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const timerRef = useRef(null);

  // Fetch pipeline data
  useEffect(() => {
    fetch('/pipeline-data.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const rawNodes = (data.nodes || []).map((n) => ({
          id: String(n.id),
          type: 'custom',
          position: n.position || { x: 0, y: 0 },
          data: {
            label: n.data?.label || n.label || n.id,
            sublabel: n.data?.sublabel || n.sublabel || '',
            nodeType: n.data?.nodeType || n.nodeType || n.type_key || '',
            badges: n.data?.badges || n.badges || [],
            detail: {
              description: n.data?.detail?.description || n.detail?.description || '',
              code: n.data?.detail?.code || n.detail?.code || '',
              fields: n.data?.detail?.fields || n.detail?.fields || [],
            },
            highlighted: false,
          },
        }));

        const rawEdges = (data.edges || []).map((e) => ({
          id: String(e.id || `${e.source}-${e.target}`),
          source: String(e.source),
          target: String(e.target),
          label: e.label || '',
          type: 'default',
          style: { stroke: '#4a5568', strokeWidth: 2 },
          labelStyle: { fill: '#a0aec0', fontSize: 11 },
          labelBgStyle: { fill: '#161b22' },
        }));

        setNodes(rawNodes);
        setEdges(rawEdges);
        setPlaySteps(data.playSteps || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Sync highlighted state into node data
  useEffect(() => {
    setNodes((nds) =>
      nds.map((n) => ({
        ...n,
        data: { ...n.data, highlighted: n.id === highlightedNodeId },
      }))
    );

    // Highlight animated edge
    setEdges((eds) =>
      eds.map((e) => {
        const isActive =
          highlightedNodeId !== null &&
          (e.source === highlightedNodeId || e.target === highlightedNodeId);
        return {
          ...e,
          animated: isActive,
          style: {
            stroke: isActive ? '#f6c90e' : '#4a5568',
            strokeWidth: isActive ? 2.5 : 2,
          },
        };
      })
    );
  }, [highlightedNodeId]);

  // Play logic
  const startPlay = useCallback(() => {
    if (playSteps.length === 0) return;
    setIsPlaying(true);
    setCurrentStep(0);
    setHighlightedNodeId(String(playSteps[0].nodeId));
  }, [playSteps]);

  const stopPlay = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep(-1);
    setHighlightedNodeId(null);
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    if (!isPlaying || currentStep < 0) return;
    if (currentStep >= playSteps.length) {
      stopPlay();
      return;
    }

    timerRef.current = setTimeout(() => {
      const next = currentStep + 1;
      if (next < playSteps.length) {
        setHighlightedNodeId(String(playSteps[next].nodeId));
        setCurrentStep(next);
      } else {
        stopPlay();
      }
    }, PLAY_INTERVAL_MS);

    return () => clearTimeout(timerRef.current);
  }, [isPlaying, currentStep, playSteps, stopPlay]);

  // Node click handler
  const onNodeClick = useCallback((_, node) => {
    setSelectedNode(node);
  }, []);

  // Collect node types actually present for legend
  const visibleTypes = useMemo(() => {
    const types = new Set(nodes.map((n) => n.data?.nodeType).filter(Boolean));
    return Object.keys(NODE_COLORS).filter((t) => types.has(t));
  }, [nodes]);

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', background: '#0d1117', color: '#8b949e', fontSize: '16px' }}>
        パイプラインデータを読み込んでいます...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', background: '#0d1117', color: '#f85149', fontSize: '14px' }}>
        データ読み込みエラー: {error}
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative', background: '#0d1117' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.2}
        maxZoom={3}
        style={{ background: '#0d1117' }}
      >
        <Background color="#21262d" gap={20} size={1} />
        <Controls position="bottom-right" style={{ bottom: '120px' }} />
        <MiniMap
          position="bottom-right"
          style={{ background: '#161b22' }}
          nodeColor={(n) => {
            const colors = NODE_COLORS[n.data?.nodeType];
            return colors ? colors.border : '#4a5568';
          }}
          maskColor="rgba(13,17,23,0.7)"
        />
      </ReactFlow>

      <PlayButton
        isPlaying={isPlaying}
        onPlay={startPlay}
        onStop={stopPlay}
        disabled={playSteps.length === 0}
      />

      <Legend visibleTypes={visibleTypes} />

      <DetailPanel
        node={selectedNode}
        onClose={() => setSelectedNode(null)}
      />

      {isPlaying && currentStep >= 0 && currentStep < playSteps.length && (
        <div style={{
          position: 'absolute',
          top: '72px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(22,27,34,0.92)',
          border: '1px solid #f6c90e',
          borderRadius: '6px',
          padding: '6px 14px',
          fontSize: '12px',
          color: '#f6c90e',
          zIndex: 10,
          backdropFilter: 'blur(4px)',
        }}>
          Step {currentStep + 1} / {playSteps.length}
          {playSteps[currentStep]?.label && (
            <span style={{ marginLeft: '8px', color: '#e6edf3' }}>
              {playSteps[currentStep].label}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
