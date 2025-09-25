// Pyodide Web Worker - Compilador Python Real
let pyodide = null;
let isInitialized = false;
let timeoutId = null;

// Load Pyodide
async function loadPyodide() {
  if (isInitialized) return;
  
  try {
    // Import Pyodide
    importScripts('https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js');
    
    // Initialize Pyodide with Python 3.11
    pyodide = await loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/',
      stdout: (text) => {
        self.postMessage({ type: 'output', data: text });
      },
      stderr: (text) => {
        self.postMessage({ type: 'output', data: `Error: ${text}` });
      }
    });
    
    // Install common packages
    await pyodide.loadPackage(['numpy', 'matplotlib']);
    
    // Set up Python environment
    pyodide.runPython(`
import sys
import io
from contextlib import redirect_stdout, redirect_stderr

# Configure Python environment
sys.version_info = (3, 11, 0)
sys.version = "3.11.0 (Pyodide)"

# Set up output capture
class OutputCapture:
    def __init__(self, output_type='stdout'):
        self.output_type = output_type
        self.buffer = io.StringIO()
    
    def write(self, text):
        if text:
            # Send output to main thread
            import js
            js.postMessage({'type': 'output', 'data': text})
    
    def flush(self):
        pass
    
    def __enter__(self):
        return self
    
    def __exit__(self, *args):
        pass

# Replace stdout and stderr
sys.stdout = OutputCapture('stdout')
sys.stderr = OutputCapture('stderr')
`);

    isInitialized = true;
    self.postMessage({ type: 'ready' });
  } catch (error) {
    self.postMessage({ 
      type: 'error', 
      data: `Error cargando compilador Python: ${error.message}` 
    });
  }
}

// Run Python code with timeout and better error handling
async function runPythonCode(code) {
  if (!isInitialized || !pyodide) {
    self.postMessage({ 
      type: 'error', 
      data: 'Compilador Python no está inicializado' 
    });
    return;
  }

  try {
    // Clear any existing timeout
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    // Set timeout for execution
    timeoutId = setTimeout(() => {
      self.postMessage({ 
        type: 'error', 
        data: '⏰ Tiempo de ejecución excedido (4 segundos). Tu código es demasiado lento.' 
      });
      self.postMessage({ type: 'done' });
    }, 4000);

    // Prepare code with error handling
    const wrappedCode = `
try:
    ${code}
except Exception as e:
    print(f"❌ Error: {type(e).__name__}: {e}")
    import traceback
    traceback.print_exc()
`;

    // Execute the code
    pyodide.runPython(wrappedCode);
    
    // Clear timeout if code completed successfully
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    
    self.postMessage({ type: 'done' });
    
  } catch (error) {
    // Clear timeout on error
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    
    self.postMessage({ 
      type: 'error', 
      data: `❌ Error de Python: ${error.message}` 
    });
    self.postMessage({ type: 'done' });
  }
}

// Message handler
self.onmessage = async function(event) {
  const { type, code } = event.data;
  
  if (type === 'init') {
    await loadPyodide();
  } else if (type === 'run') {
    await runPythonCode(code);
  }
};

// Initialize on worker start
loadPyodide();