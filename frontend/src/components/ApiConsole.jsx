import React, { useEffect, useRef } from 'react';

/**
 * ApiConsole component displays the network request and response traffic in real-time.
 * 
 * Props:
 * - logs: array of log objects.
 * - onClear: callback function to reset log array in parent state.
 */
export default function ApiConsole({ logs, onClear }) {
  const consoleEndRef = useRef(null);

  // Auto-scroll to the bottom of the console whenever a new log arrives
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  return (
    <footer className="app-console">
      <div className="console-header">
        <div className="console-title">
          <span className="pulse-icon"></span>
          <h3>API Request & Response Console</h3>
        </div>
        <button className="console-clear-btn" onClick={onClear}>
          Clear Logs
        </button>
      </div>
      <div className="console-body">
        {logs.length === 0 ? (
          <div className="console-placeholder">
            Waiting for API traffic... Click any CRUD action above to view outgoing HTTP request structures and incoming JSON responses in real-time.
          </div>
        ) : (
          logs.map((log) => {
            const isSuccess = log.status >= 200 && log.status < 300;
            const badgeClass = `badge badge-${log.method.toLowerCase()}`;
            const statusClass = isSuccess ? 'status-success' : 'status-error';

            return (
              <div
                key={log.id}
                className="log-item"
                style={{ borderLeftColor: isSuccess ? 'var(--success)' : 'var(--danger)' }}
              >
                <div className="log-meta">
                  <span className="log-timestamp">[{log.timestamp}]</span>
                  <span className={badgeClass}>{log.method}</span>
                  <span className="log-url">{log.endpoint}</span>
                  <span className={`log-status ${statusClass}`}>Status: {log.status}</span>
                </div>
                <div className="log-details">
                  <div className="log-block">
                    <h4>Request Payload</h4>
                    <pre>
                      <code>
                        {log.requestData
                          ? JSON.stringify(log.requestData, null, 2)
                          : 'No payload sent (GET/DELETE)'}
                      </code>
                    </pre>
                  </div>
                  <div className="log-block">
                    <h4>Response Body (JSON)</h4>
                    <pre>
                      <code>{JSON.stringify(log.responseData, null, 2)}</code>
                    </pre>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={consoleEndRef} />
      </div>
    </footer>
  );
}
