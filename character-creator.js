// ================= CHARACTER CREATOR (Phase 2.2 — real art, v2) =================
// Asset source: "Scout Avatar Kit" provided by the teaching advisor
// (180 real illustrated body+hair+skin-tone+hair-color combinations,
// rendered via the advisor's own scout-avatar.js / manifest.js — no
// CSS filters are used to fake skin tone or hair color anymore).
//
// This file keeps all the game-integration logic that the advisor's kit
// does NOT provide: the in-game screen, localStorage persistence
// namespaced per Supabase Auth user id, schema-version guarding, and
// multi-tab save-conflict detection.
//
// Data lives in localStorage, namespaced per Supabase Auth user id, so
// switching accounts in the same browser never mixes up characters:
//   key = "scoutcamp_character_v2_" + user.id

const CHARACTER_SCHEMA_VERSION = 2; // bumped — v1 (placeholder-art) data is incompatible and gets quarantined, never silently reinterpreted

let playerCharacter = null;        // current user's saved character, or null if none yet
let playerCharacterLoadedAt = null; // the updatedAt we last read — used for conflict detection on save
let characterCreatorDraft = null;  // in-progress edits before Confirm
let preCharacterCreatorScreenId = null; // for the floating-button entry point (reactivateScreen pattern)
let characterConflictPending = null; // holds {local, remote} while the conflict dialog is open

function characterStorageKeyFor(userId){
  return `scoutcamp_character_v2_${userId}`;
}

function scoutManifest(){
  return window.SCOUT_MANIFEST || null;
}

// Initializes the ScoutAvatar renderer once the manifest is available.
// Safe to call more than once (ScoutAvatar.init just reassigns its
// internal module state).
function initScoutAvatarRenderer(){
  if(window.ScoutAvatar && scoutManifest()){
    window.ScoutAvatar.init(scoutManifest(), "images/character/");
  }
}

function defaultCharacterDraft(){
  const m = scoutManifest();
  const uname = (currentUser && currentUser.user_metadata && currentUser.user_metadata.username)
    || (currentUser && currentUser.email || "").split("@")[0]
    || "Scout";
  const base = m ? m.default : { gender: "male", hair: "short", hairColor: "black", skin: 3, outfit: "scout", accessories: ["beret"] };
  return {
    schemaVersion: CHARACTER_SCHEMA_VERSION,
    characterName: uname,
    gender: base.gender,
    hair: base.hair,
    hairColor: base.hairColor,
    skin: base.skin,
    outfit: base.outfit, // single fixed uniform for now — no UI to change it (kit ships only one outfit)
    accessories: (base.accessories || []).slice(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

function isValidCharacterData(data){
  const m = scoutManifest();
  if(!data || typeof data !== "object") return false;
  if(data.schemaVersion !== CHARACTER_SCHEMA_VERSION) return false;
  if(typeof data.characterName !== "string") return false;
  if(!m) return true; // manifest not loaded yet — don't false-negative; the render call will normalize() anyway
  if(!m.genders.some(g => g.id === data.gender)) return false;
  const hs = m.hairstyles[data.gender];
  if(!hs || !hs.some(h => h.id === data.hair)) return false;
  if(!m.hairColors.some(c => c.id === data.hairColor)) return false;
  const skinNum = parseInt(data.skin, 10);
  if(!(skinNum >= 1 && skinNum <= 5)) return false;
  if(!m.outfits.some(o => o.id === data.outfit)) return false;
  return true;
}

// Called from onLoggedIn() — loads (or detects the absence of) a character
// for whichever user just logged in. Never throws; worst case playerCharacter
// stays null and the player is treated as "no character yet".
function loadCharacterForCurrentUser(){
  playerCharacter = null;
  playerCharacterLoadedAt = null;
  if(!currentUser) return;

  const key = characterStorageKeyFor(currentUser.id);
  let raw = null;
  try { raw = localStorage.getItem(key); } catch(e){ console.warn("loadCharacterForCurrentUser: localStorage unavailable", e); return; }
  if(!raw) return; // genuinely new player — no character yet

  let data = null;
  try { data = JSON.parse(raw); } catch(e){ data = null; }

  if(!isValidCharacterData(data)){
    // Don't silently discard whatever was there (this also catches v1
    // placeholder-art characters from before the real-art kit arrived) —
    // keep it under a quarantine key so nothing is lost, then treat as
    // "no character yet" so the player creates a new one with real art.
    try { localStorage.setItem(key + "_unsupported_" + Date.now(), raw); } catch(e){ /* best effort */ }
    console.warn("loadCharacterForCurrentUser: unsupported/corrupt schema, quarantined and starting fresh");
    return;
  }

  playerCharacter = data;
  playerCharacterLoadedAt = data.updatedAt || null;
}

function clearCharacterState(){
  playerCharacter = null;
  playerCharacterLoadedAt = null;
  characterCreatorDraft = null;
  characterConflictPending = null;
}

// ---------------- Screen entry points ----------------

// Main-flow entry (new player, right after screen-consent, before intro video)
function enterCharacterCreatorMainFlow(){
  preCharacterCreatorScreenId = null; // signals "main flow" — Confirm goes to screen-intro-video, not back
  characterCreatorDraft = defaultCharacterDraft();
  goTo("screen-character-creator");
}

// Floating-button entry (existing player, any time mid-game) — reuses the
// same reactivateScreen() bookkeeping-only pattern already used for the
// Pet Shop and Vocabulary Vault, so stageIndex/missionScore/tier/episode
// are never touched.
function openCharacterCreatorFromAnywhere(){
  const current = document.querySelector(".screen.active");
  preCharacterCreatorScreenId = current ? current.id : "screen-campfire";
  characterCreatorDraft = playerCharacter ? JSON.parse(JSON.stringify(playerCharacter)) : defaultCharacterDraft();
  goTo("screen-character-creator");
}

function closeCharacterCreatorWithoutSaving(){
  if(preCharacterCreatorScreenId){
    reactivateScreen(preCharacterCreatorScreenId);
    preCharacterCreatorScreenId = null;
  } else {
    // Mid main-flow with nothing confirmed yet — a random/default character
    // is still fine to proceed with (Random button covers "I don't care").
    goTo("screen-intro-video");
  }
}

// ---------------- Rendering ----------------

function renderCharacterCreatorScreen(){
  initScoutAvatarRenderer();
  const m = scoutManifest();
  if(!characterCreatorDraft) characterCreatorDraft = defaultCharacterDraft();
  const d = characterCreatorDraft;

  const closeBtn = document.getElementById("cc-close-btn");
  if(closeBtn) closeBtn.style.display = preCharacterCreatorScreenId ? "inline-flex" : "none";

  renderCharacterPreview();
  if(!m) return; // manifest script hasn't loaded yet — preview/options will fill in on next render

  const genderWrap = document.getElementById("cc-gender-options");
  if(genderWrap){
    genderWrap.innerHTML = m.genders.map(g => `
      <button class="cc-chip${d.gender === g.id ? " selected" : ""}" onclick="setCharacterGender('${g.id}')">
        ${g.id === "male" ? "👦" : "👧"} ${escapeHtml(g.th)}
      </button>`).join("");
  }

  const hairWrap = document.getElementById("cc-hairstyle-options");
  if(hairWrap){
    const hs = m.hairstyles[d.gender] || [];
    hairWrap.innerHTML = hs.map(h => `
      <button class="cc-chip${d.hairStyle === h.id || d.hair === h.id ? " selected" : ""}" onclick="setCharacterDraftField('hair','${h.id}')">
        ${escapeHtml(h.th)}
      </button>`).join("");
  }

  const colorWrap = document.getElementById("cc-haircolor-options");
  if(colorWrap){
    colorWrap.innerHTML = m.hairColors.map(c => `
      <button class="cc-swatch${d.hairColor === c.id ? " selected" : ""}"
        style="background:${c.swatch};" title="${escapeHtml(c.th)}"
        onclick="setCharacterDraftField('hairColor','${c.id}')"></button>`).join("");
  }

  const skinWrap = document.getElementById("cc-skintone-options");
  if(skinWrap){
    skinWrap.innerHTML = m.skinTones.map(s => `
      <button class="cc-swatch${parseInt(d.skin,10) === s.id ? " selected" : ""}"
        style="background:${s.swatch};" title="${escapeHtml(s.th)}"
        onclick="setCharacterDraftField('skin',${s.id})"></button>`).join("");
  }

  const accWrap = document.getElementById("cc-accessory-options");
  if(accWrap){
    accWrap.innerHTML = m.accessories.map(a => {
      const on = d.accessories.includes(a.id);
      return `<button class="cc-chip cc-chip-icon${on ? " selected" : ""}" onclick="toggleCharacterAccessory('${a.id}')">
        <img src="images/character/${a.icon}" alt="" class="cc-chip-icon-img">
        ${escapeHtml(a.th)}
      </button>`;
    }).join("");
  }

  const nameInput = document.getElementById("cc-name-input");
  if(nameInput && nameInput.value !== d.characterName) nameInput.value = d.characterName;
}

function renderCharacterPreview(){
  const d = characterCreatorDraft;
  if(!d) return;
  const stage = document.getElementById("cc-preview-stage");
  if(!stage) return;
  if(!window.ScoutAvatar || !scoutManifest()){
    stage.innerHTML = ""; // manifest/renderer script not loaded yet
    return;
  }
  window.ScoutAvatar.render(stage, {
    gender: d.gender, hair: d.hair, hairColor: d.hairColor,
    skin: d.skin, outfit: d.outfit, accessories: d.accessories, name: d.characterName
  });
}

// ---------------- Draft editing ----------------

// Gender has its own setter because switching gender can leave `hair`
// pointing at a style id that only exists for the other gender.
function setCharacterGender(gender){
  if(!characterCreatorDraft) characterCreatorDraft = defaultCharacterDraft();
  characterCreatorDraft.gender = gender;
  const m = scoutManifest();
  const hs = m && m.hairstyles[gender];
  if(hs && !hs.some(h => h.id === characterCreatorDraft.hair)){
    characterCreatorDraft.hair = hs[0].id;
  }
  renderCharacterCreatorScreen();
}

function setCharacterDraftField(field, value){
  if(!characterCreatorDraft) characterCreatorDraft = defaultCharacterDraft();
  characterCreatorDraft[field] = value;
  renderCharacterCreatorScreen();
}

function toggleCharacterAccessory(id){
  if(!characterCreatorDraft) characterCreatorDraft = defaultCharacterDraft();
  const idx = characterCreatorDraft.accessories.indexOf(id);
  if(idx === -1) characterCreatorDraft.accessories.push(id);
  else characterCreatorDraft.accessories.splice(idx, 1);
  renderCharacterCreatorScreen();
}

function onCharacterNameInput(value){
  if(!characterCreatorDraft) characterCreatorDraft = defaultCharacterDraft();
  characterCreatorDraft.characterName = value.slice(0, 16);
}

function randomizeCharacterDraft(){
  const m = scoutManifest();
  if(!m) return;
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const gender = pick(m.genders).id;
  const hs = m.hairstyles[gender];
  const allAccIds = m.accessories.map(a => a.id);
  const randomAccessories = allAccIds.filter(() => Math.random() > 0.5);
  characterCreatorDraft = {
    schemaVersion: CHARACTER_SCHEMA_VERSION,
    characterName: characterCreatorDraft ? characterCreatorDraft.characterName : defaultCharacterDraft().characterName,
    gender,
    hair: pick(hs).id,
    hairColor: pick(m.hairColors).id,
    skin: pick(m.skinTones).id,
    outfit: m.outfits[0].id,
    accessories: randomAccessories,
    createdAt: characterCreatorDraft ? characterCreatorDraft.createdAt : new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  renderCharacterCreatorScreen();
}

// ---------------- Save / conflict handling ----------------

// Confirm button — saves the draft, with a conflict check against whatever
// is CURRENTLY on disk (not just what was loaded when the screen opened),
// so a second tab's edits are never silently overwritten.
function confirmCharacterDraft(){
  if(!currentUser){
    console.warn("confirmCharacterDraft: no logged-in user, cannot save");
    return;
  }
  if(!characterCreatorDraft.characterName || !characterCreatorDraft.characterName.trim()){
    characterCreatorDraft.characterName = defaultCharacterDraft().characterName;
  }

  const key = characterStorageKeyFor(currentUser.id);
  let currentOnDisk = null;
  try {
    const raw = localStorage.getItem(key);
    if(raw) currentOnDisk = JSON.parse(raw);
  } catch(e){ currentOnDisk = null; }

  const diskUpdatedAt = currentOnDisk && isValidCharacterData(currentOnDisk) ? currentOnDisk.updatedAt : null;

  if(playerCharacterLoadedAt && diskUpdatedAt && diskUpdatedAt !== playerCharacterLoadedAt){
    // Another tab saved something after we loaded — do not overwrite silently.
    characterConflictPending = { local: { ...characterCreatorDraft }, remote: currentOnDisk };
    renderCharacterConflictDialog();
    return;
  }

  writeCharacterToStorage(characterCreatorDraft);
}

function writeCharacterToStorage(data){
  data.updatedAt = new Date().toISOString();
  const key = characterStorageKeyFor(currentUser.id);
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch(e){
    console.warn("writeCharacterToStorage failed:", e);
    return;
  }
  playerCharacter = data;
  playerCharacterLoadedAt = data.updatedAt;
  characterCreatorDraft = null;
  characterConflictPending = null;

  if(preCharacterCreatorScreenId){
    reactivateScreen(preCharacterCreatorScreenId);
    preCharacterCreatorScreenId = null;
  } else {
    goTo("screen-intro-video"); // main-flow first-time creation continues the normal onboarding
  }
}

function renderCharacterConflictDialog(){
  const box = document.getElementById("cc-conflict-dialog");
  if(!box || !characterConflictPending) return;
  box.style.display = "flex";
}

function resolveCharacterConflict(choice){
  if(!characterConflictPending) return;
  const box = document.getElementById("cc-conflict-dialog");
  if(box) box.style.display = "none";

  if(choice === "loadLatest"){
    const remote = characterConflictPending.remote;
    characterCreatorDraft = { ...remote };
    playerCharacter = remote;
    playerCharacterLoadedAt = remote.updatedAt;
    characterConflictPending = null;
    renderCharacterCreatorScreen();
  } else if(choice === "keepMine"){
    const local = characterConflictPending.local;
    characterConflictPending = null;
    writeCharacterToStorage(local);
  }
}
