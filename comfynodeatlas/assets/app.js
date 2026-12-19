/* ComfyNodeAtlas — Zero-Upload Workflow Preflight Inspector, Search & Polar Unlock */
(function () {
  "use strict";

  const CFG = {"base_url": "https://leonard1021-bot.github.io/comfynodeatlas", "polar_organization_id": "cca3d94f-9858-49af-83e5-184756a7e4cf", "polar_validate_url": "https://api.polar.sh/v1/customer-portal/license-keys/validate", "pro_checkout_url": "https://buy.polar.sh/polar_cl_coG9s4GZKieVGEkiGFHI5Tn8vmXIffkgw9Y2S1OIwzi", "search_index_url": "v1/search_index.json", "runpod_url": "https://runpod.io/?ref=comfynodeatlas", "fal_url": "https://fal.ai/?ref=comfynodeatlas", "core_nodes": ["KSampler", "KSamplerAdvanced", "CLIPTextEncode", "CLIPSetLastLayer", "CLIPVisionLoader", "CLIPVisionEncode", "CheckpointLoaderSimple", "CheckpointLoader", "UNETLoader", "DualCLIPLoader", "TripleCLIPLoader", "CLIPLoader", "VAELoader", "VAEDecode", "VAEEncode", "VAEDecodeTiled", "VAEEncodeTiled", "SaveImage", "PreviewImage", "LoadImage", "LoadImageMask", "EmptyLatentImage", "EmptySD3LatentImage", "EmptyHunyuanLatentVideo", "LoraLoader", "LoraLoaderModelOnly", "ControlNetLoader", "ControlNetApply", "ControlNetApplyAdvanced", "ControlNetApplySD3", "LatentUpscale", "LatentUpscaleBy", "LatentComposite", "SetLatentNoiseMask", "ImageScale", "ImageScaleBy", "ImageUpscaleWithModel", "UpscaleModelLoader", "ImageBatch", "ImageInvert", "ModelSamplingFlux", "ModelSamplingSD3", "ModelSamplingAuraFlow", "FluxGuidance", "BasicGuider", "CFGGuider", "SamplerCustom", "SamplerCustomAdvanced", "KSamplerSelect", "BasicScheduler", "SplitSigmas", "FlipSigmas", "RandomNoise", "ConditioningCombine", "ConditioningConcat", "ConditioningSetArea", "ConditioningZeroOut", "InpaintModelConditioning", "DifferentialDiffusion", "Note", "MarkdownNote", "Reroute", "PrimitiveNode", "SaveAnimatedWEBP", "SaveWEBM", "CreateVideo", "SaveVideo"], "top_node_slugs": ["yvann-ba-comfyui-yvann-nodes", "chan-0312-comfyui-ipanimate", "windecay-comfyui-sdupcaletiledsize", "quadmoon-comfyui-ultimatesdupscale-gguf", "iamccs-iamccs-nodes", "kijai-kjnodes-for-comfyui", "dr-lt-data-was-node-suite-revised", "dr-lt-data-comfyui-impact-pack", "kijai-comfyui-wanvideowrapper", "kosinkadink-animatediff-evolved", "dr-lt-data-comfyui-inspire-pack", "tenser-tensor-tenser-tensor", "cubiq-comfyui-essentials", "fannovel16-comfyui-s-controlnet-auxiliary-preprocessors", "debugpadawan-debugpadawan-s-comfyui-essentials", "siraxe-comfyui-wanvideowrapper-qq", "kosinkadink-comfyui-videohelpersuite", "jags111-efficiency-nodes-for-comfyui-version-2-0", "cubiq-comfyui-ipadapter-plus", "dream-project-dream-video-batches", "walke2019-qwen2-5-vl-gguf-nodes", "levelpixel-comfyui-level-pixel-advanced", "mmoalem-comfyuaudionodes-bitsandbobs", "2frames-app-aqnodes-for-comfyui", "aesethtics-comfyui-utilitools-nodes", "pollockjj-comfyui-multigpu", "tank-tanknodes", "denfrost-den-comfyui-workflows", "nyaamz-efficiency-nodes-extended", "larsupb-lora-power-merger-comfyui", "kk8bit-kaytool", "rgthree-rgthree-s-comfyui-nodes", "kael558-comfyui-gguf-fantasytalking", "moonwhaler-comfyui-moonpack", "badcafecode-masquerade-nodes", "kll535-comfyui-simple-qwen3-vl-gguf", "fblissjr-comfyui-wanactivationeditor", "hiforce-comfyui-hiforce-plugin", "chenr5934-tech-comfyui-m8nodes", "genortg-comfyui-promptforge", "weekii-comfyui-gguf-fx", "dimtoneff-comfyui-vl-nodes", "longgui0318-comfyui-common-util", "revengernick-comfyui-easy-loaders", "arctenox-arctenoxs-essentials-comfyui", "dj-tribefull-comfyui-focus-nodes", "rookiestar28-comfyui-scail-pose2", "xfgexo-exo-custom-comfyui-nodes", "calcuis-gguf", "qq", "huchukato-qwenvl-mod-enhanced-vision-language", "kijai-animatediff-motionlora-trainer", "picturesonpictures-comfy-pop", "frankluise5220-comfyui-lorahelper", "longgui0318-comfyui-magic-clothing", "theonetwoone-multimodal-llm-local-first-gguf-transformers", "ttulttul-comfyui-iterative-mixing-nodes", "kijai-comfyui-liveportraitkj", "kama0630-cmyk-z-image-pro-studio-fast-preview-polish-detail-daemon", "giustex-comfyui-moreefficientsamplers"], "top_model_slugs": ["flux-1-city96-flux1-dev-f16-gguf", "flux-1-city96-flux1-schnell-f16-gguf", "flux-1-flux-1-schnell-diffusion-model", "flux-1-comfy-org-flux-1-dev-checkpoint-model-fp8", "flux-1-comfy-org-flux-1-schnell-checkpoint-model-fp8", "flux-1-city96-flux1-dev-q8-0-gguf", "flux-1-city96-flux1-schnell-q8-0-gguf", "flux-1-flux-1-dev-diffusion-model-scaled-fp8", "flux-1-kijai-flux-1-dev-diffusion-model-float8-e4m3fn", "flux-1-kijai-flux-1-schnell-diffusion-model-float8-e4m3fn", "flux-1-city96-flux1-dev-q6-k-gguf", "flux-1-city96-flux1-schnell-q6-k-gguf", "flux-1-city96-flux1-dev-q5-1-gguf", "flux-1-city96-flux1-schnell-q5-1-gguf", "flux-1-city96-flux1-dev-q5-k-s-gguf", "flux-1-city96-flux1-dev-q5-0-gguf", "flux-1-city96-flux1-schnell-q5-k-s-gguf", "flux-1-city96-flux1-schnell-q5-0-gguf", "flux-1-city96-flux1-dev-q4-1-gguf", "flux-1-city96-flux1-schnell-q4-1-gguf", "flux-1-city96-flux1-dev-q4-k-s-gguf", "flux-1-city96-flux1-dev-q4-0-gguf", "flux-1-city96-flux1-schnell-q4-k-s-gguf", "flux-1-city96-flux1-schnell-q4-0-gguf", "flux-1-instantx-flux-1-dev-controlnet-union", "flux-1-shakker-labs-flux-1-dev-controlnet-union-pro", "flux-1-instantx-flux-1-dev-ip-adapter", "flux-1-city96-flux1-dev-q3-k-s-gguf", "flux-1-city96-flux1-schnell-q3-k-s-gguf", "flux-1-city96-flux1-dev-q2-k-gguf", "flux-1-city96-flux1-schnell-q2-k-gguf", "flux-1-jasperai-flux-1-dev-controlnet-depth", "flux-1-jasperai-flux-1-dev-controlnet-surface-normals", "flux-1-jasperai-flux-1-dev-controlnet-upscaler", "flux-1-shakker-labs-flux-1-dev-controlnet-union-pro-fp8-e4m3fn-by-kijai", "flux-1-xlabs-ai-flux-canny-controlnet-v3-safetensors", "flux-1-xlabs-ai-flux-depth-controlnet-v3-safetensors", "flux-1-xlabs-ai-flux-hed-controlnet-v3-safetensors", "flux-1-hyper-sd-lora-16steps-flux-1-dev", "flux-1-hyper-sd-lora-8steps-flux-1-dev"]};
  const CORE_NODES = new Set(CFG.core_nodes || []);
  const STORAGE_KEY_LICENSE = "comfynodeatlas_pro_license_v1";
  const MODEL_EXT_RE = /\.(safetensors|ckpt|pt|pth|gguf|bin|sft|onnx)$/i;

  let SEARCH_INDEX = null;
  let NODES_BY_ID = new Map();
  let MODELS_BY_FILE = new Map();
  let LAST_REPORT = null;

  function escHtml(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function inferSavePath(hintKey, classType, rawRef) {
    const c = (String(hintKey || "") + " " + String(classType || "") + " " + String(rawRef || "")).toLowerCase();
    if (c.includes("lora")) return "loras";
    if (c.includes("vae")) return "vae";
    if (c.includes("control")) return "controlnet";
    if (c.includes("clip") || c.includes("t5") || c.includes("text_encoder")) return "text_encoders";
    if (c.includes("unet") || c.includes("gguf") || c.includes("diffusion")) return "diffusion_models";
    if (c.includes("upscale") || c.includes("esrgan")) return "upscale_models";
    if (c.includes("ipadapter")) return "ipadapter";
    return "checkpoints";
  }

  function walkModelStrings(obj, hintKey, classType, out) {
    if (typeof obj === "string") {
      const val = obj.trim();
      if (val && !val.includes("\n") && val.length <= 260 && MODEL_EXT_RE.test(val)) {
        const norm = val.replace(/\\/g, "/");
        const parts = norm.split("/");
        const fname = parts[parts.length - 1];
        if (fname) {
          out.push({
            raw: val,
            filename: fname,
            hint_key: hintKey,
            class_type: classType,
            inferred_save_path: inferSavePath(hintKey, classType, val)
          });
        }
      }
      return;
    }
    if (Array.isArray(obj)) {
      for (let i = 0; i < obj.length; i++) walkModelStrings(obj[i], hintKey, classType, out);
      return;
    }
    if (obj && typeof obj === "object") {
      Object.keys(obj).forEach((k) => walkModelStrings(obj[k], k, classType, out));
    }
  }

  function parseComfyWorkflow(rawText) {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Expected a top-level JSON object (workflow.json or workflow_api.json).");
    }
    const data = (parsed.prompt && typeof parsed.prompt === "object" && !Array.isArray(parsed.nodes))
      ? parsed.prompt
      : parsed;

    const classCounts = {};
    const modelRefs = [];
    let format = "unknown";

    if (Array.isArray(data.nodes)) {
      format = "ui_graph";
      data.nodes.forEach((node) => {
        if (!node || typeof node !== "object") return;
        const cls = String(node.type || node.class_type || "").trim();
        if (!cls) return;
        classCounts[cls] = (classCounts[cls] || 0) + 1;
        if (node.widgets_values !== undefined) walkModelStrings(node.widgets_values, "widgets_values", cls, modelRefs);
        if (node.inputs && typeof node.inputs === "object") walkModelStrings(node.inputs, "inputs", cls, modelRefs);
      });
    } else {
      const entries = Object.values(data).filter((v) => v && typeof v === "object" && typeof v.class_type === "string");
      if (!entries.length) {
        throw new Error("Could not find UI Graph `nodes[]` or API Prompt `class_type` entries.");
      }
      format = "api_prompt";
      entries.forEach((node) => {
        const cls = String(node.class_type || "").trim();
        if (!cls) return;
        classCounts[cls] = (classCounts[cls] || 0) + 1;
        if (node.inputs && typeof node.inputs === "object") walkModelStrings(node.inputs, "inputs", cls, modelRefs);
      });
    }

    const dedupModels = [];
    const seen = new Set();
    modelRefs.forEach((ref) => {
      const key = ref.filename.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        dedupModels.push(ref);
      }
    });

    return {
      format,
      total_instances: Object.values(classCounts).reduce((a, b) => a + b, 0),
      class_counts: classCounts,
      model_refs: dedupModels
    };
  }

  function analyzeWorkflow(parsed) {
    const classMap = (SEARCH_INDEX && SEARCH_INDEX.class_map) || {};
    const uniqueClasses = Object.keys(parsed.class_counts).sort();
    const coreUsed = [];
    const customClasses = [];
    const unresolvedClasses = [];
    const pkgMap = new Map();

    uniqueClasses.forEach((cls) => {
      if (CORE_NODES.has(cls)) {
        coreUsed.push(cls);
        return;
      }
      customClasses.push(cls);
      const ids = classMap[cls] || [];
      if (!ids.length) {
        unresolvedClasses.push(cls);
        return;
      }
      ids.forEach((nid) => {
        const node = NODES_BY_ID.get(nid);
        if (!node) return;
        if (!pkgMap.has(nid)) {
          pkgMap.set(nid, {
            node_id: nid,
            slug: node.s || "",
            title: node.t || nid,
            author: node.a || "Unknown",
            repo_url: node.r || "",
            install_type: node.it || "git-clone",
            risk_flag: node.rf || "standard",
            matched_classes: []
          });
        }
        const rec = pkgMap.get(nid);
        if (!rec.matched_classes.includes(cls)) rec.matched_classes.push(cls);
      });
    });

    const resolvedPackages = Array.from(pkgMap.values()).sort(
      (a, b) => b.matched_classes.length - a.matched_classes.length || a.title.localeCompare(b.title)
    );

    const riskWarnings = resolvedPackages.filter(
      (p) => p.risk_flag !== "standard" || (p.install_type !== "git-clone" && p.install_type !== "cnr")
    );

    const vramRank = { "8GB": 1, "12GB": 2, "24GB+": 3 };
    let maxVram = "8GB";
    const matchedModels = [];
    const unresolvedModels = [];

    parsed.model_refs.forEach((mref) => {
      const found = MODELS_BY_FILE.get(mref.filename.toLowerCase());
      if (found) {
        const tier = found.vr || "8GB";
        if ((vramRank[tier] || 1) > (vramRank[maxVram] || 1)) maxVram = tier;
        matchedModels.push({
          filename: found.fn || mref.filename,
          name: found.n || mref.filename,
          type: found.ty || "checkpoint",
          base: found.b || "General",
          save_path: found.sp || mref.inferred_save_path,
          size: found.sz || "",
          url: found.u || "",
          vram_tier: tier,
          slug: found.s || ""
        });
      } else {
        const fnLow = mref.filename.toLowerCase();
        let tier = "8GB";
        if (fnLow.includes("wan") || fnLow.includes("hunyuan") || fnLow.includes("qwen")) tier = "24GB+";
        else if (fnLow.includes("flux") || fnLow.includes("sdxl") || fnLow.includes("t5xxl") || fnLow.includes("ltx")) tier = "12GB";
        if ((vramRank[tier] || 1) > (vramRank[maxVram] || 1)) maxVram = tier;
        unresolvedModels.push({
          filename: mref.filename,
          inferred_save_path: mref.inferred_save_path,
          class_type: mref.class_type,
          vram_tier: tier
        });
      }
    });

    return {
      generated_at: new Date().toISOString(),
      format: parsed.format,
      summary: {
        total_node_instances: parsed.total_instances,
        unique_classes: uniqueClasses.length,
        core_nodes_count: coreUsed.length,
        custom_classes_count: customClasses.length,
        resolved_packages_count: resolvedPackages.length,
        unresolved_classes_count: unresolvedClasses.length,
        matched_models_count: matchedModels.length,
        unresolved_models_count: unresolvedModels.length,
        risk_warnings_count: riskWarnings.length,
        recommended_vram_tier: maxVram
      },
      core_nodes_used: coreUsed,
      resolved_packages: resolvedPackages,
      unresolved_classes: unresolvedClasses,
      matched_models: matchedModels,
      unresolved_models: unresolvedModels,
      risk_warnings: riskWarnings
    };
  }

  function buildInstallSh(report) {
    const lines = [
      "#!/usr/bin/env bash",
      "set -euo pipefail",
      "",
      "# Generated by ComfyNodeAtlas Zero-Upload Preflight",
      'COMFY_DIR="${1:-/workspace/ComfyUI}"',
      'mkdir -p "$COMFY_DIR/custom_nodes"',
      'cd "$COMFY_DIR/custom_nodes"',
      ""
    ];
    const seen = new Set();
    report.resolved_packages.forEach((pkg) => {
      if (pkg.risk_flag !== "standard") {
        lines.push("# CAUTION [" + pkg.risk_flag + "]: review " + pkg.title + " (" + pkg.repo_url + ")");
      }
      if (!pkg.repo_url || seen.has(pkg.repo_url)) return;
      seen.add(pkg.repo_url);
      if ((pkg.install_type === "git-clone" || pkg.install_type === "cnr") && pkg.repo_url.startsWith("http")) {
        const segs = pkg.repo_url.replace(/\/+$/, "").split("/");
        let folder = segs[segs.length - 1] || "custom-node";
        if (folder.endsWith(".git")) folder = folder.slice(0, -4);
        lines.push('if [ ! -d "' + folder + '" ]; then');
        lines.push('  git clone --depth 1 --recursive "' + pkg.repo_url + '" "' + folder + '"');
        lines.push("fi");
        lines.push('if [ -f "' + folder + '/requirements.txt" ]; then');
        lines.push('  python3 -m pip install -r "' + folder + '/requirements.txt"');
        lines.push("fi");
        lines.push("");
      } else {
        lines.push("# Manual install (" + pkg.install_type + "): " + pkg.title + " -> " + pkg.repo_url);
        lines.push("");
      }
    });
    if (!seen.size) lines.push('echo "Core ComfyUI nodes only; no external repositories required."');
    return lines.join("\n") + "\n";
  }

  function buildDownloadSh(report) {
    const lines = [
      "#!/usr/bin/env bash",
      "set -euo pipefail",
      "",
      "# Generated by ComfyNodeAtlas Zero-Upload Preflight",
      'COMFY_DIR="${1:-/workspace/ComfyUI}"',
      "",
      "dl() {",
      '  mkdir -p "$2"',
      '  if command -v aria2c >/dev/null 2>&1; then',
      '    aria2c -x 8 -s 8 -k 1M -c -d "$2" -o "$3" "$1"',
      "  else",
      '    curl -L --fail --retry 3 -o "$2/$3" "$1"',
      "  fi",
      "}",
      ""
    ];
    report.matched_models.forEach((m) => {
      const sp = (!m.save_path || m.save_path === "default") ? "checkpoints" : m.save_path.replace(/^\/+|\/+$/g, "");
      if (m.url && m.url.startsWith("http")) {
        lines.push("# " + m.name + " (" + m.base + ", " + (m.size || "n/a") + ")");
        lines.push('dl "' + m.url + '" "$COMFY_DIR/models/' + sp + '" "' + m.filename + '"');
        lines.push("");
      }
    });
    report.unresolved_models.forEach((um) => {
      lines.push('# UNRESOLVED MODEL: ' + um.filename + ' -> "$COMFY_DIR/models/' + um.inferred_save_path + '/' + um.filename + '"');
    });
    return lines.join("\n") + "\n";
  }

  function buildDockerfileText(report) {
    const vram = (report.summary && report.summary.recommended_vram_tier) || "12GB";
    return [
      "# Generated by ComfyNodeAtlas Pro (Estimated VRAM: " + vram + ")",
      "FROM nvidia/cuda:12.4.1-runtime-ubuntu22.04",
      "ENV DEBIAN_FRONTEND=noninteractive PYTHONUNBUFFERED=1 COMFY_DIR=/workspace/ComfyUI",
      "RUN apt-get update && apt-get install -y --no-install-recommends python3 python3-pip git aria2 curl ca-certificates libgl1 libglib2.0-0 && rm -rf /var/lib/apt/lists/*",
      'RUN git clone --depth 1 https://github.com/comfyanonymous/ComfyUI.git "$COMFY_DIR" && python3 -m pip install --no-cache-dir -r "$COMFY_DIR/requirements.txt"',
      "WORKDIR $COMFY_DIR",
      "COPY install_nodes.sh download_models.sh runpod_start.sh /tmp/",
      "RUN chmod +x /tmp/install_nodes.sh /tmp/download_models.sh /tmp/runpod_start.sh && /tmp/install_nodes.sh \"$COMFY_DIR\"",
      "EXPOSE 8188",
      'CMD ["/tmp/runpod_start.sh"]'
    ].join("\n") + "\n";
  }

  function buildRunpodStartText(report) {
    const vram = (report.summary && report.summary.recommended_vram_tier) || "12GB";
    return [
      "#!/usr/bin/env bash",
      "set -euo pipefail",
      "# ComfyNodeAtlas RunPod Launcher (VRAM Tier: " + vram + ")",
      'COMFY_DIR="${COMFY_DIR:-/workspace/ComfyUI}"',
      'SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"',
      '[ -f "$SCRIPT_DIR/install_nodes.sh" ] && bash "$SCRIPT_DIR/install_nodes.sh" "$COMFY_DIR"',
      '[ -f "$SCRIPT_DIR/download_models.sh" ] && bash "$SCRIPT_DIR/download_models.sh" "$COMFY_DIR"',
      'cd "$COMFY_DIR" && exec python3 main.py --listen 0.0.0.0 --port 8188'
    ].join("\n") + "\n";
  }

  /* Pure-JS Store PKZIP Builder */
  const CRC_TABLE = (function () {
    const tbl = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      tbl[n] = c >>> 0;
    }
    return tbl;
  })();

  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function buildZipBlob(files) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;
    files.forEach((f) => {
      const nameBytes = enc.encode(f.name);
      const dataBytes = enc.encode(f.content);
      const crc = crc32(dataBytes);
      const lh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0x5421, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lh.set(nameBytes, 30);
      localParts.push(lh, dataBytes);

      const ch = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);
      centralParts.push(ch);
      offset += lh.length + dataBytes.length;
    });
    const centralSize = centralParts.reduce((acc, p) => acc + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    return new Blob([...localParts, ...centralParts, eocd], { type: "application/zip" });
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  async function copyText(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
      if (btn) {
        const prev = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = prev; }, 1400);
      }
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
  }

  function isProUnlocked() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_LICENSE);
      if (!raw) return false;
      const data = JSON.parse(raw);
      return Boolean(data && data.valid && data.key);
    } catch (_) {
      return false;
    }
  }

  function exportDeploymentKitZip() {
    if (!LAST_REPORT) return;
    const files = [
      { name: "install_nodes.sh", content: buildInstallSh(LAST_REPORT) },
      { name: "download_models.sh", content: buildDownloadSh(LAST_REPORT) },
      { name: "Dockerfile", content: buildDockerfileText(LAST_REPORT) },
      { name: "runpod_start.sh", content: buildRunpodStartText(LAST_REPORT) },
      { name: "preflight_report.json", content: JSON.stringify(LAST_REPORT, null, 2) }
    ];
    triggerDownload(buildZipBlob(files), "comfynodeatlas-deploy-kit.zip");
  }

  function bindProModal() {
    const modal = document.getElementById("pro-modal");
    if (!modal) return;

    const closeBtn = document.getElementById("pro-modal-close");
    const verifyBtn = document.getElementById("polar-verify-btn");
    const keyInput = document.getElementById("polar-license-input");
    const statusBox = document.getElementById("polar-verify-status");
    const proPackLink = document.getElementById("pro-pack-download-link");

    if (isProUnlocked() && proPackLink) {
      proPackLink.classList.remove("hidden");
    }

    document.querySelectorAll("[data-open-pro-modal]").forEach((trigger) => {
      trigger.addEventListener("click", (ev) => {
        ev.preventDefault();
        if (isProUnlocked()) {
          if (LAST_REPORT) exportDeploymentKitZip();
          if (proPackLink) proPackLink.classList.remove("hidden");
        }
        modal.classList.remove("hidden");
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) modal.classList.add("hidden");
    });

    if (verifyBtn && keyInput && statusBox) {
      verifyBtn.addEventListener("click", async () => {
        const key = keyInput.value.trim();
        if (!key) {
          statusBox.className = "alert-box alert-warn";
          statusBox.textContent = "Please enter your Polar license key.";
          statusBox.classList.remove("hidden");
          return;
        }
        verifyBtn.disabled = true;
        verifyBtn.textContent = "Verifying with Polar...";
        statusBox.classList.add("hidden");
        try {
          const resp = await fetch(CFG.polar_validate_url, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({ key: key, organization_id: CFG.polar_organization_id })
          });
          const data = await resp.json().catch(() => ({}));
          const statusStr = String(data.status || "").toLowerCase();
          const valid = resp.ok && (["granted", "active", "valid"].includes(statusStr) || Boolean(data.id && !statusStr));
          if (valid) {
            localStorage.setItem(STORAGE_KEY_LICENSE, JSON.stringify({ valid: true, key: key, verified_at: new Date().toISOString() }));
            statusBox.className = "alert-box alert-ok";
            statusBox.textContent = "License verified! Downloading your 1-Click Preflight Deployment ZIP...";
            statusBox.classList.remove("hidden");
            if (proPackLink) proPackLink.classList.remove("hidden");
            exportDeploymentKitZip();
          } else {
            statusBox.className = "alert-box alert-danger";
            statusBox.textContent = "License validation failed (" + (data.detail || data.error || ("HTTP " + resp.status)) + ").";
            statusBox.classList.remove("hidden");
          }
        } catch (err) {
          statusBox.className = "alert-box alert-danger";
          statusBox.textContent = "Network error reaching Polar API: " + err.message;
          statusBox.classList.remove("hidden");
        } finally {
          verifyBtn.disabled = false;
          verifyBtn.textContent = "Verify & Unlock ZIP Export";
        }
      });
    }
  }

  function initPreflightStudio() {
    const editor = document.getElementById("workflow-editor");
    const resultsBox = document.getElementById("preflight-results");
    if (!editor || !resultsBox) return;

    const dropzone = document.getElementById("workflow-dropzone");
    const fileInput = document.getElementById("workflow-file-input");
    const formatBadge = document.getElementById("workflow-format-badge");
    const summaryGrid = document.getElementById("preflight-summary-grid");
    const alertBanner = document.getElementById("preflight-alert-banner");
    const nodesList = document.getElementById("preflight-nodes-list");
    const modelsList = document.getElementById("preflight-models-list");
    const installPreview = document.getElementById("install-preview-code");
    const gpuAffBox = document.getElementById("gpu-affiliate-reco");

    const SAMPLE_FLUX_UI = JSON.stringify({
      last_node_id: 8,
      nodes: [
        { id: 1, type: "UNETLoader", widgets_values: ["flux1-dev.safetensors", "default"] },
        { id: 2, type: "DualCLIPLoader", widgets_values: ["t5xxl_fp16.safetensors", "clip_l.safetensors", "flux"] },
        { id: 3, type: "VAELoader", widgets_values: ["ae.safetensors"] },
        { id: 4, type: "CLIPTextEncode", widgets_values: ["studio portrait, 85mm lens"] },
        { id: 5, type: "FluxGuidance", widgets_values: [3.5] },
        { id: 6, type: "VHS_VideoCombine", widgets_values: [24, 0, "video/h264-mp4"] },
        { id: 7, type: "ImpactWildcardProcessor", widgets_values: ["{film|digital}"] },
        { id: 8, type: "SaveImage", widgets_values: ["ComfyUI"] }
      ]
    }, null, 2);

    const SAMPLE_WAN_API = JSON.stringify({
      "1": { class_type: "UNETLoader", inputs: { unet_name: "wan2.1_i2v_720p_14B_fp16.safetensors" } },
      "2": { class_type: "CLIPLoader", inputs: { clip_name: "umt5_xxl_fp8_e4m3fn_scaled.safetensors", type: "wan" } },
      "3": { class_type: "VAELoader", inputs: { vae_name: "wan_2.1_vae.safetensors" } },
      "4": { class_type: "VHS_VideoCombine", inputs: { frame_rate: 16, images: ["5", 0] } },
      "5": { class_type: "VAEDecode", inputs: { samples: ["6", 0], vae: ["3", 0] } },
      "6": { class_type: "KSampler", inputs: { seed: 42, steps: 24, cfg: 6.0 } }
    }, null, 2);

    const SAMPLE_SDXL_UI = JSON.stringify({
      last_node_id: 6,
      nodes: [
        { id: 1, type: "CheckpointLoaderSimple", widgets_values: ["sd_xl_base_1.0.safetensors"] },
        { id: 2, type: "IPAdapterUnifiedLoader", widgets_values: ["PLUS (high strength)"] },
        { id: 3, type: "DWPreprocessor", widgets_values: ["enable", "enable", "enable", 512] },
        { id: 4, type: "LoraLoader", widgets_values: ["sd_xl_offset_example-lora_1.0.safetensors", 0.8, 0.8] },
        { id: 5, type: "KSampler", widgets_values: [1234, "fixed", 28, 7.0] },
        { id: 6, type: "SaveImage", widgets_values: ["SDXL_Out"] }
      ]
    }, null, 2);

    const topNodeSlugs = new Set(CFG.top_node_slugs || []);
    const topModelSlugs = new Set(CFG.top_model_slugs || []);

    function renderReport(report) {
      LAST_REPORT = report;
      const s = report.summary;
      if (formatBadge) {
        formatBadge.textContent = report.format === "ui_graph" ? "UI Graph (workflow.json)" : "API Prompt (workflow_api.json)";
      }

      if (summaryGrid) {
        summaryGrid.innerHTML = [
          { lbl: "Node Instances", val: s.total_node_instances },
          { lbl: "Built-in Core", val: s.core_nodes_count },
          { lbl: "Custom Repos", val: s.resolved_packages_count },
          { lbl: "Unresolved", val: s.unresolved_classes_count },
          { lbl: "Models Found", val: s.matched_models_count + s.unresolved_models_count },
          { lbl: "VRAM Tier", val: s.recommended_vram_tier }
        ].map((m) => '<div class="summary-metric"><span class="lbl">' + escHtml(m.lbl) + '</span><span class="val">' + escHtml(m.val) + "</span></div>").join("");
      }

      if (alertBanner) {
        if (s.risk_warnings_count > 0 || s.unresolved_classes_count > 0) {
          alertBanner.className = "alert-box alert-warn";
          alertBanner.innerHTML =
            "<strong>Preflight Diagnostics:</strong> " +
            s.resolved_packages_count + " custom repo(s) matched, " +
            s.unresolved_classes_count + " unresolved class_type(s), " +
            s.risk_warnings_count + " install/origin caution alert(s).";
        } else {
          alertBanner.className = "alert-box alert-ok";
          alertBanner.innerHTML =
            "<strong>Preflight Passed:</strong> All " + s.custom_classes_count + " custom node class_types mapped cleanly with zero caution flags.";
        }
      }

      if (nodesList) {
        const items = [];
        report.resolved_packages.forEach((pkg) => {
          const riskBadge = pkg.risk_flag === "standard"
            ? '<span class="badge badge-emerald">standard</span>'
            : '<span class="badge badge-warn">' + escHtml(pkg.risk_flag) + "</span>";
          const detailLink = topNodeSlugs.has(pkg.slug)
            ? '<a class="btn btn-sm" href="nodes/' + escHtml(pkg.slug) + '.html">Node Guide</a>'
            : "";
          const repoLink = pkg.repo_url
            ? '<a class="btn btn-sm" href="' + escHtml(pkg.repo_url) + '" target="_blank" rel="noopener noreferrer">GitHub Repo</a>'
            : "";
          items.push(
            '<div class="result-item">' +
              "<h4><span>" + escHtml(pkg.title) + "</span> " +
              '<span class="badge">' + escHtml(pkg.install_type) + "</span> " + riskBadge + "</h4>" +
              "<p>Author: <code>" + escHtml(pkg.author) + "</code> &middot; Classes: <code>" + escHtml(pkg.matched_classes.join(", ")) + "</code></p>" +
              '<div class="controls-row" style="margin-top:8px;margin-bottom:0;">' + repoLink + detailLink + "</div>" +
            "</div>"
          );
        });
        report.unresolved_classes.forEach((cls) => {
          items.push(
            '<div class="result-item" style="border-color:rgba(248,113,113,0.4);">' +
              '<h4><span>' + escHtml(cls) + '</span> <span class="badge badge-danger">Unresolved</span></h4>' +
              "<p>Not found in ComfyUI-Manager extension-node-map.json — check private/local custom_nodes.</p>" +
            "</div>"
          );
        });
        if (!items.length) {
          items.push('<div class="result-item"><p>Only built-in ComfyUI core nodes used (' + escHtml(report.core_nodes_used.join(", ")) + ").</p></div>");
        }
        nodesList.innerHTML = items.join("");
      }

      if (modelsList) {
        const mItems = [];
        report.matched_models.forEach((m) => {
          const mLink = topModelSlugs.has(m.slug)
            ? '<a class="btn btn-sm" href="models/' + escHtml(m.slug) + '.html">Model Page</a>'
            : "";
          const dlLink = m.url
            ? '<a class="btn btn-sm btn-primary" href="' + escHtml(m.url) + '" target="_blank" rel="noopener noreferrer">Download</a>'
            : "";
          mItems.push(
            '<div class="result-item">' +
              "<h4><code>" + escHtml(m.filename) + '</code> <span class="badge badge-violet">' + escHtml(m.vram_tier) + "</span> " +
              '<span class="badge">' + escHtml(m.base) + "</span></h4>" +
              "<p>Path: <code>models/" + escHtml(m.save_path) + "/</code> &middot; Size: <code>" + escHtml(m.size || "n/a") + "</code></p>" +
              '<div class="controls-row" style="margin-top:8px;margin-bottom:0;">' + dlLink + mLink + "</div>" +
            "</div>"
          );
        });
        report.unresolved_models.forEach((um) => {
          mItems.push(
            '<div class="result-item">' +
              "<h4><code>" + escHtml(um.filename) + '</code> <span class="badge badge-warn">' + escHtml(um.vram_tier) + "</span></h4>" +
              "<p>Local/custom checkpoint &mdash; recommended folder: <code>models/" + escHtml(um.inferred_save_path) + "/</code></p>" +
            "</div>"
          );
        });
        if (!mItems.length) {
          mItems.push('<div class="result-item"><p>No model file references detected in node inputs or widgets.</p></div>');
        }
        modelsList.innerHTML = mItems.join("");
      }

      if (installPreview) {
        installPreview.textContent = buildInstallSh(report);
      }

      if (gpuAffBox) {
        const tier = s.recommended_vram_tier;
        const gpuSpec = tier === "24GB+" ? "RTX 4090 (24GB) / A100 (40GB-80GB)" : (tier === "12GB" ? "RTX 3090 / RTX 4080 / L4 (16-24GB)" : "RTX 3060 / T4 (8-16GB)");
        const runpodRec = tier === "24GB+" || tier === "12GB" ? " recommended" : "";
        gpuAffBox.innerHTML =
          '<div class="aff-card' + runpodRec + '">' +
            '<h4>RunPod Cloud GPU Pod (' + escHtml(tier) + ")</h4>" +
            "<p>Recommended GPU: <strong>" + escHtml(gpuSpec) + "</strong>. Launch ComfyUI with persistent volume &amp; preflight scripts.</p>" +
            '<a class="btn btn-sm btn-primary" href="' + escHtml(CFG.runpod_url) + '" target="_blank" rel="noopener sponsored">Deploy on RunPod &rarr;</a>' +
          "</div>" +
          '<div class="aff-card">' +
            "<h4>fal.ai Serverless ComfyUI API</h4>" +
            "<p>Need zero-cold-start API inference for Flux.1, Wan2.1, or SDXL workflows without managing pods?</p>" +
            '<a class="btn btn-sm" href="' + escHtml(CFG.fal_url) + '" target="_blank" rel="noopener sponsored">Run on fal.ai &rarr;</a>' +
          "</div>";
      }
    }

    function runAnalysisFromEditor() {
      const raw = editor.value.trim();
      if (!raw) return;
      try {
        const parsed = parseComfyWorkflow(raw);
        const report = analyzeWorkflow(parsed);
        renderReport(report);
      } catch (err) {
        if (formatBadge) formatBadge.textContent = "Invalid JSON";
        if (alertBanner) {
          alertBanner.className = "alert-box alert-danger";
          alertBanner.textContent = "Parse error: " + err.message;
        }
      }
    }

    // Tab switching inside preflight results
    document.querySelectorAll("[data-pf-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-pf-tab");
        document.querySelectorAll("[data-pf-tab]").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll("[data-pf-panel]").forEach((p) => {
          p.classList.toggle("hidden", p.getAttribute("data-pf-panel") !== tab);
        });
      });
    });

    // Drag & drop + file picker
    function handleFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        editor.value = String(reader.result || "");
        runAnalysisFromEditor();
      };
      reader.readAsText(file);
    }

    if (dropzone && fileInput) {
      dropzone.addEventListener("click", () => fileInput.click());
      fileInput.addEventListener("change", () => {
        if (fileInput.files && fileInput.files[0]) handleFile(fileInput.files[0]);
      });
      dropzone.addEventListener("dragover", (ev) => {
        ev.preventDefault();
        dropzone.classList.add("dragover");
      });
      dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
      dropzone.addEventListener("drop", (ev) => {
        ev.preventDefault();
        dropzone.classList.remove("dragover");
        if (ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0]) {
          handleFile(ev.dataTransfer.files[0]);
        }
      });
    }

    const sFlux = document.getElementById("sample-flux-btn");
    const sWan = document.getElementById("sample-wan-btn");
    const sSdxl = document.getElementById("sample-sdxl-btn");
    const copyInstallBtn = document.getElementById("copy-install-btn");

    if (sFlux) sFlux.addEventListener("click", () => { editor.value = SAMPLE_FLUX_UI; runAnalysisFromEditor(); });
    if (sWan) sWan.addEventListener("click", () => { editor.value = SAMPLE_WAN_API; runAnalysisFromEditor(); });
    if (sSdxl) sSdxl.addEventListener("click", () => { editor.value = SAMPLE_SDXL_UI; runAnalysisFromEditor(); });
    if (copyInstallBtn && installPreview) {
      copyInstallBtn.addEventListener("click", () => copyText(installPreview.textContent, copyInstallBtn));
    }

    editor.addEventListener("input", runAnalysisFromEditor);

    // Seed immediately so page is interactive even before search_index finishes loading
    editor.value = SAMPLE_FLUX_UI;
    runAnalysisFromEditor();

    // Load full 6,095-node / 567-model / 5,773-mapping search_index.json
    const searchInput = document.getElementById("catalog-search-input");
    const typeFilter = document.getElementById("catalog-type-filter");
    const vramFilter = document.getElementById("catalog-vram-filter");
    const riskFilter = document.getElementById("catalog-risk-filter");
    const catResults = document.getElementById("catalog-search-results");
    const catStat = document.getElementById("catalog-search-stat");

    function renderCatalogSearch() {
      if (!SEARCH_INDEX || !catResults) return;
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const ty = typeFilter ? typeFilter.value : "all";
      const vr = vramFilter ? vramFilter.value : "all";
      const rf = riskFilter ? riskFilter.value : "all";
      const rows = [];

      if (ty === "all" || ty === "nodes") {
        (SEARCH_INDEX.nodes || []).forEach((n) => {
          if (rf === "standard" && n.rf !== "standard") return;
          if (rf === "caution" && n.rf === "standard") return;
          if (q) {
            const hit =
              (n.t && n.t.toLowerCase().includes(q)) ||
              (n.a && n.a.toLowerCase().includes(q)) ||
              (n.r && n.r.toLowerCase().includes(q)) ||
              (n.s && n.s.toLowerCase().includes(q));
            if (!hit) return;
          }
          rows.push({ kind: "node", score: n.cc || 0, item: n });
        });
      }

      if (ty === "all" || ty === "models") {
        (SEARCH_INDEX.models || []).forEach((m) => {
          if (vr !== "all" && m.vr !== vr) return;
          if (q) {
            const hit =
              (m.n && m.n.toLowerCase().includes(q)) ||
              (m.fn && m.fn.toLowerCase().includes(q)) ||
              (m.b && m.b.toLowerCase().includes(q)) ||
              (m.sp && m.sp.toLowerCase().includes(q));
            if (!hit) return;
          }
          rows.push({ kind: "model", score: 100, item: m });
        });
      }

      if (catStat) {
        catStat.textContent = "Showing " + Math.min(48, rows.length) + " of " + rows.length + " catalog entries";
      }

      catResults.innerHTML = rows.slice(0, 48).map((entry) => {
        if (entry.kind === "node") {
          const n = entry.item;
          const badge = n.rf === "standard"
            ? '<span class="badge badge-emerald">' + escHtml(n.it) + "</span>"
            : '<span class="badge badge-warn">' + escHtml(n.rf) + "</span>";
          const guide = topNodeSlugs.has(n.s)
            ? '<a class="btn btn-sm" href="nodes/' + escHtml(n.s) + '.html">Node Page</a>'
            : "";
          const repo = n.r
            ? '<a class="btn btn-sm" href="' + escHtml(n.r) + '" target="_blank" rel="noopener noreferrer">Repo</a>'
            : "";
          return (
            '<div class="card">' +
              "<div>" +
                '<h3>' + escHtml(n.t) + "</h3>" +
                '<div class="controls-row" style="margin-bottom:8px;">' + badge + '<span class="badge">' + escHtml(n.cc) + " classes</span></div>" +
                "<p>Author: <code>" + escHtml(n.a) + "</code></p>" +
              "</div>" +
              '<div class="controls-row" style="margin-bottom:0;">' + guide + repo + "</div>" +
            "</div>"
          );
        }
        const m = entry.item;
        const mGuide = topModelSlugs.has(m.s)
          ? '<a class="btn btn-sm" href="models/' + escHtml(m.s) + '.html">Model Page</a>'
          : "";
        const mDl = m.u
          ? '<a class="btn btn-sm btn-primary" href="' + escHtml(m.u) + '" target="_blank" rel="noopener noreferrer">Download</a>'
          : "";
        return (
          '<div class="card">' +
            "<div>" +
              "<h3>" + escHtml(m.n) + "</h3>" +
              '<div class="controls-row" style="margin-bottom:8px;"><span class="badge badge-violet">' + escHtml(m.vr) + '</span><span class="badge">' + escHtml(m.b) + "</span></div>" +
              "<p><code>" + escHtml(m.fn) + "</code> &rarr; <code>models/" + escHtml(m.sp) + "/</code> (" + escHtml(m.sz || "n/a") + ")</p>" +
            "</div>" +
            '<div class="controls-row" style="margin-bottom:0;">' + mGuide + mDl + "</div>" +
          "</div>"
        );
      }).join("");
    }

    fetch(CFG.search_index_url || "v1/search_index.json")
      .then((r) => r.json())
      .then((idx) => {
        SEARCH_INDEX = idx;
        NODES_BY_ID = new Map((idx.nodes || []).map((n) => [n.id, n]));
        MODELS_BY_FILE = new Map();
        (idx.models || []).forEach((m) => {
          if (m.fn) {
            MODELS_BY_FILE.set(m.fn.toLowerCase(), m);
            const parts = m.fn.replace(/\\/g, "/").split("/");
            MODELS_BY_FILE.set(parts[parts.length - 1].toLowerCase(), m);
          }
        });
        runAnalysisFromEditor();
        renderCatalogSearch();
      })
      .catch(() => {
        if (catStat) catStat.textContent = "Offline fallback: basic workflow parsing active.";
      });

    if (searchInput) searchInput.addEventListener("input", renderCatalogSearch);
    if (typeFilter) typeFilter.addEventListener("change", renderCatalogSearch);
    if (vramFilter) vramFilter.addEventListener("change", renderCatalogSearch);
    if (riskFilter) riskFilter.addEventListener("change", renderCatalogSearch);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = document.querySelector(btn.getAttribute("data-copy-target"));
        if (el) copyText(el.textContent, btn);
      });
    });
    bindProModal();
    initPreflightStudio();
  });
})();
