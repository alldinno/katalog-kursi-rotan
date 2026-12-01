function init3DViewer() {
    const container = document.getElementById('viewer-container');
    container.innerHTML = '';

    const isMobilePortrait = () => window.innerHeight > window.innerWidth;
    const viewerHeight = () => (isMobilePortrait() ? '420px' : '460px');

    const wrapper = document.createElement('div');
    wrapper.style.cssText = `position:relative;width:100%;height:${viewerHeight()};border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.16);background:${HEKSA_DATA.bgColor};touch-action:none;`;

    const firstModel = HEKSA_DATA.models3D[0];
    let activeModel = firstModel;

    wrapper.innerHTML = `
        <a-scene
            embedded
            renderer="colorManagement: true; antialias: true; powerPreference: high-performance;"
            xr-mode-ui="enabled: true"
            vr-mode-ui="enabled: true"
            style="width:100%;height:100%;display:block;">
            <a-light type="ambient" color="#ffffff" intensity="1.2"></a-light>
            <a-light type="directional" position="2 4 3" intensity="0.9"></a-light>
            <a-light type="directional" position="-2 2 -3" intensity="0.6"></a-light>
            <a-sky id="heksa-sky" color="${HEKSA_DATA.bgColor}"></a-sky>
            <a-entity
                id="heksa-chair-entity"
                gltf-model="${firstModel.src}"
                position="0 ${firstModel.baseY} 0"
                rotation="0 25 0"
                scale="${firstModel.scale} ${firstModel.scale} ${firstModel.scale}">
            </a-entity>
            <a-entity
                id="heksa-camera"
                camera
                look-controls="enabled: false"
                orbit-controls="target: 0 0 0; initialPosition: 0 0.35 1.5; minDistance: 0.45; maxDistance: 5.5; rotateSpeed: 1.6; zoomSpeed: 1.25; enablePan: false; enableDamping: true; dampingFactor: 0.12;">
            </a-entity>
        </a-scene>
    `;

    const switcher = document.createElement('div');
    switcher.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:12px;';

    const chairEntity = wrapper.querySelector('#heksa-chair-entity');
    const cameraEntity = wrapper.querySelector('#heksa-camera');

    function getFinalScale(cfg) {
        const factor = isMobilePortrait() ? (cfg.mobileScaleFactor || 0.85) : 1;
        return cfg.scale * factor;
    }

    function updateCamera() {
        const zPos = isMobilePortrait() ? 1.75 : 1.35;
        const yPos = isMobilePortrait() ? 0.38 : 0.35;
        cameraEntity.setAttribute('orbit-controls', {
            target: '0 0 0',
            initialPosition: `0 ${yPos} ${zPos}`,
            minDistance: 0.45,
            maxDistance: 5.5,
            rotateSpeed: 1.6,
            zoomSpeed: 1.25,
            enablePan: false,
            enableDamping: true,
            dampingFactor: 0.12
        });
    }

    function applyModelTransform() {
        const mesh = chairEntity.getObject3D('mesh');
        const finalScale = getFinalScale(activeModel);
        chairEntity.object3D.scale.set(finalScale, finalScale, finalScale);
        chairEntity.object3D.position.set(0, activeModel.baseY, 0);
        chairEntity.object3D.updateMatrixWorld(true);

        if (!mesh) return;

        if (activeModel.autoCenter) {
            const box = new THREE.Box3().setFromObject(mesh);
            if (!box.isEmpty()) {
                const center = new THREE.Vector3();
                box.getCenter(center);
                chairEntity.object3D.position.set(
                    -center.x + (activeModel.offsetX || 0),
                    -center.y + (activeModel.offsetY || 0),
                    -center.z + (activeModel.offsetZ || 0)
                );
            }
        } else {
            chairEntity.object3D.position.set(
                activeModel.offsetX || 0,
                activeModel.baseY + (activeModel.offsetY || 0),
                activeModel.offsetZ || 0
            );
        }
    }

    const buttons = [];
    HEKSA_DATA.models3D.forEach((modelCfg, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = modelCfg.label;
        const isFirst = idx === 0;
        btn.style.cssText = `border:none;border-radius:999px;padding:8px 15px;font-size:13px;font-weight:600;cursor:pointer;background:${isFirst ? '#ffffff' : 'rgba(255,255,255,0.14)'};color:${isFirst ? '#3B281E' : '#ffffff'};`;

        btn.addEventListener('click', () => {
            activeModel = modelCfg;
            const s = getFinalScale(modelCfg);
            chairEntity.setAttribute('scale', `${s} ${s} ${s}`);

            if (chairEntity.getAttribute('gltf-model') === modelCfg.src) {
                applyModelTransform();
            } else {
                chairEntity.setAttribute('gltf-model', modelCfg.src);
            }

            buttons.forEach((b) => {
                b.style.background = 'rgba(255,255,255,0.14)';
                b.style.color = '#ffffff';
            });
            btn.style.background = '#ffffff';
            btn.style.color = '#3B281E';
        });

        buttons.push(btn);
        switcher.appendChild(btn);
    });

    chairEntity.addEventListener('model-loaded', applyModelTransform);
    window.addEventListener('resize', () => {
        wrapper.style.height = viewerHeight();
        updateCamera();
        applyModelTransform();
    });

    container.appendChild(wrapper);
    container.appendChild(switcher);
    updateCamera();
}