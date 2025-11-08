import config from './config';

const disableDevTools = () => {
    const { env, isProduction, enableDevTools } = config;

    if (!isProduction || enableDevTools) {
        console.log(`DevTools Protection: Disabled (${env} Environment)`);
        return;
    }

    console.log('DevTools Protection: Enabled - Maximum Security Mode');

    // ==================== ENVIRONMENT CHECKS ====================
    
    const isInIframe = () => {
        try {
            return window.self !== window.top;
        } catch (e) {
            return true;
        }
    };

    const isMobileOrTablet = () => {
        const userAgent = navigator.userAgent || navigator.vendor || window.opera;
        const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile|tablet/i;
        const isMobileUA = mobileRegex.test(userAgent.toLowerCase());
        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        const isSmallScreen = window.innerWidth <= 1024;
        
        return isMobileUA || (isTouchDevice && isSmallScreen);
    };

    const shouldSkipDetection = () => {
        return isInIframe() || isMobileOrTablet();
    };

    if (shouldSkipDetection()) {
        console.log('DevTools Protection: Skipped (Mobile/Iframe)');
        return;
    }

    // ==================== INSTANT BLOCKING ====================
    
    let isDevToolsOpen = false;
    let blockingActive = false;

    // Create blocking overlay that covers entire page
    const createBlockOverlay = () => {
        if (blockingActive) return;
        
        blockingActive = true;
        
        // Remove any existing overlay
        const existingOverlay = document.getElementById('devtools-block-overlay');
        if (existingOverlay) {
            existingOverlay.remove();
        }

        const overlay = document.createElement('div');
        overlay.id = 'devtools-block-overlay';
        overlay.style.cssText = `
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            background: #000 !important;
            z-index: 2147483647 !important;
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif !important;
            pointer-events: all !important;
        `;
        
        overlay.innerHTML = `
            <div style="text-align: center; padding: 50px 40px; background: #1a1a1a; border-radius: 16px; box-shadow: 0 8px 32px rgba(0,0,0,0.8); max-width: 500px; margin: 20px; border: 2px solid #d32f2f;">
                <div style="font-size: 64px; margin-bottom: 20px; animation: pulse 2s infinite;">⚠️</div>
                <h1 style="color: #ff5252; margin-bottom: 24px; font-size: 32px; font-weight: 700; letter-spacing: -0.5px;">Access Denied</h1>
                <p style="color: #e0e0e0; font-size: 18px; margin-bottom: 16px; line-height: 1.6;">
                    Developer Tools Detected
                </p>
                <p style="color: #b0b0b0; font-size: 14px; margin-bottom: 32px; line-height: 1.6;">
                    This application has disabled developer tools for security reasons.<br>
                    Please close DevTools to continue.
                </p>
                <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                    <button id="close-devtools-btn" style="background: #d32f2f; color: white; border: none; padding: 16px 32px; border-radius: 8px; font-size: 16px; cursor: pointer; font-weight: 600; transition: all 0.3s; box-shadow: 0 4px 12px rgba(211, 47, 47, 0.4);">
                        I Closed DevTools
                    </button>
                    <button id="reload-page-btn" style="background: #424242; color: white; border: none; padding: 16px 32px; border-radius: 8px; font-size: 16px; cursor: pointer; font-weight: 600; transition: all 0.3s;">
                        Reload Page
                    </button>
                </div>
                <p style="color: #757575; font-size: 12px; margin-top: 24px; line-height: 1.4;">
                    If you continue to see this message, please:<br>
                    1. Close all browser developer tools<br>
                    2. Close this tab<br>
                    3. Open the website in a new tab
                </p>
            </div>
            <style>
                @keyframes pulse {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.7; transform: scale(1.05); }
                }
                #devtools-block-overlay button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 20px rgba(255, 255, 255, 0.2) !important;
                }
                #devtools-block-overlay button:active {
                    transform: translateY(0);
                }
            </style>
        `;
        
        document.body.appendChild(overlay);
        
        // Prevent any interaction with page behind overlay
        overlay.addEventListener('click', (e) => e.stopPropagation(), true);
        overlay.addEventListener('mousedown', (e) => e.stopPropagation(), true);
        overlay.addEventListener('keydown', (e) => e.stopPropagation(), true);
        
        // Button handlers
        const closeBtn = document.getElementById('close-devtools-btn');
        const reloadBtn = document.getElementById('reload-page-btn');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                // Check if DevTools is actually closed
                setTimeout(() => {
                    if (!checkDevToolsOpen()) {
                        removeBlockOverlay();
                    } else {
                        alert('Please close Developer Tools completely before continuing.');
                    }
                }, 100);
            });
        }
        
        if (reloadBtn) {
            reloadBtn.addEventListener('click', () => {
                sessionStorage.setItem('devtools_check', 'reload');
                window.location.reload();
            });
        }

        // Make body unclickable
        document.body.style.pointerEvents = 'none';
        overlay.style.pointerEvents = 'all';
    };

    const removeBlockOverlay = () => {
        const overlay = document.getElementById('devtools-block-overlay');
        if (overlay) {
            overlay.remove();
        }
        document.body.style.pointerEvents = '';
        blockingActive = false;
        isDevToolsOpen = false;
    };

    // ==================== MULTI-LAYER DETECTION ====================

    // Method 1: Window size detection (most reliable)
    const checkDevToolsOpen = () => {
        const threshold = 160;
        const widthDiff = window.outerWidth - window.innerWidth;
        const heightDiff = window.outerHeight - window.innerHeight;
        
        return widthDiff > threshold || heightDiff > threshold;
    };

    // Method 2: Console detection using element trick
    let element = new Image();
    let devtoolsOpen = false;
    
    Object.defineProperty(element, 'id', {
        get: function() {
            devtoolsOpen = true;
            if (!blockingActive && !shouldSkipDetection()) {
                isDevToolsOpen = true;
                createBlockOverlay();
            }
            return 'devtools-detector';
        }
    });

    // Method 3: Debugger statement detection
    const debuggerDetection = () => {
        if (shouldSkipDetection()) return;
        
        const before = performance.now();
        debugger;
        const after = performance.now();
        
        if (after - before > 100) {
            if (!blockingActive) {
                isDevToolsOpen = true;
                createBlockOverlay();
            }
        }
    };

    // Method 4: Console properties detection
    const consoleDetection = () => {
        if (shouldSkipDetection()) return;
        
        // Try to detect console being open
        console.log(element);
        console.clear();
        
        if (devtoolsOpen && !blockingActive) {
            isDevToolsOpen = true;
            createBlockOverlay();
        }
    };

    // Method 5: Window resize detection
    let lastWindowSize = { width: window.outerWidth, height: window.outerHeight };
    
    const detectWindowResize = () => {
        if (shouldSkipDetection()) return;
        
        const currentWidth = window.outerWidth;
        const currentHeight = window.outerHeight;
        
        const widthChanged = Math.abs(currentWidth - lastWindowSize.width) > 100;
        const heightChanged = Math.abs(currentHeight - lastWindowSize.height) > 100;
        
        if (checkDevToolsOpen() && (widthChanged || heightChanged)) {
            if (!blockingActive) {
                isDevToolsOpen = true;
                createBlockOverlay();
            }
        } else if (!checkDevToolsOpen() && blockingActive) {
            // DevTools closed, remove overlay
            removeBlockOverlay();
        }
        
        lastWindowSize = { width: currentWidth, height: currentHeight };
    };

    // Method 6: Firebug detection (legacy but still useful)
    const detectFirebug = () => {
        if (shouldSkipDetection()) return;
        
        if (window.Firebug && window.Firebug.chrome && window.Firebug.chrome.isInitialized) {
            if (!blockingActive) {
                isDevToolsOpen = true;
                createBlockOverlay();
            }
        }
    };

    // Combined detection function
    const runAllDetections = () => {
        if (shouldSkipDetection()) {
            if (blockingActive) {
                removeBlockOverlay();
            }
            return;
        }

        // Check if DevTools is open using size detection
        if (checkDevToolsOpen()) {
            if (!blockingActive) {
                isDevToolsOpen = true;
                createBlockOverlay();
            }
        } else if (blockingActive && !isDevToolsOpen) {
            // Only remove if we're sure it's closed
            removeBlockOverlay();
        }

        // Run other detections
        detectFirebug();
    };

    // ==================== KEYBOARD & CONTEXT MENU BLOCKING ====================
    
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });

    document.addEventListener('keydown', (e) => {
        // F12
        if (e.key === 'F12') {
            e.preventDefault();
            if (!blockingActive) createBlockOverlay();
            return false;
        }

        // Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C (Windows/Linux)
        if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) {
            e.preventDefault();
            if (!blockingActive) createBlockOverlay();
            return false;
        }

        // Cmd+Option+I, Cmd+Option+J, Cmd+Option+C (Mac)
        if (e.metaKey && e.altKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) {
            e.preventDefault();
            if (!blockingActive) createBlockOverlay();
            return false;
        }

        // Ctrl+U, Cmd+U (View Source)
        if ((e.ctrlKey || e.metaKey) && (e.key === 'U' || e.key === 'u')) {
            e.preventDefault();
            return false;
        }

        // Ctrl+S, Cmd+S (Save)
        if ((e.ctrlKey || e.metaKey) && (e.key === 'S' || e.key === 's')) {
            e.preventDefault();
            return false;
        }

        // Ctrl+P, Cmd+P (Print)
        if ((e.ctrlKey || e.metaKey) && (e.key === 'P' || e.key === 'p')) {
            e.preventDefault();
            return false;
        }
    });

    // ==================== INTERVALS ====================
    
    const mainInterval = setInterval(runAllDetections, 500);
    const debuggerInterval = setInterval(debuggerDetection, 1000);
    const consoleInterval = setInterval(consoleDetection, 1000);
    const resizeInterval = setInterval(detectWindowResize, 500);

    // ==================== DISABLE CONSOLE ====================
    
    const noop = () => {};
    const originalConsole = { ...console };
    
    // Disable all console methods
    Object.keys(console).forEach(key => {
        if (typeof console[key] === 'function') {
            console[key] = noop;
        }
    });

    // ==================== PAGE VISIBILITY ====================
    
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            // Page became visible, check DevTools
            setTimeout(runAllDetections, 100);
        }
    });

    window.addEventListener('focus', () => {
        setTimeout(runAllDetections, 100);
    });

    window.addEventListener('blur', () => {
        if (blockingActive) {
            // Keep blocking even when window loses focus
            createBlockOverlay();
        }
    });

    // ==================== INITIAL CHECK ====================
    
    // Check immediately on load
    setTimeout(() => {
        if (checkDevToolsOpen() && !shouldSkipDetection()) {
            createBlockOverlay();
        }
    }, 1000);

    // Check on session storage flag
    if (sessionStorage.getItem('devtools_check') === 'reload') {
        sessionStorage.removeItem('devtools_check');
        setTimeout(() => {
            if (checkDevToolsOpen()) {
                alert('Please close Developer Tools completely before accessing this site.');
                createBlockOverlay();
            }
        }, 500);
    }

    // ==================== CLEANUP ====================
    
    window.__cleanupDevToolsProtection = () => {
        clearInterval(mainInterval);
        clearInterval(debuggerInterval);
        clearInterval(consoleInterval);
        clearInterval(resizeInterval);
        removeBlockOverlay();
        
        // Restore console
        Object.keys(originalConsole).forEach(key => {
            console[key] = originalConsole[key];
        });
    };

    window.addEventListener('beforeunload', () => {
        sessionStorage.removeItem('devtools_check');
    });
};

export default disableDevTools;