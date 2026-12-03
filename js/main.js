/**
 * js/main.js
 * Titik masuk (entry point) utama website Heksa Rotan.
 */

document.addEventListener('DOMContentLoaded', () => {
    if (typeof HEKSA_DATA === 'undefined' || typeof HEKSA_HELPERS === 'undefined') {
        console.error('HEKSA_DATA atau HEKSA_HELPERS belum dimuat. Periksa urutan script di index.html.');
        return;
    }

    if (typeof applyBaseStyles === 'function') {
        applyBaseStyles();
    }

    if (typeof renderLayout === 'function') {
        renderLayout();
    }

    if (typeof init3DViewer === 'function') {
        init3DViewer();
    }
});