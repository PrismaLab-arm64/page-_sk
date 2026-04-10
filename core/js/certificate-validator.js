/**
 * SK SOLUCIONES - HYBRID CERTIFICATE ENGINE V1.3
 * Dynamically parses the '.csv' file for real-time updates while maintaining 
 * an internal fallback database for 100% availability.
 */
document.addEventListener('DOMContentLoaded', () => {
    const certInput = document.getElementById('cert-hash-input');
    const certBtn = document.getElementById('cert-verify-btn');
    const resultContainer = document.getElementById('cert-result-display');
    
    const CSV_PATH = 'core/data/Codigos-HASH-MD5-Capacitaciones.csv';

    // DATABASE DE RESPALDO (Uso en local o si falla el CSV)
    const backupDatabase = [
        ["e4db4d990d1496cd3bd583562c305c67", "CLAUDIA LORENA MUÑOZ MORALES", "1122117802", "TALLER, FORMACIÓN INTEGRAL DE SEGURIDAD VIAL Y RESPUESTA OPERATIVA PARA AGENTES DE TRÁNSITO", "15 al 19/12/2025"],
        ["8ac51f58082f4d979182c91556678a00", "ANGIE LIZETH PINILLOS SANTAMARÍA", "1122145593", "TALLER, FORMACIÓN INTEGRAL DE SEGURIDAD VIAL Y RESPUESTA OPERATIVA PARA AGENTES DE TRÁNSITO", "15 al 19/12/2025"],
        ["e536d38bf1d1ebad9579c414c556bf57", "WENDY TATIANA BRAVO BORJA", "1122132329", "TALLER, FORMACIÓN INTEGRAL DE SEGURIDAD VIAL Y RESPUESTA OPERATIVA PARA AGENTES DE TRÁNSITO", "15 al 19/12/2025"]
    ];

    if (!certBtn || !certInput) return;

    certBtn.addEventListener('click', async () => {
        const hash = certInput.value.trim().toLowerCase();
        if (hash.length < 10) {
            showResult('SISTEMA: CÓDIGO INVÁLIDO O MUY CORTO.', 'error');
            return;
        }

        // 🟢 PASO 1: Intentar lectura dinámica del CSV
        let currentDB = backupDatabase;
        try {
            const response = await fetch(CSV_PATH);
            if (response.ok) {
                const text = await response.text();
                currentDB = parseCSV(text);
                console.log("Sistema: Base de datos dinámica sincronizada (.csv)");
            }
        } catch (e) {
            console.warn("Sistema: Fallo de conexión con CSV. Usando base de datos interna de respaldo.");
        }

        // 🟠 PASO 2: Búsqueda del HASH
        const found = currentDB.find(row => row[0] && row[0].trim().toLowerCase() === hash);

        if (found) {
            const owner = found[1];
            const id = found[2];
            const course = found[3];
            const date = found[5] || found[4] || 'N/A'; // Lógica para saltar columna de ubicación si existe

            const maskedID = id.length > 6 
                ? id.substring(0, 3) + '*****' + id.substring(id.length - 3)
                : '***' + id.substring(id.length - 2);

            const htmlResult = `
                <div class="cert-success-card animate-in">
                    <i class="fa-solid fa-circle-check" style="color:#00ff88; font-size:2rem; margin-bottom:15px; display:block;"></i>
                    <h4 style="color:#00ff88; margin-bottom:5px; font-weight:900;">CERTIFICADO AUTÉNTICO VERIFICADO</h4>
                    <div style="text-align:left; margin-top:20px; border-top:1px solid rgba(255,255,255,0.1); padding-top:20px;">
                        <p style="margin-bottom:10px;"><strong style="color:var(--primary);">ESTUDIANTE:</strong> ${owner}</p>
                        <p style="margin-bottom:10px;"><strong style="color:var(--primary);">DOCUMENTO VERIFICADO:</strong> ${maskedID}</p>
                        <p style="margin-bottom:10px;"><strong style="color:var(--primary);">PROGRAMA APROBADO:</strong> ${course}</p>
                        <p style="margin-bottom:0;"><strong style="color:var(--primary);">FECHA DE EMISIÓN:</strong> ${date}</p>
                    </div>
                </div>
            `;
            showResult(htmlResult, 'success');
        } else {
            showResult('REGISTRO NO ENCONTRADO: El código no coincide con nuestra base de datos sincronizada.', 'error');
        }
    });

    /**
     * Motor de parseo CSV avanzado que maneja comas dentro de comillas
     */
    function parseCSV(text) {
        const lines = text.split(/\r?\n/).filter(line => line.trim().length > 0);
        // Saltamos la cabecera (primera línea)
        const dataLines = lines.slice(1);
        
        return dataLines.map(line => {
            const result = [];
            let current = '';
            let inQuotes = false;
            
            for (let char of line) {
                if (char === '"') inQuotes = !inQuotes;
                else if (char === ',' && !inQuotes) {
                    result.push(current);
                    current = '';
                } else {
                    current += char;
                }
            }
            result.push(current);
            return result;
        });
    }

    function showResult(content, type) {
        resultContainer.innerHTML = content;
        resultContainer.className = `cert-result-wrap ${type}`;
        resultContainer.style.display = 'block';
    }
});
