// Opciones del Menú Desplegable
const subcategories = {
    deportes: ["Campeonato Relámpago", "Torneo Oficial / Liga", "Carrera / Maratón"],
    academico: ["Inscripción a Curso/Carrera", "Seminario de Capacitación", "Acto de Graduación"],
    social: ["Reunión Comunitaria / Sindicato", "Día Festivo (Madre/Padre)", "Aniversario Institucional"]
};

// 1. CARGA INICIAL Y AUTOGUARDADO (Local Storage)
document.addEventListener("DOMContentLoaded", () => {
    loadFormData();
    
    // Escuchar cambios en todo el formulario para guardar automáticamente
    document.getElementById('mainForm').addEventListener('input', () => {
        saveFormData();
    });
});

function saveFormData() {
    const data = {
        cat: document.getElementById('category').value,
        sub: document.getElementById('subcategory').value,
        tone: document.getElementById('tone').value,
        limits: document.getElementById('limits').value,
        auth: document.getElementById('authorities').value,
        loc: document.getElementById('location').value,
        color: document.getElementById('brandColor').value,
        template: document.getElementById('pdfTemplate').value,
        wa: document.getElementById('link_wa').value,
        tk: document.getElementById('link_tk').value
    };
    localStorage.setItem('promptArchitectData', JSON.stringify(data));
}

function loadFormData() {
    const saved = localStorage.getItem('promptArchitectData');
    if (saved) {
        const data = JSON.parse(saved);
        document.getElementById('category').value = data.cat;
        updateForm(); // Actualiza los submenús y campos dinámicos
        setTimeout(() => { // Pequeño retraso para asegurar que el DOM se generó
            if(document.getElementById('subcategory')) document.getElementById('subcategory').value = data.sub;
            if(document.getElementById('tone')) document.getElementById('tone').value = data.tone;
            if(document.getElementById('limits')) document.getElementById('limits').value = data.limits;
            if(document.getElementById('authorities')) document.getElementById('authorities').value = data.auth;
            if(document.getElementById('location')) document.getElementById('location').value = data.loc;
            if(document.getElementById('brandColor')) document.getElementById('brandColor').value = data.color || '#4f46e5';
            if(document.getElementById('pdfTemplate')) document.getElementById('pdfTemplate').value = data.template || 'moderno';
            if(document.getElementById('link_wa')) document.getElementById('link_wa').value = data.wa;
            if(document.getElementById('link_tk')) document.getElementById('link_tk').value = data.tk;
        }, 100);
    }
}

// 2. SISTEMA DE NOTIFICACIONES (TOASTS)
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    const icon = type === 'success' ? '<i class="fa-solid fa-circle-check text-emerald-500"></i>' : '<i class="fa-solid fa-circle-info text-blue-500"></i>';
    
    toast.className = `toast ${type}`;
    toast.innerHTML = `${icon} ${message}`;
    container.appendChild(toast);
    
    // Forzar reflow y añadir clase para animar
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 3. FORMULARIOS DINÁMICOS CON INPUTS NATIVOS
function updateForm() {
    const cat = document.getElementById('category').value;
    const sub = document.getElementById('subcategory');
    const df = document.getElementById('dynamicFields');
    
    sub.innerHTML = '<option value="">Seleccione el tipo...</option>';
    if(cat && subcategories[cat]) {
        subcategories[cat].forEach(s => sub.innerHTML += `<option value="${s}">${s}</option>`);
    }

    let html = '';
    // IMPLEMENTACIÓN DE INPUT TYPE="DATE" y TYPE="TIME"
    if (cat === 'deportes') {
        html = `
            <div class="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                <h3 class="font-black text-blue-800 mb-4 uppercase text-xs border-b border-blue-200 pb-2"><i class="fa-solid fa-trophy mr-2"></i>Detalles Deportivos</h3>
                <div class="grid grid-cols-2 gap-4 mb-4">
                    <div><label class="text-[11px] font-bold text-slate-600 uppercase">Fecha de Inicio</label><input type="date" id="d_date" class="w-full p-2.5 mt-1 border rounded-lg text-sm"></div>
                    <div><label class="text-[11px] font-bold text-slate-600 uppercase">Hora de Convocatoria</label><input type="time" id="d_time" class="w-full p-2.5 mt-1 border rounded-lg text-sm"></div>
                </div>
                <div class="grid grid-cols-2 gap-4 mb-4">
                    <div><label class="text-[11px] font-bold text-slate-600 uppercase">Costo Inscripción (Bs.)</label><input type="number" id="d_cost" class="w-full p-2.5 mt-1 border rounded-lg text-sm"></div>
                    <div><label class="text-[11px] font-bold text-slate-600 uppercase">Garantía / Arbitraje</label><input type="text" id="d_guar" class="w-full p-2.5 mt-1 border rounded-lg text-sm"></div>
                </div>
                <div class="mb-4">
                    <label class="text-[11px] font-bold text-slate-600 uppercase">Premios Mayores</label>
                    <input type="text" id="d_awards" placeholder="Ej: 1ro Toro, 2do Oveja, 3ro Casacas" class="w-full p-2.5 mt-1 border rounded-lg text-sm bg-amber-50">
                </div>
            </div>`;
    } else if (cat === 'academico') {
        html = `
            <div class="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100">
                <h3 class="font-black text-emerald-800 mb-4 uppercase text-xs border-b border-emerald-200 pb-2"><i class="fa-solid fa-book-open mr-2"></i>Detalles Académicos</h3>
                <div class="grid grid-cols-2 gap-4 mb-4">
                    <div><label class="text-[11px] font-bold text-slate-600 uppercase">Fecha Límite</label><input type="date" id="a_date" class="w-full p-2.5 mt-1 border rounded-lg text-sm"></div>
                    <div><label class="text-[11px] font-bold text-slate-600 uppercase">Horario de Clases</label><input type="time" id="a_time" class="w-full p-2.5 mt-1 border rounded-lg text-sm"></div>
                </div>
                <div class="mb-4">
                    <label class="text-[11px] font-bold text-emerald-700 uppercase">Estructura Curricular (Ej: Hardware, Redes, Software)</label>
                    <input type="text" id="a_meth" class="w-full p-2.5 mt-1 border border-emerald-200 rounded-lg text-sm bg-white">
                </div>
                <div>
                    <label class="text-[11px] font-bold text-slate-600 uppercase">Requisitos Básicos</label>
                    <textarea id="a_req" rows="2" placeholder="Ej: Fotocopia CI, Libreta..." class="w-full p-2.5 mt-1 border rounded-lg text-sm"></textarea>
                </div>
            </div>`;
    } else if (cat === 'social') {
        html = `
            <div class="bg-rose-50/50 p-6 rounded-2xl border border-rose-100">
                <h3 class="font-black text-rose-800 mb-4 uppercase text-xs border-b border-rose-200 pb-2"><i class="fa-solid fa-users mr-2"></i>Detalles del Evento</h3>
                <div class="grid grid-cols-2 gap-4 mb-4">
                    <div><label class="text-[11px] font-bold text-slate-600 uppercase">Fecha Exacta</label><input type="date" id="s_date" class="w-full p-2.5 mt-1 border rounded-lg text-sm"></div>
                    <div><label class="text-[11px] font-bold text-slate-600 uppercase">Hora de Inicio</label><input type="time" id="s_time" class="w-full p-2.5 mt-1 border rounded-lg text-sm"></div>
                </div>
                <div class="mb-4">
                    <label class="text-[11px] font-bold text-slate-600 uppercase">Programa Especial o Agenda</label>
                    <textarea id="s_prog" rows="2" class="w-full p-2.5 mt-1 border rounded-lg text-sm"></textarea>
                </div>
            </div>`;
    }
    df.innerHTML = html;
}

// 4. GENERACIÓN DEL PROMPT Y VISTA PREVIA
function generateEverything() {
    const cat = document.getElementById('category').value;
    const sub = document.getElementById('subcategory').value;
    const tone = document.getElementById('tone').value;
    const limits = document.getElementById('limits').value;
    const auth = document.getElementById('authorities').value || "La Organización";
    const loc = document.getElementById('location').value || "Lugar por definir";
    const color = document.getElementById('brandColor').value;
    const template = document.getElementById('pdfTemplate').value;
    const wa = document.getElementById('link_wa').value;
    const tk = document.getElementById('link_tk').value;

    if(!cat || !sub) return showToast("Falta Categoría o Tipo", "info");

    let detStr = "", htmlDet = "";
    
    // Extracción segura de datos dinámicos
    if(cat === 'deportes'){
        const d_date = document.getElementById('d_date')?.value || "-";
        const d_time = document.getElementById('d_time')?.value || "-";
        const cost = document.getElementById('d_cost')?.value || "0";
        const guar = document.getElementById('d_guar')?.value || "-";
        const aw = document.getElementById('d_awards')?.value || "-";
        
        detStr = `Fecha: ${d_date}. Hora: ${d_time}. Inscripción: ${cost} Bs. Garantía: ${guar}. Premios: ${aw}.`;
        htmlDet = `<p><strong>FECHA Y HORA:</strong> ${d_date} | ${d_time}</p>
                   <p><strong>INSCRIPCIÓN:</strong> ${cost} Bs. (Garantía: ${guar})</p>
                   <p class="mt-2 p-2 bg-white rounded border font-bold text-sm">🏆 PREMIOS: ${aw}</p>`;
    } else if(cat === 'academico'){
        const a_date = document.getElementById('a_date')?.value || "-";
        const a_time = document.getElementById('a_time')?.value || "-";
        const m = document.getElementById('a_meth')?.value || "-";
        const req = document.getElementById('a_req')?.value || "-";
        
        detStr = `Fecha Límite: ${a_date}. Horario: ${a_time}. Contenido: ${m}. Requisitos: ${req}.`;
        htmlDet = `<p><strong>HORARIO:</strong> ${a_time} (Cierre: ${a_date})</p>
                   <p class="mt-2 text-sm"><strong>MÓDULOS/CONTENIDO:</strong> ${m}</p>
                   <p class="mt-2 text-sm bg-white p-2 border rounded"><strong>REQUISITOS:</strong> ${req}</p>`;
    } else if(cat === 'social'){
        const s_date = document.getElementById('s_date')?.value || "-";
        const s_time = document.getElementById('s_time')?.value || "-";
        const p = document.getElementById('s_prog')?.value || "-";
        
        detStr = `Fecha: ${s_date}. Hora: ${s_time}. Programa: ${p}.`;
        htmlDet = `<p><strong>CUÁNDO:</strong> ${s_date} a horas ${s_time}</p>
                   <p class="mt-2 text-sm bg-white p-2 border rounded"><strong>PROGRAMA:</strong><br>${p.replace(/\n/g, '<br>')}</p>`;
    }

    // Tono y Cupos
    let extraParams = `TONO DE REDACCIÓN: ${tone}. `;
    if(limits) extraParams += `¡ADVERTENCIA DE CUPOS!: Solo existen ${limits} plazas/cupos disponibles. Enfatiza esto.`;

    // Enlaces
    let linksText = "";
    if(wa || tk) {
        linksText = "\n\nENLACES (OBLIGATORIOS AL FINAL):";
        if(wa) linksText += `\n- WhatsApp: ${wa}`;
        if(tk) linksText += `\n- TikTok: ${tk}`;
    }

    const formatSelected = document.querySelector('input[name="ai_format"]:checked').value;
    let formatInstruction = "";
    
    if(formatSelected === "whatsapp") formatInstruction = "Redacta un MENSAJE PARA WHATSAPP. Usa listas, emojis y destaca datos con negritas. Incluye un Call To Action.";
    else if(formatSelected === "documento") formatInstruction = "Redacta el TEXTO FORMAL PARA PDF/AFICHE. Jerárquico, sin emojis excesivos, ideal para imprenta.";
    else if(formatSelected === "video") formatInstruction = "Escribe un GUION PARA TIKTOK/REELS (30 seg). Muy dinámico, incluye notas visuales entre corchetes [].";
    else if(formatSelected === "imagen") formatInstruction = "Escribe un PROMPT EN INGLÉS PARA DALL-E 3 para crear una imagen fotorrealista de fondo sin texto.";

    const finalPrompt = `Actúa como Publicista Experto. TAREA: Generar contenido basado en estos datos.

📌 EVENTO: ${sub}
📌 ORGANIZA: ${auth}
📌 LUGAR: ${loc}
📌 TÉCNICOS: ${detStr}
📌 ${extraParams}${linksText}

INSTRUCCIÓN: ${formatInstruction}`;

    document.getElementById('promptOutput').innerText = finalPrompt;
    showToast("Prompt generado exitosamente", "success");

    // RENDERIZAR VISTA PREVIA (Aplicando Plantillas y Color)
    const previewBox = document.getElementById('pdf-preview');
    
    // Clases según plantilla
    let tClass = "";
    let titleClass = "font-black uppercase";
    if(template === 'moderno') { tClass = "bg-white border-l-8 rounded-xl shadow-lg"; }
    else if(template === 'academico') { tClass = "bg-slate-50 border-t-8 border-b-8 rounded-none"; titleClass = "font-bold tracking-widest uppercase"; }
    else if(template === 'elegante') { tClass = "bg-[#faf9f6] border border-double border-8 rounded-sm"; titleClass = "pdf-title-elegante uppercase tracking-widest"; }

    previewBox.className = `p-8 min-h-[400px] flex flex-col justify-center text-slate-800 ${tClass}`;
    previewBox.style.borderColor = color;

    previewBox.innerHTML = `
        <div style="color: ${color};" class="text-center mb-6">
            <i class="fa-solid fa-star text-3xl mb-2 opacity-50"></i>
            <p class="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-2">Convoca / Organiza: ${auth}</p>
            <h1 class="${titleClass} text-3xl leading-tight mb-4">${sub}</h1>
        </div>
        
        <div class="text-left bg-black/5 p-5 rounded border border-black/10 mb-6 text-sm">
            ${htmlDet}
        </div>
        
        <div class="text-center">
            <p class="font-bold text-sm mb-2"><i class="fa-solid fa-location-dot mr-2" style="color:${color}"></i>${loc}</p>
            ${wa ? `<p class="text-xs font-bold mt-2">WhatsApp: ${wa}</p>` : ''}
        </div>
    `;
}

// 5. UTILIDADES (Copiar y PDF)
function copyPrompt() {
    const txt = document.getElementById('promptOutput').innerText;
    if(txt.includes("Esperando")) return showToast("Nada que copiar", "info");
    
    navigator.clipboard.writeText(txt).then(() => {
        showToast("¡Copiado al portapapeles!", "success");
    });
}

function openAI(ai) {
    copyPrompt();
    setTimeout(() => {
        window.open(ai === 'gemini' ? 'https://gemini.google.com/' : 'https://chatgpt.com/', '_blank');
    }, 500);
}

// Exportación a PDF Real
function downloadPDF() {
    const element = document.getElementById('pdf-export-area');
    if(element.innerText.includes("Llena el formulario")) return showToast("Genera el diseño primero", "info");
    
    const opt = {
        margin:       0.5,
        filename:     'Convocatoria_Evento.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    
    showToast("Generando PDF...", "info");
    html2pdf().set(opt).from(element).save().then(() => {
        showToast("¡PDF Descargado!", "success");
    });
}