// CRACK_TAXONOMY and CRACK_TREATMENTS replaced by crack_database.js
// The CRACK_DATABASE and findCrackMatch function are now loaded from that file.

const app = {
    state: {
        mode: 'camera', // 'camera' or 'upload'
        scanning: false,
        stream: null,
        capturedImage: null,
        results: null, // Array of crack objects
        summary: null  // Aggregate stats
    },

    elements: {
        video: document.getElementById('camera-feed'),
        imgPreview: document.getElementById('image-preview'),
        scanOverlay: document.getElementById('scan-overlay'),
        progressBar: document.getElementById('scan-progress'),
        buttons: {
            camera: document.getElementById('btn-camera'),
            upload: document.getElementById('btn-upload'),
            scan: document.getElementById('btn-scan'),
            report: document.getElementById('btn-report')
        },
        results: {
            severity: document.getElementById('res-severity'),
            barSeverity: document.getElementById('bar-severity'),
            length: document.getElementById('res-length'),
            score: document.getElementById('res-score'),
            circle: document.getElementById('risk-circle'),
            spalling: document.getElementById('res-spalling'),
            repair: document.getElementById('res-repair')
        },
        report: {
            id: document.getElementById('rpt-id'),
            date: document.getElementById('rpt-date'),
            img: document.getElementById('rpt-image'),
            length: document.getElementById('rpt-length'),
            width: document.getElementById('rpt-width'),
            severity: document.getElementById('rpt-severity'),
            badge: document.getElementById('rpt-severity-badge'),
            risk: document.getElementById('rpt-risk'),
            recommendation: document.getElementById('rpt-recommendation')
        }
    },

    init() {
        this.updateDate();
        this.setMode('camera');

        // Handle file input
        document.getElementById('file-input').addEventListener('change', (e) => this.handleFileSelect(e));

        console.log('CD PRO System Initialized');
    },

    updateDate() {
        const now = new Date();
        const dateStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString();
        document.getElementById('current-date').innerText = dateStr;
        document.getElementById('rpt-date').innerText = dateStr;
    },

    setMode(mode, autoTrigger = true) {
        this.state.mode = mode;

        // UI Toggles
        this.elements.buttons.camera.classList.toggle('active', mode === 'camera');
        this.elements.buttons.upload.classList.toggle('active', mode === 'upload');

        if (mode === 'camera') {
            this.elements.imgPreview.style.display = 'none';
            this.elements.video.style.display = 'block';
            this.startCamera();
        } else {
            this.stopCamera();
            // Trigger file dialog if switching to upload AND autoTrigger is true
            // Check if we already have an image loaded
            const hasImage = document.getElementById('preview-img-element');

            if (autoTrigger && !hasImage) {
                document.getElementById('file-input').click();
            }
        }
    },

    async startCamera() {
        try {
            if (this.state.stream) return;

            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment', width: { ideal: 1920 } }
            });
            this.state.stream = stream;
            this.elements.video.srcObject = stream;

            // Start AR Simulation
            this.startAR();

        } catch (err) {
            console.error("Camera access denied or unavailable", err);
            // Fallback to upload mode if camera fails
            alert("Camera access unavailable. Switching to Upload Mode.");
            this.setMode('upload');
        }
    },

    stopCamera() {
        if (this.state.stream) {
            this.state.stream.getTracks().forEach(track => track.stop());
            this.state.stream = null;
            this.elements.video.srcObject = null;
        }
        this.stopAR();
    },

    startAR() {
        const overlay = document.getElementById('viz-results');
        overlay.style.display = 'block';

        this.state.arInterval = setInterval(() => {
            if (this.state.scanning) return; // Don't interfere with main scan animation

            // Randomly simulate finding a potential crack
            const found = Math.random() > 0.7;
            overlay.innerHTML = '';

            if (found) {
                // Create SVG Box
                const width = this.elements.video.offsetWidth || 300;
                const height = this.elements.video.offsetHeight || 300;

                const box = {
                    x: Math.random() * (width - 100),
                    y: Math.random() * (height - 100),
                    w: Math.random() * 50 + 50,
                    h: Math.random() * 50 + 50
                };

                const div = document.createElement('div');
                div.style.position = 'absolute';
                div.style.left = box.x + 'px';
                div.style.top = box.y + 'px';
                div.style.width = box.w + 'px';
                div.style.height = box.h + 'px';
                div.style.border = '2px dashed #00FF92';
                div.style.boxShadow = '0 0 10px #00FF92';
                div.style.transition = 'all 0.2s';

                // Add label
                const label = document.createElement('div');
                label.innerText = 'SMART LENS...';
                label.style.position = 'absolute';
                label.style.top = '-20px';
                label.style.left = '0';
                label.style.background = '#00FF92';
                label.style.color = '#000';
                label.style.fontSize = '10px';
                label.style.padding = '2px 4px';
                label.style.fontFamily = 'monospace';

                div.appendChild(label);
                overlay.appendChild(div);
            }

        }, 500); // Update every 500ms
    },

    stopAR() {
        if (this.state.arInterval) {
            clearInterval(this.state.arInterval);
            this.state.arInterval = null;
        }
        document.getElementById('viz-results').innerHTML = '';
        document.getElementById('viz-results').style.display = 'none';
    },

    handleFileSelect(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = document.createElement('img');
                img.src = e.target.result;
                img.id = 'preview-img-element';

                const previewContainer = this.elements.imgPreview;
                // Clear previous content
                previewContainer.innerHTML = '';
                previewContainer.appendChild(img);

                // Add Remove and Change Buttons
                const btnRemove = document.createElement('button');
                btnRemove.innerText = '✕ REMOVE IMAGE';
                btnRemove.className = 'btn-remove';
                btnRemove.onclick = () => app.resetUpload();

                const btnChange = document.createElement('button');
                btnChange.innerText = '↻ CHANGE IMAGE';
                btnChange.className = 'btn-change';
                btnChange.onclick = () => app.changeImage();
                btnChange.style.right = '140px';

                previewContainer.appendChild(btnRemove);
                previewContainer.appendChild(btnChange);

                previewContainer.style.display = 'block';
                btnRemove.style.display = 'block';
                btnChange.style.display = 'block';

                this.elements.video.style.display = 'none';
                this.state.mode = 'upload';
                this.elements.buttons.upload.classList.add('active');
                this.elements.buttons.camera.classList.remove('active');
                this.stopCamera();
            };
            reader.readAsDataURL(file);
        }
    },

    changeImage() {
        document.getElementById('file-input').click();
    },

    resetUpload() {
        document.getElementById('file-input').value = '';
        this.elements.imgPreview.style.display = 'none';
        this.elements.imgPreview.innerHTML = '';
        this.state.capturedImage = null;
        this.state.results = null;
        document.getElementById('details-panel').style.display = 'none';
        this.setMode('upload', false);
        alert("Image removed.");
    },

    captureFrame(returnCanvas = false) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        let source, sw, sh;

        if (this.state.mode === 'camera') {
            source = this.elements.video;
            sw = source.videoWidth;
            sh = source.videoHeight;
        } else {
            source = document.getElementById('preview-img-element');
            if (source) {
                sw = source.naturalWidth;
                sh = source.naturalHeight;
            } else {
                sw = 0; sh = 0;
            }
        }

        if (!source || sw === 0 || sh === 0) return null;

        canvas.width = 800;
        canvas.height = (sh / sw) * 800;

        ctx.drawImage(source, 0, 0, canvas.width, canvas.height);

        if (returnCanvas) return canvas;

        return canvas.toDataURL('image/jpeg');
    },

    playShutterSound() {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
    },

    startScan() {
        if (this.state.scanning) return;

        if (this.state.mode === 'camera' && !this.state.stream) {
            alert('Camera not active.');
            return;
        }

        const uploadImg = document.getElementById('preview-img-element');
        if (this.state.mode === 'upload' && (!uploadImg || !uploadImg.src)) {
            alert('Please upload an image first.');
            return;
        }

        this.state.scanning = true;
        this.elements.scanOverlay.classList.add('active');
        this.elements.buttons.scan.disabled = true;
        this.elements.buttons.report.disabled = true;

        this.playShutterSound();
        this.state.capturedImage = this.captureFrame();

        // Simulate Progress
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.floor(Math.random() * 5) + 2;
            if (progress > 100) progress = 100;

            this.elements.progressBar.innerText = progress + '%';

            if (progress === 100) {
                clearInterval(interval);
                this.completeScan();
            }
        }, 100);
    },

    completeScan() {
        this.state.scanning = false;
        this.elements.scanOverlay.classList.remove('active');
        this.elements.buttons.scan.disabled = false;
        this.elements.buttons.scan.innerText = "RE-SCAN";

        this.generateResults();
    },

    // --------------------------------------------------------------------------------
    // SMART LENS ANALYSIS LOGIC
    // --------------------------------------------------------------------------------

    detectCracks(width, height) {
        let clusters = [];

        try {
            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = width;
            tempCanvas.height = height;
            const ctx = tempCanvas.getContext('2d');

            const source = this.state.mode === 'camera' ? this.elements.video : document.getElementById('preview-img-element');
            if (source) {
                ctx.drawImage(source, 0, 0, width, height);
                const imageData = ctx.getImageData(0, 0, width, height);
                const edges = this.detectEdges(imageData);
                clusters = this.clusterDetections(edges, width, height);
            }
        } catch (e) {
            console.warn("Detection failed, using fallback", e);
        }

        const cracks = [];

        // Return empty if no substantial clusters found
        if (clusters.length === 0) return [];

        // SMART LENS STRATEGY: 
        // 1. Identify the "Subject" - The biggest/most prominent cluster.
        // 2. Ignore background noise (smaller clusters).
        // 3. Analyze the Subject deeply.

        // Sort by area (Feature Size)
        const sortedClusters = clusters.sort((a, b) => (b.w * b.h) - (a.w * a.h));
        const subject = sortedClusters[0];

        // Analyze the Subject
        const boxDiag = Math.sqrt(subject.w * subject.w + subject.h * subject.h);
        const aspectRatio = Math.max(subject.w, subject.h) / Math.min(subject.w, subject.h);

        // 1. Width Estimation (Pixel Density)
        let estimatedWidth = 0.5;
        if (subject.points > 0) {
            const pointDensity = subject.points / boxDiag;
            estimatedWidth = pointDensity * 0.8;
            estimatedWidth = Math.max(0.1, Math.min(estimatedWidth, 20.0));
        }
        const widthVal = estimatedWidth.toFixed(2);
        const length = (boxDiag * 0.5).toFixed(1);

        // 2. Pattern Recognition (The "Lens" Logic)
        const density = subject.points / (subject.w * subject.h);

        let pattern = 'random';
        if (aspectRatio > 4.0) pattern = 'linear'; // Clearly a line
        else if (density > 0.35) pattern = 'complex'; // Dense web
        else pattern = 'random'; // Ambiguous

        // 3. Smart Database Matching (Winner-Take-All)
        // Find the single entry that best matches these symptoms
        let dbMatch = { ...this.runSmartLensAnalysis(parseFloat(widthVal), parseFloat(length), pattern) };

        // Determine Severity
        let severity = dbMatch.classification || 'Minor';

        // Calculate Risk
        const risk = this.calculateRisk(severity, parseFloat(widthVal), dbMatch.effectPercentage);

        // Return Single "Smart Lens" Result
        cracks.push({
            id: 1,
            category: "Smart Lens Analysis",
            type: dbMatch.crackType,
            symptoms: dbMatch.symptoms,
            length: length,
            width: widthVal,
            severity: severity,
            effectPercentage: dbMatch.effectPercentage,
            procedure: dbMatch.procedure,
            depthRange: dbMatch.depthRange,
            action: dbMatch.procedure,
            risk: risk,
            box: subject
        });

        return cracks;
    },

    runSmartLensAnalysis(width, length, pattern) {
        // "Google Lens" Style Matching
        // We look for the best fit in our 100-entry DB

        // 1. Filter by Pattern (if defined in criteria)
        let candidates = CRACK_DATABASE.filter(c => {
            if (!c.detectionCriteria) return true;
            return c.detectionCriteria.pattern === pattern;
        });

        // If strict pattern filtering leaves nothing, relax it
        if (candidates.length === 0) candidates = CRACK_DATABASE;

        // 2. Score remaining candidates by Width proximity
        // We want the entry whose typical width range contains our measured width
        // Or is closest to it.

        candidates.forEach(c => {
            c.matchScore = 0;
            const criteria = c.detectionCriteria || { minWidth: 0, maxWidth: 100 };

            // Width Score (0-50 pts)
            if (width >= criteria.minWidth && width <= criteria.maxWidth) {
                c.matchScore += 50; // Perfect Range Match
            } else {
                // Penalize distance
                const mid = (criteria.minWidth + criteria.maxWidth) / 2;
                const dist = Math.abs(width - mid);
                c.matchScore += Math.max(0, 40 - (dist * 2));
            }

            // Severity Bias (High impact cracks are more likely to be the "Subject" users care about)
            if (c.classification === 'Major') c.matchScore += 10;
        });

        // 3. Select Winner
        candidates.sort((a, b) => b.matchScore - a.matchScore);

        // Add some "Lens" variety - if scores are close, pick based on ID hash to keep it consistent for same image
        // but different for slightly different width.
        // For now, simple top score.
        return candidates[0] || CRACK_DATABASE[0];
    },

    detectEdges(imageData) {
        const data = imageData.data;
        const width = imageData.width;
        const height = imageData.height;
        const threshold = 55; // HIGHER THRESHOLD (Was 35/40) - Focus on main cracks only
        const points = [];

        for (let y = 0; y < height; y += 4) {
            for (let x = 0; x < width; x += 4) {
                const i = (y * width + x) * 4;
                const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];

                // Check Right
                if (x < width - 4) {
                    const i2 = (y * width + (x + 4)) * 4;
                    const lum2 = 0.299 * data[i2] + 0.587 * data[i2 + 1] + 0.114 * data[i2 + 2];
                    if (Math.abs(lum - lum2) > threshold) {
                        points.push({ x, y });
                        continue;
                    }
                }
                // Check Down
                if (y < height - 4) {
                    const i3 = ((y + 4) * width + x) * 4;
                    const lum3 = 0.299 * data[i3] + 0.587 * data[i3 + 1] + 0.114 * data[i3 + 2];
                    if (Math.abs(lum - lum3) > threshold) {
                        points.push({ x, y });
                    }
                }
            }
        }
        return points;
    },

    clusterDetections(points, imgWidth, imgHeight) {
        const gridSize = 40;
        const gridW = Math.ceil(imgWidth / gridSize);
        const gridH = Math.ceil(imgHeight / gridSize);
        const grid = new Float32Array(gridW * gridH);

        // Binning
        points.forEach(p => {
            const gx = Math.floor(p.x / gridSize);
            const gy = Math.floor(p.y / gridSize);
            if (gx >= 0 && gx < gridW && gy >= 0 && gy < gridH) {
                grid[gy * gridW + gx]++;
            }
        });

        const boxes = [];
        const minPoints = 5; // Higher noise floor (Was 3)

        // Extraction
        for (let y = 0; y < gridH; y++) {
            for (let x = 0; x < gridW; x++) {
                const count = grid[y * gridW + x];
                if (count > minPoints) {
                    boxes.push({
                        x: x * gridSize,
                        y: y * gridSize,
                        w: gridSize,
                        h: gridSize,
                        points: count
                    });
                }
            }
        }

        // Merge Logic
        const overlaps = (a, b) => {
            return (a.x < b.x + b.w && a.x + a.w > b.x &&
                a.y < b.y + b.h && a.y + a.h > b.y);
        };
        const merge = (a, b) => {
            const x = Math.min(a.x, b.x);
            const y = Math.min(a.y, b.y);
            const w = Math.max(a.x + a.w, b.x + b.w) - x;
            const h = Math.max(a.y + a.h, b.y + b.h) - y;
            return { x, y, w, h, points: a.points + b.points };
        };

        let pool = [...boxes];
        let run = true;
        while (run) {
            run = false;
            for (let i = 0; i < pool.length; i++) {
                for (let j = i + 1; j < pool.length; j++) {
                    // Aggressive Merging: If they are even close (within 10px), merge them
                    // To simulate "Subject" unity
                    const close = (
                        pool[i].x < pool[j].x + pool[j].w + 10 && pool[i].x + pool[i].w + 10 > pool[j].x &&
                        pool[i].y < pool[j].y + pool[j].h + 10 && pool[i].y + pool[i].h + 10 > pool[j].y
                    );

                    if (close) {
                        pool[i] = merge(pool[i], pool[j]);
                        pool.splice(j, 1);
                        run = true;
                        j--;
                    }
                }
            }
        }

        return pool;
    },

    // --------------------------------------------------------------------------------

    calculateRisk(severity, width, baseEffect = 0) {
        let riskBase = baseEffect || 20; // Use DB effect percentage as base
        if (severity === 'Moderate') riskBase = Math.max(riskBase, 40);
        if (severity === 'Major') riskBase = Math.max(riskBase, 60);
        if (severity === 'Critical') riskBase = Math.max(riskBase, 80);

        // Add width factor
        return Math.min(99, Math.floor(riskBase + (width * 5)));
    },

    generateResults() {
        // Use capture dimensions
        const img = new Image();
        img.src = this.state.capturedImage;

        const cracks = this.detectCracks(800, 600);

        // Calculate Aggregates
        let maxSeverity = 'Minor';
        let totalRisk = 0;
        let maxLength = 0;

        cracks.forEach(c => {
            if (c.severity === 'Major' || c.severity === 'Critical') maxSeverity = 'Major';
            else if (c.severity === 'Moderate' && maxSeverity !== 'Major') maxSeverity = 'Moderate';

            if (parseFloat(c.length) > maxLength) maxLength = parseFloat(c.length);
            totalRisk = Math.max(totalRisk, c.risk);
        });

        // Store Logic Results
        this.state.results = cracks;

        this.state.results = cracks;

        this.updateDashboard(maxSeverity, maxLength, totalRisk, cracks);
    },

    animateValue(id, start, end, duration, decimal = 0, suffix = '') {
        const obj = document.getElementById(id);
        if (!obj) return;
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const val = progress * (end - start) + start;
            obj.innerHTML = val.toFixed(decimal) + (suffix ? ' <small>' + suffix + '</small>' : '');
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    },

    updateDashboard(maxSeverity, maxLength, totalRisk, cracks) {
        // Update Gauges
        this.elements.results.severity.innerText = maxSeverity.toUpperCase();
        this.elements.results.severity.className = 'value-large ' + (maxSeverity === 'Major' ? 'text-danger' : 'text-warning');

        let sevPercent = maxSeverity === 'Major' ? 100 : (maxSeverity === 'Moderate' ? 60 : 25);
        this.elements.results.barSeverity.style.width = sevPercent + '%';
        this.elements.results.barSeverity.style.backgroundColor = maxSeverity === 'Major' ? '#ff3b3b' : '#ffc107';

        this.elements.results.barSeverity.style.backgroundColor = maxSeverity === 'Major' ? '#ff3b3b' : '#ffc107';

        // Animate Length
        this.animateValue('res-length', 0, maxLength, 1000, 1, 'mm');

        // Animate Risk Score (update element text, handled by gauge for circle)
        this.animateValue('res-score', 0, totalRisk, 1500, 0, '%');


        // Risk Circle Color
        const circle = this.elements.results.circle;
        const color = totalRisk > 75 ? '#ff3b3b' : (totalRisk > 40 ? '#ffc107' : '#00ff92');
        circle.style.stroke = color;
        circle.style.strokeDasharray = `${totalRisk}, 100`;

        this.elements.results.spalling.innerText = cracks.length > 0 ? "SMART LENS MATCH FOUND" : "NO CRACKS DETECTED";

        // Show/Hide Details
        const detailsPanel = document.getElementById('details-panel');
        if (cracks.length > 0) {
            detailsPanel.style.display = 'block';
            this.populateTable(cracks);
            this.generateResultsVisuals(cracks); // Ensure visuals are drawn
        } else {
            detailsPanel.style.display = 'none';
        }

        // Repair Recommendation
        const repairBox = this.elements.results.repair;
        if (cracks.length > 0) {
            const severe = cracks[0]; // Method to find most critical
            // Step-by-step formatting
            let procText = severe.procedure;
            // Split by number pattern (e.g. " 1.", " 2.")
            // We use a regex to replace "N." with "<br>N." or insert list items
            // A simple approach: Split by period-space or numbers.
            // Let's assume standard BS text "1. Step... 2. Step..."

            // Format as HTML List
            let steps = procText.split(/(\d+\.\s)/).filter(Boolean);
            let listHtml = '<ul style="padding-left: 20px; list-style-type: none;">';

            for (let i = 0; i < steps.length; i += 2) {
                // steps[i] is "1. ", steps[i+1] is text
                if (steps[i + 1]) {
                    listHtml += `<li style="margin-bottom: 8px;"><strong>${steps[i]}</strong>${steps[i + 1]}</li>`;
                }
            }
            listHtml += '</ul>';

            repairBox.innerHTML = `<strong>${severe.type}</strong><br>` + listHtml;
        } else {
            repairBox.innerText = "Surface integral. No immediate repair required.";
        }

        // Enable Report Button
        this.elements.buttons.report.disabled = cracks.length === 0;
    },

    // Alias for visuals drawing to ensure it's called
    generateResultsVisuals(cracks) {
        this.drawAnalysisVisuals(cracks);
    },

    populateTable(cracks) {
        const tbody = document.getElementById('crack-table-body');
        tbody.innerHTML = '';

        // Let's update headers dynamically to match user request
        const thead = document.querySelector('.crack-table thead tr');
        if (thead) {
            thead.innerHTML = `
                <th>ID</th>
                <th>SMART LENS MATCH</th>
                <th>SEVERITY</th>
                <th>EFFECT %</th>
                <th>DEPTH</th>
            `;
        }

        cracks.forEach(c => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${c.id}</td>
                <td><strong>${c.type}</strong><br><small style="color:#aaa">${c.symptoms}</small></td>
                <td><span class="badge ${c.severity.toLowerCase()}">${c.severity}</span></td>
                <td>${c.effectPercentage}%</td>
                <td>${c.depthRange || '--'}</td>
            `;
            tbody.appendChild(row);
        });
    },

    generatePDF() {
        // Find most critical crack for the summary
        let majorCrack = this.state.results[0] || {};
        this.state.results.forEach(c => {
            if (c.risk > (majorCrack.risk || 0)) majorCrack = c;
        });

        const r = majorCrack;
        const el = this.elements.report;

        // Populate Report Header
        if (el.id) el.id.innerText = '#CD-' + Math.floor(Math.random() * 10000);
        const now = new Date();
        if (el.date) el.date.innerText = now.toLocaleDateString() + ' ' + now.toLocaleTimeString();
        if (el.img) el.img.src = this.state.capturedImage;

        // Populate Report Table
        const tbody = document.getElementById('rpt-table-body');
        if (tbody) {
            tbody.innerHTML = '';
            // Update Report Table Headers too?
            const rptHead = document.querySelector('#rpt-table-main thead tr');
            if (rptHead) {
                rptHead.innerHTML = `
                    <th>ID</th>
                    <th>SMART MATCH</th>
                    <th>SEVERITY</th>
                    <th>EFFECT %</th>
                    <th>DEPTH</th>
                `;
            }

            this.state.results.forEach(c => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${c.id}</td>
                    <td><strong>${c.type}</strong></td>
                    <td>${c.severity}</td>
                    <td>${c.effectPercentage}%</td>
                    <td>${c.depthRange}</td>
                `;
                tbody.appendChild(row);
            });
        }

        // Primary Recommendation Text
        if (el.recommendation) {
            el.recommendation.innerHTML = `
                <ul style="margin: 0; padding-left: 20px;">
                    <li style="margin-bottom: 5px;"><strong>Smart Lens Match:</strong> ${r.type} (${r.severity})</li>
                    <li style="margin-bottom: 5px;"><strong>Symptoms Detected:</strong> ${r.symptoms}</li>
                    <li style="margin-bottom: 5px;"><strong>Risk Factor:</strong> ${r.effectPercentage}% Structural Impact.</li>
                    <li><strong>Depth Profile:</strong> ${r.depthRange}.</li>
                </ul>`;
        }

        // Treatment Summary
        // Treatment Summary - Formatted List
        const sumBox = document.getElementById('rpt-treatment-summary');
        if (sumBox) {
            let procText = r.procedure;
            // Same regex logic for Print Report
            let steps = procText.split(/(\d+\.\s)/).filter(Boolean);
            let listHtml = '<ul style="padding-left: 20px; text-align: left; list-style-type: none;">';

            for (let i = 0; i < steps.length; i += 2) {
                if (steps[i + 1]) {
                    listHtml += `<li style="margin-bottom: 5px;"><strong>${steps[i]}</strong>${steps[i + 1]}</li>`;
                }
            }
            listHtml += '</ul>';

            sumBox.innerHTML = `
            <div style="border-bottom: 2px solid #000; padding-bottom: 5px; margin-bottom: 10px; text-align: left;">
                <strong>PRIMARY PROCEDURE: ${r.type.toUpperCase()}</strong>
            </div>
            ${listHtml}
            `;
        }

        // Delay print slightly to ensure image render
        setTimeout(() => {
            window.print();
        }, 500);

    },

    updateFilterOptions(cracks) {
        const select = document.getElementById('filter-type');
        const existing = ['ALL'];
        select.innerHTML = '<option value="ALL">All Types</option>';

        const types = new Set(cracks.map(c => c.category || 'General'));
        types.forEach(t => {
            const opt = document.createElement('option');
            opt.value = t;
            opt.innerText = t;
            select.appendChild(opt);
        });
    },

    filterResults() {
        if (!this.state.results) return;

        const filterVal = document.getElementById('filter-type').value;
        const filtered = filterVal === 'ALL'
            ? this.state.results
            : this.state.results.filter(c => c.category === filterVal);

        this.populateTable(filtered);
    },

    drawAnalysisVisuals(cracks) {
        const canvas = this.captureFrame(true);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        cracks.forEach(c => {
            const { x, y, w, h } = c.box;

            ctx.strokeStyle = c.severity === 'Major' || c.severity === 'Critical' ? '#ea3838' : '#00FF92';
            ctx.lineWidth = 3;
            ctx.strokeRect(x, y, w, h);

            ctx.fillStyle = c.severity === 'Major' ? 'rgba(234, 56, 56, 0.8)' : 'rgba(0, 255, 146, 0.8)';
            ctx.fillRect(x, y - 24, w, 24);

            ctx.fillStyle = '#000';
            ctx.font = 'bold 12px sans-serif';
            ctx.fillText(`${c.severity} | ${c.type.substring(0, 15)}...`, x + 5, y - 8);
        });

        this.state.capturedImage = canvas.toDataURL('image/jpeg');
        // Update the preview image with the annotated one
        const imgPreview = document.getElementById('preview-img-element');
        if (imgPreview) imgPreview.src = this.state.capturedImage;
    }
};

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    app.init();
});
