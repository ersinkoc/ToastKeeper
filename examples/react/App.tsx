import React from 'react'
import { toast, Toaster } from '../../dist/react.js'

export default function App() {
  const handleSuccess = () => {
    toast.success('Operation completed successfully!')
  }

  const handleError = () => {
    toast.error('Something went wrong')
  }

  const handlePromise = () => {
    toast.promise(
      new Promise((resolve) => setTimeout(() => resolve('Done!'), 2000)),
      {
        loading: 'Loading...',
        success: 'Success!',
        error: 'Failed'
      }
    )
  }

  const handleAction = () => {
    toast.success({
      message: 'Email archived',
      action: {
        label: 'Undo',
        onClick: () => {
          console.log('Undo clicked')
        }
      }
    })
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>ToastKeeper - React Example</h1>
      <p>Click the buttons below to see toasts:</p>
      
      <div style={{ marginTop: '1rem' }}>
        <button onClick={handleSuccess} style={buttonStyle}>
          Show Success
        </button>
        <button onClick={handleError} style={{ ...buttonStyle, background: '#ef4444' }}>
          Show Error
        </button>
        <button onClick={handlePromise} style={{ ...buttonStyle, background: '#10b981' }}>
          Show Promise
        </button>
        <button onClick={handleAction} style={{ ...buttonStyle, background: '#f59e0b' }}>
          Show with Action
        </button>
      </div>

      <Toaster position="top-right" richColors />
    </div>
  )
}

const buttonStyle: React.CSSProperties = {
  background: '#3b82f6',
  color: 'white',
  border: 'none',
  padding: '0.75rem 1.5rem',
  margin: '0.5rem',
  borderRadius: '0.5rem',
  cursor: 'pointer',
  fontSize: '1rem'
}
