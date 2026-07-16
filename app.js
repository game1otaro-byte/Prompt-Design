// Factory Slide Deck Prompt Generator - State Management and Logic

// 1. Initial Styles Presets (with their descriptions for prompt generation)
const IMAGE_STYLES = {
  "infographic": {
    name: "Infographic (อินโฟกราฟิกแบบอธิบายขั้นตอน)",
    prompt: "Clean infographic layout, step-by-step vector graphics, instructional diagrams, clear visual hierarchy, labeling annotations, professional presentation slide, clean sans-serif typography"
  },
  "isometric": {
    name: "Isometric Industrial Illustration (ภาพวาดโรงงานแบบ 3 มิติไอโซเมตริก)",
    prompt: "Industrial isometric illustration, 3D orthographic projection style vector art, detailed machinery assets, neat layout, technical perspective, soft industrial lighting, clean vector icons"
  },
  "flat_vector": {
    name: "Minimalist Flat Vector (เวกเตอร์เรียบง่ายทันสมัย)",
    prompt: "Minimalist flat vector graphic design, clean solid shapes, corporate aesthetic, SVG style illustration, simplified elements, clear conceptual symbols, no complex gradients"
  },
  "clay_3d": {
    name: "3D Clay Character / Toy Style (ตัวละคร 3 มิติสไตล์ดินน้ำมัน)",
    prompt: "3D clay render style, cute chunky characters, plastic-like and clay model appearance, soft ambient occlusion, bright clean studio lighting, high-quality modern visual asset"
  },
  "blueprint": {
    name: "Technical Blueprint / Schematic (ภาพลายเส้นพิมพ์เขียว)",
    prompt: "Technical blueprint schematic, white CAD vector line art on technical blue grid background, architectural drafting style, clean labels, engineering diagram, precise machinery drawing"
  },
  "photo": {
    name: "Professional Workplace Photo (ภาพถ่ายสถานที่ทำงานจริง)",
    prompt: "Realistic high-resolution corporate photograph, modern clean factory environment, professional staff in safety gear, action shot, bright commercial lighting, wide angle lens"
  },
  "comic": {
    name: "Retro Comic / Instruction Guide (การ์ตูนช่องแบบคู่มือวินเทจ)",
    prompt: "Retro comic book style instruction manual, vintage illustration, hand-drawn black ink outlines, halftone patterns, clear sequential frame panel layout, classic guidebook style"
  }
};

// 2. Factory Quick Tags (English values with Thai labels for the buttons)
const FACTORY_QUICK_TAGS = [
  { label: "👷‍♂️ คนขับ/พนักงาน", value: "factory worker in uniform" },
  { label: "🦺 เสื้อกั๊กสะท้อนแสง", value: "neon safety vest" },
  { label: "🪖 หมวกนิรภัย", value: "safety hard hat" },
  { label: "🽹 แว่นเซฟตี้", value: "safety goggles" },
  { label: "🚜 รถโฟล์คลิฟท์", value: "forklift truck" },
  { label: "⚙️ เครื่องจักร", value: "factory machinery" },
  { label: "⚠️ ป้ายเตือน", value: "hazard warning sign" },
  { label: "📦 กล่องสินค้า", value: "cardboard boxes" },
  { label: "📥 สายพาน", value: "assembly line conveyor belt" },
  { label: "📋 สมุดบันทึก", value: "clipboard report" },
  { label: "🧯 ถังดับเพลิง", value: "fire extinguisher" },
  { label: "⚡ ตู้ควบคุมไฟฟ้า", value: "electrical control cabinet" },
  { label: "🛑 ปุ่มหยุดฉุกเฉิน", value: "red emergency stop button" },
  { label: "🏥 อุปกรณ์ปฐมพยาบาล", value: "first aid kit" },
  { label: "🧤 ถุงมือนิรภัย", value: "protective gloves" }
];

// 3. Theme Presets (Colors)
const THEME_PRESETS = {
  "safety": {
    name: "Safety First (เหลือง-ดำ)",
    bg: "#1e1e1e",
    content: "Yellow, Black, White, Orange"
  },
  "tech": {
    name: "Modern Tech (น้ำเงิน-เทา)",
    bg: "#0b132b",
    content: "Electric Blue, Slate Gray, Cool White, Teal"
  },
  "eco": {
    name: "Eco Factory (เขียว-เทา)",
    bg: "#112211",
    content: "Mint Green, Deep Emerald, Gray, White"
  },
  "chemical": {
    name: "Chemical Warning (ส้ม-ดำ)",
    bg: "#1a1310",
    content: "Industrial Orange, Charcoal, Signal Red, White"
  },
  "corporate": {
    name: "Corporate (กรมท่า-ทอง)",
    bg: "#0a192f",
    content: "Deep Navy Blue, Gold Accent, Light Silver, White"
  }
};

// 4. Global State
let slidesData = [
  { content: "", visuals: "", minimalText: true } // slide 1 default
];
let customStyles = {};

// Theme Management
let currentTheme = localStorage.getItem("app-theme") || "light";
document.documentElement.setAttribute('data-theme', currentTheme);

// 5. Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  initStylesDropdown();
  initThemePresets();
  renderSlides();
  setupEventListeners();
  updateThemeIcon();
});

// Render the select options for image styles
function initStylesDropdown() {
  const select = document.getElementById("image-type");
  if (!select) return;
  
  // Clear select options (except placeholder if any)
  select.innerHTML = "";
  
  // Add base styles
  Object.keys(IMAGE_STYLES).forEach(key => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = IMAGE_STYLES[key].name;
    select.appendChild(option);
  });
  
  // Add custom styles
  Object.keys(customStyles).forEach(key => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = customStyles[key].name;
    select.appendChild(option);
  });
}

// Render theme preset buttons
function initThemePresets() {
  const container = document.getElementById("theme-presets");
  if (!container) return;
  
  container.innerHTML = "";
  
  Object.keys(THEME_PRESETS).forEach(key => {
    const theme = THEME_PRESETS[key];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme-chip";
    button.setAttribute("data-theme-key", key);
    
    // Draw visual representation (color dots)
    let dotColors = [];
    if (key === "safety") dotColors = ["#f59e0b", "#1a1a1a", "#ffffff"];
    else if (key === "tech") dotColors = ["#3b82f6", "#64748b", "#ffffff"];
    else if (key === "eco") dotColors = ["#10b981", "#1e293b", "#ffffff"];
    else if (key === "chemical") dotColors = ["#f97316", "#1e1e1e", "#ffffff"];
    else if (key === "corporate") dotColors = ["#0f172a", "#d97706", "#ffffff"];
    
    const dotsHtml = dotColors.map(c => `<span class="dot" style="background-color: ${c}"></span>`).join("");
    
    button.innerHTML = `
      <div class="color-dots">${dotsHtml}</div>
      <span>${theme.name}</span>
    `;
    
    button.addEventListener("click", () => applyThemePreset(key));
    container.appendChild(button);
  });
}

// Apply Selected Theme to Form inputs
function applyThemePreset(key) {
  const theme = THEME_PRESETS[key];
  if (!theme) return;
  
  const bgInput = document.getElementById("bg-color");
  const contentInput = document.getElementById("content-colors");
  
  if (bgInput) {
    bgInput.value = theme.bg;
    // Trigger input event to update visual preview if any
    bgInput.dispatchEvent(new Event('input'));
  }
  if (contentInput) contentInput.value = theme.content;
  
  showToast(`นำเข้าชุดสี "${theme.name}" เรียบร้อยแล้ว`);
}

// Render dynamic slide fields based on slidesData array length
function renderSlides() {
  const container = document.getElementById("slides-container");
  if (!container) return;
  
  container.innerHTML = "";
  
  slidesData.forEach((slide, index) => {
    const slideCard = document.createElement("div");
    slideCard.className = "slide-card";
    slideCard.dataset.index = index;
    
    // Render slide card header
    const header = document.createElement("div");
    header.className = "slide-header";
    header.innerHTML = `
      <div class="slide-title">
        <span class="slide-number">${index + 1}</span>
        <span>หน้าสไลด์คู่มือที่ ${index + 1}</span>
      </div>
      ${slidesData.length > 1 ? `
        <button type="button" class="btn btn-danger btn-sm" onclick="removeSlide(${index})" title="ลบหน้านี้">
          ลบหน้านี้
        </button>
      ` : ""}
    `;
    slideCard.appendChild(header);
    
    // Render text fields (Content)
    const contentGroup = document.createElement("div");
    contentGroup.className = "form-group";
    contentGroup.innerHTML = `
      <label>ข้อความหรือคำอธิบายที่จะแสดงบนสไลด์ (Slide Text)</label>
      <textarea rows="2" class="slide-content-input" placeholder="ตัวอย่าง: ขั้นตอนที่ 1: ตรวจสอบระดับน้ำมันหล่อลื่นของตัวเครื่องก่อนเริ่มกดปุ่มเดินเครื่องจักร..." data-index="${index}">${slide.content}</textarea>
    `;
    slideCard.appendChild(contentGroup);
    
    // Render visual elements input (images wanted)
    const visualGroup = document.createElement("div");
    visualGroup.className = "form-group";
    
    // Build quick tags HTML
    const tagsHtml = FACTORY_QUICK_TAGS.map(tag => `
      <span class="tag-badge" data-value="${tag.value}" data-index="${index}">${tag.label}</span>
    `).join("");
    
    visualGroup.innerHTML = `
      <label>สิ่งของ/ภาพประกอบที่อยากให้แสดงในหน้านี้ (คั่นด้วยเครื่องหมายจุลภาค ",")</label>
      <input type="text" class="slide-visuals-input" placeholder="ตัวอย่าง: คน, สมุดโน้ต, โรงงาน, รถโฟล์คลิฟท์..." value="${slide.visuals}" data-index="${index}">
      <div class="quick-tags-title">กดแทรกคำศัพท์ยอดนิยม:</div>
      <div class="quick-tags-wrapper">${tagsHtml}</div>
    `;
    slideCard.appendChild(visualGroup);
    
    // Render minimal text switch
    const switchGroup = document.createElement("div");
    switchGroup.className = "switch-control";
    switchGroup.innerHTML = `
      <div class="switch-label-group">
        <span class="switch-label-title">เน้นภาพสื่อความหมาย (Visual-first / Minimal Text)</span>
        <span class="switch-label-desc">ลดปริมาณข้อความลงเพื่อจัดหน้าเน้นไอคอนและภาพประกอบให้เข้าใจทันที</span>
      </div>
      <label class="switch">
        <input type="checkbox" class="slide-minimal-input" data-index="${index}" ${slide.minimalText ? "checked" : ""}>
        <span class="slider"></span>
      </label>
    `;
    slideCard.appendChild(switchGroup);
    
    container.appendChild(slideCard);
  });
  
  // Attach dynamic events for newly rendered slide elements
  attachSlideInputListeners();
}

// Remove single slide
window.removeSlide = function(index) {
  if (slidesData.length <= 1) return;
  slidesData.splice(index, 1);
  
  // Update number input
  const numInput = document.getElementById("slide-count");
  if (numInput) numInput.value = slidesData.length;
  
  renderSlides();
  showToast("ลบหน้าสไลด์เรียบร้อยแล้ว");
};

// Bind dynamic slide inputs to slidesData state
function attachSlideInputListeners() {
  // Content Change
  document.querySelectorAll(".slide-content-input").forEach(textarea => {
    textarea.addEventListener("input", (e) => {
      const idx = parseInt(e.target.dataset.index);
      slidesData[idx].content = e.target.value;
    });
  });
  
  // Visual elements Change
  document.querySelectorAll(".slide-visuals-input").forEach(input => {
    input.addEventListener("input", (e) => {
      const idx = parseInt(e.target.dataset.index);
      slidesData[idx].visuals = e.target.value;
    });
  });
  
  // Minimal text change
  document.querySelectorAll(".slide-minimal-input").forEach(checkbox => {
    checkbox.addEventListener("change", (e) => {
      const idx = parseInt(e.target.dataset.index);
      slidesData[idx].minimalText = e.target.checked;
    });
  });
  
  // Tag badges click
  document.querySelectorAll(".tag-badge").forEach(badge => {
    badge.addEventListener("click", (e) => {
      const idx = parseInt(e.target.dataset.index);
      const tagValue = e.target.dataset.value;
      const input = document.querySelector(`.slide-visuals-input[data-index="${idx}"]`);
      if (input) {
        let currentValue = input.value.trim();
        if (currentValue === "") {
          input.value = tagValue;
        } else {
          // Check if already contains to avoid duplicate
          const items = currentValue.split(",").map(i => i.trim().toLowerCase());
          if (!items.includes(tagValue.toLowerCase())) {
            input.value = currentValue + ", " + tagValue;
          }
        }
        // Save to state
        slidesData[idx].visuals = input.value;
        // Visual animation highlight
        e.target.style.transform = "scale(0.95)";
        setTimeout(() => e.target.style.transform = "none", 100);
      }
    });
  });
}

// 6. Event Listeners Setup
function setupEventListeners() {
  // Theme Toggle
  const themeToggleBtn = document.getElementById("theme-toggle");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      currentTheme = currentTheme === "light" ? "dark" : "light";
      document.documentElement.setAttribute('data-theme', currentTheme);
      localStorage.setItem("app-theme", currentTheme);
      updateThemeIcon();
    });
  }

  // Number of slides changes
  const slideCountInput = document.getElementById("slide-count");
  if (slideCountInput) {
    slideCountInput.addEventListener("change", (e) => {
      let count = parseInt(e.target.value);
      if (isNaN(count) || count < 1) {
        count = 1;
        e.target.value = 1;
      }
      adjustSlideCount(count);
    });
  }
  
  // Add style button modal handlers
  const addStyleBtn = document.getElementById("add-style-btn");
  const modalOverlay = document.getElementById("modal-overlay");
  const modalCancel = document.getElementById("modal-cancel");
  const modalSave = document.getElementById("modal-save");
  const customStyleName = document.getElementById("custom-style-name");
  const customStylePrompt = document.getElementById("custom-style-prompt");
  
  if (addStyleBtn && modalOverlay) {
    addStyleBtn.addEventListener("click", () => {
      modalOverlay.classList.add("active");
      customStyleName.value = "";
      customStylePrompt.value = "";
      customStyleName.focus();
    });
  }
  
  if (modalOverlay) {
    // Click overlay to close
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove("active");
      }
    });
  }
  
  if (modalCancel) {
    modalCancel.addEventListener("click", () => {
      modalOverlay.classList.remove("active");
    });
  }
  
  if (modalSave) {
    modalSave.addEventListener("click", () => {
      const name = customStyleName.value.trim();
      const prompt = customStylePrompt.value.trim();
      
      if (!name || !prompt) {
        alert("กรุณากรอกชื่อสไตล์และรายละเอียดคำสั่งด้วยครับ");
        return;
      }
      
      const key = "custom_" + Date.now();
      customStyles[key] = { name: `${name} (ผู้ใช้เพิ่มเอง)`, prompt: prompt };
      
      // Update dropdown and select the newly added style
      initStylesDropdown();
      const select = document.getElementById("image-type");
      if (select) {
        select.value = key;
      }
      
      modalOverlay.classList.remove("active");
      showToast(`เพิ่มสไตล์ภาพ "${name}" สำเร็จ`);
    });
  }
  
  // Tab Navigation in Output Panel
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const targetId = tab.dataset.target;
      document.querySelectorAll(".tab-content").forEach(tc => tc.classList.remove("active"));
      
      const targetContent = document.getElementById(targetId);
      if (targetContent) targetContent.classList.add("active");
    });
  });
  
  // Gen Prompt Trigger
  const genBtn = document.getElementById("btn-gen");
  if (genBtn) {
    genBtn.addEventListener("click", () => {
      generatePrompts();
    });
  }
  
  // Export configuration
  const exportBtn = document.getElementById("btn-export");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      exportConfiguration();
    });
  }
  
  // Import configuration trigger
  const importFile = document.getElementById("import-file");
  if (importFile) {
    importFile.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        importConfiguration(file);
      }
    });
  }
  
  // Global Copy buttons
  const copyMasterBtn = document.getElementById("copy-master-btn");
  if (copyMasterBtn) {
    copyMasterBtn.addEventListener("click", () => {
      copyToClipboard("master-prompt-text", "คัดลอก Master Prompt สำหรับ AI เขียนสไลด์แล้ว!");
    });
  }
  
  const copyVisualsBtn = document.getElementById("copy-visuals-btn");
  if (copyVisualsBtn) {
    copyVisualsBtn.addEventListener("click", () => {
      copyAllVisualPrompts();
    });
  }
}

// Update Theme Icons based on state
function updateThemeIcon() {
  const sunIcon = document.getElementById("theme-icon-sun");
  const moonIcon = document.getElementById("theme-icon-moon");
  if (sunIcon && moonIcon) {
    if (currentTheme === "dark") {
      sunIcon.style.display = "inline-block";
      moonIcon.style.display = "none";
    } else {
      sunIcon.style.display = "none";
      moonIcon.style.display = "inline-block";
    }
  }
}

// Adjust state size without losing existing page state data
function adjustSlideCount(count) {
  const currentLength = slidesData.length;
  if (count > currentLength) {
    // Add new empty slides
    for (let i = currentLength; i < count; i++) {
      slidesData.push({ content: "", visuals: "", minimalText: true });
    }
  } else if (count < currentLength) {
    // Truncate list
    slidesData.splice(count);
  }
  renderSlides();
}

// Generate the output prompt texts
function generatePrompts() {
  const title = document.getElementById("title").value.trim() || "คู่มือการสอนงานในโรงงาน (Factory Safety Manual)";
  const imageStyleKey = document.getElementById("image-type").value;
  const orientation = document.querySelector('input[name="orientation"]:checked').value;
  const bgColor = document.getElementById("bg-color").value.trim() || "White / Light Gray";
  const contentColors = document.getElementById("content-colors").value.trim() || "Neutral colors";
  
  // Get prompt description from style definitions
  let imageStyleDetails = "";
  if (IMAGE_STYLES[imageStyleKey]) {
    imageStyleDetails = IMAGE_STYLES[imageStyleKey].prompt;
  } else if (customStyles[imageStyleKey]) {
    imageStyleDetails = customStyles[imageStyleKey].prompt;
  } else {
    imageStyleDetails = "Infographic presentation design";
  }
  
  // Aspect ratios translation
  const midjourneyAr = orientation === "landscape" ? "16:9" : "9:16";
  const aspectText = orientation === "landscape" ? "landscape aspect ratio, wide view" : "portrait aspect ratio, vertical view";
  
  // Master LLM Prompt compilation (Markdown style instruction)
  let masterPrompt = `You are a professional training content engineer and slide deck architect.
I am building a training slide deck manual for factory workers and operators.
Please write the complete, detailed script, slide text layout, and structural suggestions based on the following requirements:

---
## Project Specifications
- **Title / Subject:** ${title}
- **Number of Pages:** ${slidesData.length}
- **Layout Theme & Colors:** Background is ${bgColor}, Content theme palette incorporates: [${contentColors}]
- **Style Concept:** ${IMAGE_STYLES[imageStyleKey]?.name || "Custom Style"}

## Target Structure & Content per Slide:
`;

  slidesData.forEach((slide, idx) => {
    masterPrompt += `
### Slide ${idx + 1}:
- **Draft Reference content:** ${slide.content || "(Not specified, please write suitable instruction content based on the project title)"}
- **Visual element focus in slide:** ${slide.visuals || "General industrial factory layout"}
- **Design Layout Directive:** ${slide.minimalText ? "Minimal text - keep slide text bullet points concise (max 3 short bullet points), prioritize bold visual hierarchy, use diagrams & numbered instructions." : "Normal layout - include structured steps, key safety labels, and brief paragraph explanations."}
`;
  });

  masterPrompt += `
---
## Execution Output Format:
For each slide page (1 to ${slidesData.length}), please output:
1. **Slide Header:** A concise, punchy title.
2. **Main Slide Text:** Clear, bulleted, easy-to-read instructions in Thai (suitable for factory operators, using clear and professional terms).
3. **Presenter Script / Notes:** Detailed explanation for the instructor to speak (in Thai).
4. **Visual Layout Advice:** Suggest how the visual components, tables, or diagrams should be positioned relative to the generated graphics.
`;

  // Render Master Prompt in UI
  const masterBox = document.getElementById("master-prompt-text");
  if (masterBox) {
    masterBox.textContent = masterPrompt;
  }
  
  // Visual Prompts Slide-by-slide compilation (Midjourney / DALL-E 3 optimized)
  const visualPromptsContainer = document.getElementById("visual-prompts-list");
  if (visualPromptsContainer) {
    visualPromptsContainer.innerHTML = "";
    
    slidesData.forEach((slide, idx) => {
      // Compose Slide Image Prompt
      const slideNum = idx + 1;
      const visualsText = slide.visuals ? slide.visuals : `factory equipment scene representing "${slide.content.slice(0, 40) || title}"`;
      
      const textDirective = slide.minimalText 
        ? "visual-first layout, minimal text labels, clear graphics, user guide layout, clean icons, no chaotic typography" 
        : "annotated diagrams, educational layout, visual guide, clean warning text labels, informative infographic indicators";
      
      // Prompt DALL-E 3 / Midjourney version
      const dallEPrompt = `${imageStyleDetails}, showing ${visualsText}, ${textDirective}, using a color palette of [${contentColors}], set against a solid [${bgColor}] background. Clean design, ${aspectText}, high contrast, vectors for factory instruction guide --ar ${midjourneyAr}`;
      
      const midjourneyPrompt = `${imageStyleDetails}, ${visualsText}, ${textDirective}, [${contentColors}] color palette, [${bgColor}] background, clean presentation layout, ${aspectText} --ar ${midjourneyAr} --v 6.0`;
      
      // Render slide prompt box in list
      const promptBox = document.createElement("div");
      promptBox.className = "prompt-box";
      promptBox.innerHTML = `
        <div class="prompt-box-header">
          <div class="prompt-box-title">Slide ${slideNum} Visual Prompt (ภาพประกอบหน้า ${slideNum})</div>
          <div class="prompt-box-actions">
            <button type="button" class="btn btn-secondary btn-sm" onclick="copyIndividualPrompt(${idx}, 'dalle')">Copy DALL-E 3</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="copyIndividualPrompt(${idx}, 'mj')">Copy Midjourney</button>
          </div>
        </div>
        <div class="prompt-box-body">
          <div style="margin-bottom: 10px;">
            <label style="font-size: 11px; margin-bottom: 2px; color: var(--text-muted)">DALL-E 3 / Bing Image Creator Prompt:</label>
            <div class="prompt-text" id="prompt-dalle-${idx}">${dallEPrompt}</div>
          </div>
          <div>
            <label style="font-size: 11px; margin-bottom: 2px; color: var(--text-muted)">Midjourney v6 Prompt:</label>
            <div class="prompt-text" id="prompt-mj-${idx}">${midjourneyPrompt}</div>
          </div>
        </div>
      `;
      visualPromptsContainer.appendChild(promptBox);
    });
  }
  
  // Show output card details and scroll
  const placeholder = document.getElementById("empty-output");
  const results = document.getElementById("output-results");
  if (placeholder) placeholder.style.display = "none";
  if (results) results.style.display = "block";
  
  showToast("สร้าง Prompt สมบูรณ์แบบเรียบร้อยแล้ว!");
  
  // Smooth scroll to output card on mobile/tablets
  document.querySelector(".output-card").scrollIntoView({ behavior: 'smooth' });
}

// Copy content of an element to clipboard
function copyToClipboard(elementId, successMsg) {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  const text = element.textContent || element.value;
  navigator.clipboard.writeText(text).then(() => {
    showToast(successMsg || "คัดลอกลงบอร์ดคลิปบอร์ดแล้ว!");
  }).catch(err => {
    alert("ไม่สามารถคัดลอกข้อความได้: " + err);
  });
}

// Copy individual slide prompt
window.copyIndividualPrompt = function(index, type) {
  const elementId = `prompt-${type}-${index}`;
  const aiName = type === "dalle" ? "DALL-E 3" : "Midjourney";
  copyToClipboard(elementId, `คัดลอก Prompt สำหรับ ${aiName} หน้าที่ ${index + 1} แล้ว!`);
};

// Copy all visual prompts combined
function copyAllVisualPrompts() {
  let allPrompts = "";
  slidesData.forEach((slide, idx) => {
    const mjPrompt = document.getElementById(`prompt-mj-${idx}`)?.textContent;
    if (mjPrompt) {
      allPrompts += `--- Slide ${idx + 1} Midjourney Prompt ---\n${mjPrompt}\n\n`;
    }
  });
  
  if (allPrompts === "") {
    showToast("ไม่มี Prompt ภาพประกอบให้คัดลอก");
    return;
  }
  
  navigator.clipboard.writeText(allPrompts).then(() => {
    showToast("คัดลอก Prompt ภาพประกอบของทุกหน้าเรียบร้อยแล้ว!");
  }).catch(err => {
    alert("คัดลอกล้มเหลว: " + err);
  });
}

// Toast notification trigger
function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-check-circle" style="color: var(--success)"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Remove toast after animation completes
  setTimeout(() => {
    toast.style.animation = "fadeIn 0.3s reverse forwards";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// Export form configs to local JSON file
function exportConfiguration() {
  const title = document.getElementById("title").value.trim() || "factory-manual";
  const imageStyle = document.getElementById("image-type").value;
  const orientation = document.querySelector('input[name="orientation"]:checked').value;
  const bgColor = document.getElementById("bg-color").value.trim();
  const contentColors = document.getElementById("content-colors").value.trim();
  
  const data = {
    title: title,
    imageStyle: imageStyle,
    orientation: orientation,
    bgColor: bgColor,
    contentColors: contentColors,
    slides: slidesData,
    customStyles: customStyles
  };
  
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  // Clean filename
  const filename = title.toLowerCase().replace(/[^a-z0-9ก-๙]/g, "-") + "-prompt-config.json";
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  
  showToast("ดาวน์โหลดข้อมูลการตั้งค่าสำเร็จ!");
}

// Import JSON file to restore configurations
function importConfiguration(file) {
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      
      // Update basic fields
      if (data.title) document.getElementById("title").value = data.title;
      if (data.bgColor) document.getElementById("bg-color").value = data.bgColor;
      if (data.contentColors) document.getElementById("content-colors").value = data.contentColors;
      
      // Update custom styles if imported
      if (data.customStyles) {
        customStyles = { ...customStyles, ...data.customStyles };
        initStylesDropdown();
      }
      
      if (data.imageStyle) {
        const select = document.getElementById("image-type");
        if (select) select.value = data.imageStyle;
      }
      
      if (data.orientation) {
        const radio = document.getElementById(`orientation-${data.orientation}`);
        if (radio) radio.checked = true;
      }
      
      // Update slides
      if (data.slides && Array.isArray(data.slides)) {
        slidesData = data.slides;
        const slideCountInput = document.getElementById("slide-count");
        if (slideCountInput) slideCountInput.value = slidesData.length;
        renderSlides();
      }
      
      showToast("นำเข้าไฟล์ตั้งค่าสไลด์เรียบร้อยแล้ว!");
      
      // Auto generate once imported to display the output
      generatePrompts();
      
    } catch (err) {
      alert("ไม่สามารถอ่านไฟล์ได้ เนื่องจากรูปแบบ JSON ไม่ถูกต้อง: " + err.message);
    }
  };
  reader.readAsText(file);
}
