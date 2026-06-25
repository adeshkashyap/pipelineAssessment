// BaseNode.js

import React, { Fragment } from 'react';
import { Handle, Position } from 'reactflow';

const styles = {
  wrapper: {
    position: 'relative',
    width: 280,
    minHeight: 130,
    borderRadius: 22,
    padding: 18,
    border: '1px solid rgba(255,255,255,0.12)',
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    color: '#f8fafc',
    boxShadow: '0 28px 60px rgba(0,0,0,0.24)',
    fontSize: 14,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    overflow: 'visible',
  },
};

export const BaseNode = ({ id, title, subtitle, children, handles = [], style = {}, variant = 'default' }) => {
  return (
    <div className={`node-card node-card--${variant}`} style={{ ...styles.wrapper, ...style }}>
      <div className="node-header">
        <div className="node-title">{title}</div>
        {subtitle ? <div className="node-subtitle">{subtitle}</div> : null}
      </div>

      <div className="node-content">{children}</div>

      {handles.map((handle) => (
        <Fragment key={`${id}-${handle.id}`}>
          {handle.label ? (
            <div
              className="node-handle-label"
              style={{
                top: handle.style?.top || '50%',
                ...handle.labelStyle,
              }}
            >
              {handle.label}
            </div>
          ) : null}
          <Handle
            type={handle.type || 'target'}
            position={Position[handle.position] || Position.Left}
            id={`${id}-${handle.id}`}
            style={{
              ...handle.style,
              backgroundColor: handle.color || '#7c3aed',
              border: '1px solid rgba(255,255,255,0.18)',
              width: 14,
              height: 14,
            }}
          />
        </Fragment>
      ))}
    </div>
  );
};
