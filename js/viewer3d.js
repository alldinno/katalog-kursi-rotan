/**
 * js/viewer3d.js
 * Mengelola tampilan interaktif 3D / VR menggunakan A-Frame + orbit-controls
 * berdasarkan konfigurasi HEKSA_DATA.viewer3D dan HEKSA_HELPERS.
 */

function init3DViewer() {
    const mount = document.getElementById('viewer-3d-mount');
    if (!mount || typeof HEKSA_DATA === 'undefined' || !HEKSA_DATA.viewer3D) return;

    const cfg3D = HEKSA_DATA.viewer3D;
    const tema = HEKSA_DATA.tema;
    const models = Array.isArray(cfg3D.models) ? cfg3D.models : [];
    if (models.length === 0) return;

    const isMobilePortrait = () => window.innerHeight > window.innerWidth;
    const getViewerHeight = () => (isMobilePortrait() ? '410px' : '460px');

    const getInitialCameraPos = () => {
        if (!cfg3D.kamera) return '0 0.35 1.35';
        return isMobilePortrait()
            ? (cfg3D.kamera.posisiMobilePortrait || '0 0.38 1.75')
            : (cfg3D.kamera.posisiDesktop || '0 0.35 1.35');
    };

    const buildOrbitControlsString = (posStr) => {
        const cam = cfg3D.kamera || {};
        return [
            `target: ${cam.target || '0 0 0'}`,
            `initialPosition: ${posStr}`,
            `minDistance: ${cam.minDistance ?? 0.45}`,
            `maxDistance: ${cam.maxDistance ?? 5.5}`,
            `rotateSpeed: ${cam.rotateSpeed ?? 1.6}`,
            `zoomSpeed: ${cam.zoomSpeed ?? 1.25}`,
            `enablePan: ${cam.enablePan ? 'true' : 'false'}`,
            `enableDamping: ${cam.enableDamping !== false ? 'true' : 'false'}`,
            `dampingFactor: ${cam.dampingFactor ?? 0.12}`
        ].join('; ');
    };

    mount.innerHTML = '';

    // Wrapper Scene 3D
    const sceneWrapper = document.createElement('div');
    sceneWrapper.style.cssText = `
        position: relative;
        width: 100%;
        height: ${getViewerHeight()};
        border-radius: 16px;
        overflow: hidden;
        border: 1px solid ${tema.garisBatas};
        background: ${cfg3D.backgroundColor || tema.latarUtama};
        touch-action: none;
    `;

    // Indikator status memuat / error model .glb
    const loadingBadge = document.createElement('div');
    loadingBadge.style.cssText = `
        position: absolute;
        top: 12px;
        left: 12px;
        z-index: 15;
        background: rgba(24, 15, 10, 0.86);
        border: 1px solid ${tema.garisBatas};
        color: ${tema.aksenTerang};
        padding: 6px 12px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
        pointer-events: none;
        max-width: calc(100% - 24px);
    `;
    loadingBadge.textContent = 'Memuat model 3D...';

    const firstModel = models[0];
    let activeModel = firstModel;

    const amb = cfg3D.pencahayaan?.ambient || { color: '#ffffff', intensity: 1.2 };
    const dir1 = cfg3D.pencahayaan?.directionalUtama || { color: '#ffffff', intensity: 0.9, position: '2 4 3' };
    const dir2 = cfg3D.pencahayaan?.directionalSekunder || { color: '#ffffff', intensity: 0.6, position: '-2 2 -3' };
    const initialCamPos = getInitialCameraPos();
    const initialOrbitStr = buildOrbitControlsString(initialCamPos);

    sceneWrapper.innerHTML = `
        <a-scene
            embedded
            renderer="colorManagement: true; antialias: true; powerPreference: high-performance;"
            xr-mode-ui="enabled: true"
            vr-mode-ui="enabled: true"
            style="width:100%;height:100%;display:block;">
            <a-light type="ambient" color="${amb.color}" intensity="${amb.intensity}"></a-light>
            <a-light type="directional" color="${dir1.color}" intensity="${dir1.intensity}" position="${dir1.position}"></a-light>
            <a-light type="directional" color="${dir2.color}" intensity="${dir2.intensity}" position="${dir2.position}"></a-light>
            <a-sky id="heksa-3d-sky" color="${cfg3D.backgroundColor || tema.latarUtama}"></a-sky>
            <a-entity
                id="heksa-3d-model"
                gltf-model="${firstModel.src}"
                position="0 ${firstModel.baseY ?? -0.45} 0"
                rotation="${firstModel.rotation || '0 25 0'}"
                scale="${firstModel.scale} ${firstModel.scale} ${firstModel.scale}">
            </a-entity>
            <a-entity
                id="heksa-3d-camera"
                camera
                look-controls="enabled: false"
                orbit-controls="${initialOrbitStr}">
            </a-entity>
        </a-scene>
    `;

    sceneWrapper.appendChild(loadingBadge);

    // Baris tombol pemilih model kursi
    const switcherBar = document.createElement('div');
    switcherBar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:12px;';

    // Panel detail model 3D aktif
    const detailPanel = document.createElement('div');
    detailPanel.style.cssText = `
        margin-top: 12px;
        background: ${tema.latarKartu};
        border: 1px solid ${tema.garisBatas};
        border-radius: 14px;
        padding: 14px 16px;
    `;

    function updateDetailPanel(modelCfg) {
        detailPanel.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:4px;">
                <div style="font-size:15.5px;font-weight:700;color:${tema.aksenHangat};">${modelCfg.namaTampil || modelCfg.tombolLabel}</div>
                <span style="font-size:11.5px;color:${tema.teksSekunder};">${modelCfg.src}</span>
            </div>
            <p style="margin:0;font-size:13px;line-height:1.58;color:${tema.teksSekunder};">${modelCfg.catatan || ''}</p>
        `;
    }

    const sceneEl = sceneWrapper.querySelector('a-scene');
    const modelEntity = sceneWrapper.querySelector('#heksa-3d-model');
    const cameraEntity = sceneWrapper.querySelector('#heksa-3d-camera');

    function getComputedScale(modelCfg) {
        const mobileFactor = isMobilePortrait() ? (modelCfg.mobileScaleFactor || 0.85) : 1;
        return (modelCfg.scale || 1) * mobileFactor;
    }

    function applyCameraPosition(resetOrbit = false) {
        if (!cameraEntity) return;
        const pos = getInitialCameraPos();
        cameraEntity.setAttribute('orbit-controls', buildOrbitControlsString(pos));

        if (resetOrbit) {
            const orbitComp = cameraEntity.components && cameraEntity.components['orbit-controls'];
            if (orbitComp && orbitComp.controls) {
                const parts = pos.split(/\s+/).map(Number);
                if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
                    orbitComp.controls.object.position.set(parts[0], parts[1], parts[2]);
                }
                const targetParts = (cfg3D.kamera?.target || '0 0 0').split(/\s+/).map(Number);
                if (targetParts.length === 3 && targetParts.every((n) => !Number.isNaN(n))) {
                    orbitComp.controls.target.set(targetParts[0], targetParts[1], targetParts[2]);
                }
                orbitComp.controls.update();
            }
        }
    }

    function applyTransformToActiveModel() {
        if (!modelEntity || !activeModel) return;

        const finalScale = getComputedScale(activeModel);
        const baseY = activeModel.baseY ?? -0.45;
        const offX = activeModel.offsetX || 0;
        const offY = activeModel.offsetY || 0;
        const offZ = activeModel.offsetZ || 0;

        modelEntity.setAttribute('rotation', activeModel.rotation || '0 25 0');
        modelEntity.object3D.scale.set(finalScale, finalScale, finalScale);
        modelEntity.object3D.position.set(0, baseY, 0);
        modelEntity.object3D.updateMatrixWorld(true);

        const mesh = modelEntity.getObject3D('mesh');
        if (!mesh) return;

        if (activeModel.autoCenter && typeof THREE !== 'undefined') {
            const box = new THREE.Box3().setFromObject(mesh);
            if (!box.isEmpty()) {
                const center = new THREE.Vector3();
                box.getCenter(center);
                modelEntity.object3D.position.set(
                    -center.x + offX,
                    -center.y + offY,
                    -center.z + offZ
                );
                return;
            }
        }

        modelEntity.object3D.position.set(offX, baseY + offY, offZ);
    }

    const buttons = [];

    function selectModelByIndex(idx) {
        const targetCfg = models[idx];
        if (!targetCfg || !modelEntity) return;

        activeModel = targetCfg;
        const s = getComputedScale(targetCfg);
        modelEntity.setAttribute('scale', `${s} ${s} ${s}`);

        if (modelEntity.getAttribute('gltf-model') === targetCfg.src) {
            applyTransformToActiveModel();
            loadingBadge.style.display = 'none';
        } else {
            loadingBadge.textContent = `Memuat ${targetCfg.tombolLabel} (${targetCfg.src})...`;
            loadingBadge.style.display = 'inline-block';
            modelEntity.setAttribute('gltf-model', targetCfg.src);
        }

        buttons.forEach((btn, bIdx) => {
            const isSelected = bIdx === idx;
            btn.style.background = isSelected ? tema.aksenTerang : tema.latarKartu;
            btn.style.color = isSelected ? tema.latarUtama : tema.teksUtama;
            btn.style.borderColor = isSelected ? tema.aksenTerang : tema.garisBatas;
        });

        updateDetailPanel(targetCfg);
    }

    // Hook agar tombol "Lihat di Model 3D" pada kartu katalog dapat memilih model terkait
    window.heksaPilihModelBySrc = function (srcFile) {
        const idx = models.findIndex((m) => m.src === srcFile);
        if (idx >= 0) {
            selectModelByIndex(idx);
        }
    };

    models.forEach((modelCfg, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = modelCfg.tombolLabel || `Kursi ${idx + 1}`;
        const isFirst = idx === 0;
        btn.style.cssText = `
            border: 1px solid ${isFirst ? tema.aksenTerang : tema.garisBatas};
            border-radius: 999px;
            padding: 8px 15px;
            font-size: 12.5px;
            font-weight: 700;
            cursor: pointer;
            background: ${isFirst ? tema.aksenTerang : tema.latarKartu};
            color: ${isFirst ? tema.latarUtama : tema.teksUtama};
        `;
        btn.addEventListener('click', () => selectModelByIndex(idx));
        buttons.push(btn);
        switcherBar.appendChild(btn);
    });

    if (sceneEl) {
        sceneEl.addEventListener('loaded', () => {
            applyCameraPosition(true);
        });
    }

    if (modelEntity) {
        modelEntity.addEventListener('model-loaded', () => {
            applyTransformToActiveModel();
            loadingBadge.style.display = 'none';
        });
        modelEntity.addEventListener('model-error', (err) => {
            const detailErr = err?.detail?.src || activeModel?.src || '';
            loadingBadge.textContent = `Gagal memuat model 3D${detailErr ? `: ${detailErr}` : ''}`;
            loadingBadge.style.display = 'inline-block';
        });
    }

    window.addEventListener('resize', () => {
        sceneWrapper.style.height = getViewerHeight();
        applyCameraPosition(false);
        applyTransformToActiveModel();
    });

    mount.appendChild(sceneWrapper);
    mount.appendChild(switcherBar);
    mount.appendChild(detailPanel);

    updateDetailPanel(firstModel);
    applyCameraPosition(false);
}