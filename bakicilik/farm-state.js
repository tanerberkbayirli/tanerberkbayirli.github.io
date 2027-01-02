/**
 * farm-state.js — Production client-local state & storage layer for Bakicilik.
 *
 * - Exposes window.BakicilikState (vanilla JS, zero external libraries).
 * - Owner authorization remains in the existing lobby; NO secret/auth data is stored.
 * - Client-local persistence only (localStorage) until a backend is configured;
 *   no shared cloud sync and no transient in-memory persistence hiding write errors.
 * - Schema v1: starts with 30 coins and one baby seal; no death or missed-day penalties.
 */
(function (root) {
  'use strict';

  var SCHEMA_VERSION = 1;
  var STORAGE_PREFIX = 'bakicilik:farm:v1:';
  var STARTING_COINS = 30;
  var MAX_COINS = 999999;
  var MAX_XP = 1000000;
  var MAX_ANIMALS = 15;
  var MAX_DECORATIONS = 100;
  var MS_PER_DAY = 86400000;

  var FARM_CODE_RE = /^[A-Za-z0-9_-]{1,48}$/;
  var FORBIDDEN_KEY_RE = /(password|passwd|secret|authToken|accessToken|refreshToken|session|cookie|apiKey|credential|ownerPin|^auth$|^token$|^pin$)/i;

  var SPECIES = Object.freeze(['seal', 'cat', 'panda', 'flamingo', 'otter', 'dog', 'fox', 'hamster', 'hedgehog', 'rabbit', 'squirrel', 'beaver', 'raccoon']);
  var PERSONALITIES = Object.freeze(['curious', 'playful', 'gentle', 'sleepy', 'cheerful']);
  var AGE_STAGES = Object.freeze(['baby', 'child', 'juvenile', 'adult', 'elder']);
  var NEED_KEYS = Object.freeze(['hunger', 'happiness', 'cleanliness', 'energy']);
  var PROGRESS_KEYS = Object.freeze(['totalCareActions', 'feeds', 'plays', 'cleans', 'rests', 'pets', 'adoptions']);

  var TOP_LEVEL_KEYS = Object.freeze([
    'farmCode', 'version', 'createdAt', 'updatedAt', 'coins',
    'animals', 'decorations', 'tasks', 'inventory'
  ]);
  var ANIMAL_KEYS = Object.freeze([
    'id', 'species', 'name', 'createdAt', 'careXp',
    'trust', 'needs', 'accessory', 'personality'
  ]);
  var DECORATION_KEYS = Object.freeze(['id', 'type', 'x', 'z', 'rotation']);
  var TASKS_KEYS = Object.freeze(['completed', 'progress']);
  var INVENTORY_KEYS = Object.freeze(['items', 'accessories', 'decorations']);

  var GROWTH_CONFIG = Object.freeze({ days:Object.freeze([0,1,4,13,40]) });

  var ADOPTION_COSTS = Object.freeze({
    seal: 25,
    cat: 20,
    panda: 0, flamingo: 0, otter: 0, dog: 0, fox: 0, hamster: 0, hedgehog: 0, rabbit: 0, squirrel: 0, beaver: 0, raccoon: 0
  });

  var CARE_ACTIONS = Object.freeze({
    feed:  Object.freeze({ needs: Object.freeze({ hunger: 28, happiness: 6, energy: 4 }), careXp: 10, trust: 4, coins: 4, stat: 'feeds' }),
    play:  Object.freeze({ needs: Object.freeze({ happiness: 26, energy: -8, cleanliness: -4 }), careXp: 12, trust: 6, coins: 5, stat: 'plays' }),
    clean: Object.freeze({ needs: Object.freeze({ cleanliness: 32, happiness: 8 }), careXp: 10, trust: 4, coins: 4, stat: 'cleans' }),
    rest:  Object.freeze({ needs: Object.freeze({ energy: 35, happiness: 4 }), careXp: 8, trust: 3, coins: 3, stat: 'rests' }),
    pet:   Object.freeze({ needs: Object.freeze({ happiness: 14 }), careXp: 6, trust: 5, coins: 2, stat: 'pets' })
  });

  var ERROR_CODES = Object.freeze({
    INVALID_FARM_CODE: 'INVALID_FARM_CODE',
    FARM_CODE_MISMATCH: 'FARM_CODE_MISMATCH',
    INVALID_STATE: 'INVALID_STATE',
    STORAGE_UNAVAILABLE: 'STORAGE_UNAVAILABLE',
    STORAGE_READ_FAILED: 'STORAGE_READ_FAILED',
    STORAGE_WRITE_FAILED: 'STORAGE_WRITE_FAILED',
    CORRUPT_JSON: 'CORRUPT_JSON',
    UNSUPPORTED_VERSION: 'UNSUPPORTED_VERSION',
    STORED_FARM_CODE_MISMATCH: 'STORED_FARM_CODE_MISMATCH',
    INVALID_STORED_STATE: 'INVALID_STORED_STATE',
    EXISTING_DATA_PROTECTED: 'EXISTING_DATA_PROTECTED',
    STALE_PERSISTED_STATE: 'STALE_PERSISTED_STATE',
    RESET_FAILED: 'RESET_FAILED'
  });

  function BakicilikStorageError(code, message, details) {
    Error.call(this, message);
    this.name = 'BakicilikStorageError';
    this.code = code;
    this.message = message;
    if (details && typeof details === 'object') {
      if (details.farmCode !== undefined) this.farmCode = details.farmCode;
      if (details.storageKey !== undefined) this.storageKey = details.storageKey;
      if (details.rawPayload !== undefined) this.rawPayload = details.rawPayload;
      if (details.foundVersion !== undefined) this.foundVersion = details.foundVersion;
      if (details.expectedVersion !== undefined) this.expectedVersion = details.expectedVersion;
      if (details.foundFarmCode !== undefined) this.foundFarmCode = details.foundFarmCode;
      if (details.validationErrors !== undefined) this.validationErrors = details.validationErrors;
      if (details.cause !== undefined) this.cause = details.cause;
    }
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, BakicilikStorageError);
    }
  }
  BakicilikStorageError.prototype = Object.create(Error.prototype);
  BakicilikStorageError.prototype.constructor = BakicilikStorageError;

  // Fail-closed latch per exact storage key: records uncommitted write failures so
  // subsequent load() never silently returns stale persisted data as if current.
  var writeFailureByKey = Object.create(null);

  /* ---------- Utilities & Guards ---------- */

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function isUnsafeKey(key) {
    return key === '__proto__' || key === 'constructor' || key === 'prototype';
  }

  function isPlainObject(v) {
    return v !== null && typeof v === 'object' && !Array.isArray(v);
  }

  function clamp(value, min, max) {
    var n = Number(value);
    if (!Number.isFinite(n)) return min;
    return Math.min(max, Math.max(min, n));
  }

  function clampInt(value, min, max, fallback) {
    var n = Number(value);
    if (!Number.isFinite(n)) return fallback !== undefined ? fallback : min;
    return Math.min(max, Math.max(min, Math.round(n)));
  }

  function toIso(value, fallbackMs) {
    if (typeof value === 'number' && Number.isFinite(value)) {
      return new Date(value).toISOString();
    }
    if (typeof value === 'string' && value.trim()) {
      var parsed = Date.parse(value);
      if (Number.isFinite(parsed)) return new Date(parsed).toISOString();
    }
    return new Date(fallbackMs !== undefined ? fallbackMs : Date.now()).toISOString();
  }

  function sanitizeText(value, maxLen, fallback) {
    if (typeof value !== 'string') return fallback;
    var trimmed = value.trim().replace(/[\u0000-\u001F\u007F]/g, '');
    return trimmed ? trimmed.slice(0, maxLen) : fallback;
  }

  function isCleanText(value, maxLen) {
    if (typeof value !== 'string') return false;
    var trimmed = value.trim();
    if (!trimmed || trimmed !== value || trimmed.length > maxLen) return false;
    return !/[\u0000-\u001F\u007F]/.test(value);
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function makeId(prefix, nowMs) {
    var rand = Math.floor(Math.random() * 1e6).toString(36);
    return prefix + '_' + (nowMs || Date.now()).toString(36) + '_' + rand;
  }

  function checkObjectKeys(obj, allowedKeys, path, errors) {
    var keys = Object.keys(obj);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (FORBIDDEN_KEY_RE.test(k)) {
        errors.push('Disallowed secret/auth key "' + path + k + '".');
      } else if (allowedKeys && allowedKeys.indexOf(k) === -1) {
        errors.push('Unexpected key "' + path + k + '".');
      }
    }
  }

  /* ---------- Strict Farm Code & Storage Key ---------- */

  function isValidFarmCode(farmCode) {
    return typeof farmCode === 'string' && FARM_CODE_RE.test(farmCode);
  }

  function normalizeFarmCode(farmCode) {
    if (!isValidFarmCode(farmCode)) {
      throw new BakicilikStorageError(
        ERROR_CODES.INVALID_FARM_CODE,
        'Invalid farmCode: expected 1-48 chars of [A-Za-z0-9_-] with no whitespace or aliasing.',
        { farmCode: farmCode }
      );
    }
    return farmCode; // Exact token preserved verbatim.
  }

  function storageKey(farmCode) {
    return STORAGE_PREFIX + normalizeFarmCode(farmCode);
  }

  /* ---------- Factories & Age Stage ---------- */

  function createStarterSeal(nowMs) {
    return {
      id: 'seal-starter',
      species: 'seal',
      name: 'Pofuduk',
      createdAt: toIso(nowMs),
      careXp: 0,
      trust: 20,
      needs: { hunger: 75, happiness: 80, cleanliness: 85, energy: 80 },
      accessory: null,
      personality: 'curious'
    };
  }

  function createEmptyTasks() {
    return {
      completed: {},
      progress: {
        totalCareActions: 0,
        feeds: 0,
        plays: 0,
        cleans: 0,
        rests: 0,
        pets: 0,
        adoptions: 0
      }
    };
  }

  function createStarterInventory() {
    return {
      items: { fish: 3 },
      accessories: [],
      decorations: {}
    };
  }

  function initial(farmCode, now) {
    var code = normalizeFarmCode(farmCode);
    var nowMs = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
    var iso = toIso(nowMs);
    const state={
      farmCode: code,
      version: SCHEMA_VERSION,
      createdAt: iso,
      updatedAt: iso,
      coins: STARTING_COINS,
      animals: [createStarterSeal(nowMs)],
      decorations: [],
      tasks: createEmptyTasks(),
      inventory: createStarterInventory()
    };
    seedAge(state,0,nowMs,false);return state;
  }

  // v1 stays readable by earlier clients. The three growth marks live beside
  // the existing per-slot sleep clocks. No timer writes or streak resets.
  const slots = new WeakMap();
  const bits = {feed:1, clean:2, play:4, pet:8, rest:16};
  function linkAge(animal,marks,i){ slots.set(animal,{marks,i}) }
  function seedAge(state,i,now,legacy){
    const a=state.animals[i],m=state.tasks.completed;
    linkAge(a,m,i);
    if(m['grow_at_'+i]!==undefined)return;
    const old=legacy?a.careXp+Math.max(0,now-Date.parse(a.createdAt))*15/MS_PER_DAY:0;
    m['grow_days_'+i]=old>=180?13:old>=60?4+Math.floor((old-60)*9/120):Math.floor(old*4/60);
    m['grow_at_'+i]=toIso(now);
    m['grow_mask_'+i]=0
  }
  function computeAgeStage(animal, now=Date.now(), marks, slot){
    const ref=slots.get(animal);
    const m=marks||ref?.marks||{},i=slot??ref?.i;
    const elapsedDays=Math.max(0,(now-Date.parse(animal.createdAt))/MS_PER_DAY);
    const careXp=animal.careXp;
    const cutoff=Date.parse(m['grow_at_'+i]);
    const mask=m['grow_mask_'+i]||0;
    const variety=Object.keys(bits).filter(k=>mask&bits[k]);
    const intervals=Number.isFinite(cutoff)?Math.max(0,Math.floor((now-cutoff)/MS_PER_DAY)):0;
    const finished=intervals>0;
    const points=elapsedDays*15+careXp;
    const earned=m['grow_days_'+i]??(points>=180?13:points>=60?4:0);
    const days=Math.min(40,earned+Number(finished&&variety.length>=3));
    const index=days>=40?4:days>=13?3:days>=4?2:days>=1?1:0;
    const start=GROWTH_CONFIG.days[index],target=GROWTH_CONFIG.days[index+1]||40;
    return {stage:AGE_STAGES[index],stageIndex:index,careXp,elapsedDays,growthPoints:days,
      nextStage:AGE_STAGES[index+1]||null,progressToNext:index===4?1:(days-start)/(target-start),
      windowEnded:finished,remaining:target-days,mask:finished?0:mask,
      readyAt:!Number.isFinite(cutoff)?0:cutoff+(intervals+1)*MS_PER_DAY,actions:finished?[]:variety}
  }
  function recordDay(s,i,key,now){
    seedAge(s,i,now,true);
    const m=s.tasks.completed,stage=computeAgeStage(s.animals[i],now,m,i);
    if(stage.windowEnded){
      m['grow_days_'+i]=stage.growthPoints;
      m['grow_at_'+i]=toIso(stage.readyAt-MS_PER_DAY)
    }
    const reward=!(stage.mask&bits[key]);
    m['grow_mask_'+i]=stage.mask|bits[key];
    return reward
  }


  /* ---------- Strict Schema v1 Validation ---------- */

  function validateAnimal(raw, index, errors) {
    var prefix = 'animals[' + index + ']';
    if (!isPlainObject(raw)) {
      errors.push(prefix + ' must be an object.');
      return null;
    }
    checkObjectKeys(raw, ANIMAL_KEYS, prefix + '.', errors);

    if (!isCleanText(raw.id, 64)) errors.push(prefix + '.id must be a clean non-empty string (<= 64 chars).');
    if (SPECIES.indexOf(raw.species) === -1) errors.push(prefix + '.species is not supported.');
    if (!isCleanText(raw.name, 24)) errors.push(prefix + '.name must be a clean non-empty string (<= 24 chars).');
    if (typeof raw.createdAt !== 'string' || !Number.isFinite(Date.parse(raw.createdAt))) {
      errors.push(prefix + '.createdAt must be a valid ISO date string.');
    }
    if (!Number.isInteger(raw.careXp) || raw.careXp < 0 || raw.careXp > MAX_XP) {
      errors.push(prefix + '.careXp must be an integer in [0, ' + MAX_XP + '].');
    }
    if (!Number.isInteger(raw.trust) || raw.trust < 0 || raw.trust > 100) {
      errors.push(prefix + '.trust must be an integer in [0, 100].');
    }

    var needs = {};
    if (!isPlainObject(raw.needs)) {
      errors.push(prefix + '.needs must be an object.');
    } else {
      checkObjectKeys(raw.needs, NEED_KEYS, prefix + '.needs.', errors);
      for (var i = 0; i < NEED_KEYS.length; i++) {
        var nk = NEED_KEYS[i];
        var nv = raw.needs[nk];
        if (!Number.isInteger(nv) || nv < 0 || nv > 100) {
          errors.push(prefix + '.needs.' + nk + ' must be an integer in [0, 100].');
        } else {
          needs[nk] = nv;
        }
      }
    }

    if (raw.accessory !== null && !isCleanText(raw.accessory, 32)) {
      errors.push(prefix + '.accessory must be null or a clean string (<= 32 chars).');
    }
    if (PERSONALITIES.indexOf(raw.personality) === -1) {
      errors.push(prefix + '.personality is invalid.');
    }

    return {
      id: raw.id,
      species: raw.species,
      name: raw.name,
      createdAt: raw.createdAt,
      careXp: raw.careXp,
      trust: raw.trust,
      needs: needs,
      accessory: raw.accessory,
      personality: raw.personality
    };
  }

  function validateDecoration(raw, index, errors) {
    var prefix = 'decorations[' + index + ']';
    if (!isPlainObject(raw)) {
      errors.push(prefix + ' must be an object.');
      return null;
    }
    checkObjectKeys(raw, DECORATION_KEYS, prefix + '.', errors);

    if (!isCleanText(raw.id, 64)) errors.push(prefix + '.id must be a clean non-empty string (<= 64 chars).');
    if (!isCleanText(raw.type, 32)) errors.push(prefix + '.type must be a clean non-empty string (<= 32 chars).');
    if (typeof raw.x !== 'number' || !Number.isFinite(raw.x) || raw.x < -100 || raw.x > 100) {
      errors.push(prefix + '.x must be a finite number in [-100, 100].');
    }
    if (typeof raw.z !== 'number' || !Number.isFinite(raw.z) || raw.z < -100 || raw.z > 100) {
      errors.push(prefix + '.z must be a finite number in [-100, 100].');
    }
    if (typeof raw.rotation !== 'number' || !Number.isFinite(raw.rotation) || raw.rotation < -360 || raw.rotation > 360) {
      errors.push(prefix + '.rotation must be a finite number in [-360, 360].');
    }

    return {
      id: raw.id,
      type: raw.type,
      x: raw.x,
      z: raw.z,
      rotation: raw.rotation
    };
  }

  function validateCountMap(raw, maxVal, path, errors) {
    var out = {};
    if (!isPlainObject(raw)) {
      errors.push(path + ' must be an object.');
      return out;
    }
    var keys = Object.keys(raw);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (isUnsafeKey(k) || FORBIDDEN_KEY_RE.test(k) || !isCleanText(k, 32)) {
        errors.push('Invalid key "' + path + '.' + k + '".');
        continue;
      }
      var v = raw[k];
      if (!Number.isInteger(v) || v < 0 || v > maxVal) {
        errors.push(path + '.' + k + ' must be an integer in [0, ' + maxVal + '].');
      } else {
        out[k] = v;
      }
    }
    return out;
  }

  /**
   * Strictly validates a Schema v1 state without silently repairing malformed data.
   * Returns { valid: true, errors: [], state: clonedCleanState } when valid,
   * or { valid: false, errors: [...], state: null } when invalid.
   */
  function validate(input) {
    var errors = [];

    if (!isPlainObject(input)) {
      return { valid: false, errors: ['State must be a plain object.'], state: null };
    }

    checkObjectKeys(input, TOP_LEVEL_KEYS, '', errors);

    var farmCode = isValidFarmCode(input.farmCode) ? input.farmCode : null;
    if (!farmCode) {
      errors.push('farmCode must match /^[A-Za-z0-9_-]{1,48}$/.');
    }

    if (input.version !== SCHEMA_VERSION) {
      errors.push('version must equal ' + SCHEMA_VERSION + '.');
    }

    if (typeof input.createdAt !== 'string' || !Number.isFinite(Date.parse(input.createdAt))) {
      errors.push('createdAt must be a valid ISO date string.');
    }
    if (typeof input.updatedAt !== 'string' || !Number.isFinite(Date.parse(input.updatedAt))) {
      errors.push('updatedAt must be a valid ISO date string.');
    }

    if (!Number.isInteger(input.coins) || input.coins < 0 || input.coins > MAX_COINS) {
      errors.push('coins must be an integer in [0, ' + MAX_COINS + '].');
    }

    // Animals (always >= 1; no death state).
    var animals = [];
    var seenIds = Object.create(null);
    if (!Array.isArray(input.animals) || input.animals.length === 0) {
      errors.push('animals must be a non-empty array.');
    } else {
      if (input.animals.length > MAX_ANIMALS) {
        errors.push('animals exceeds max capacity of ' + MAX_ANIMALS + '.');
      }
      for (var a = 0; a < input.animals.length; a++) {
        var cleanAnimal = validateAnimal(input.animals[a], a, errors);
        if (cleanAnimal && typeof cleanAnimal.id === 'string') {
          if (seenIds[cleanAnimal.id]) {
            errors.push('Duplicate animal id "' + cleanAnimal.id + '".');
          }
          seenIds[cleanAnimal.id] = true;
          animals.push(cleanAnimal);
        }
      }
    }

    // Decorations
    var decorations = [];
    var seenDecor = Object.create(null);
    if (!Array.isArray(input.decorations)) {
      errors.push('decorations must be an array.');
    } else {
      if (input.decorations.length > MAX_DECORATIONS) {
        errors.push('decorations exceeds max capacity of ' + MAX_DECORATIONS + '.');
      }
      for (var d = 0; d < input.decorations.length; d++) {
        var cleanDecor = validateDecoration(input.decorations[d], d, errors);
        if (cleanDecor && typeof cleanDecor.id === 'string') {
          if (seenDecor[cleanDecor.id]) {
            errors.push('Duplicate decoration id "' + cleanDecor.id + '".');
          }
          seenDecor[cleanDecor.id] = true;
          decorations.push(cleanDecor);
        }
      }
    }

    // Tasks / Progress
    var tasks = { completed: {}, progress: {} };
    if (!isPlainObject(input.tasks)) {
      errors.push('tasks must be an object.');
    } else {
      checkObjectKeys(input.tasks, TASKS_KEYS, 'tasks.', errors);
      if (!isPlainObject(input.tasks.completed)) {
        errors.push('tasks.completed must be an object.');
      } else {
        var tKeys = Object.keys(input.tasks.completed);
        for (var t = 0; t < tKeys.length; t++) {
          var tk = tKeys[t];
          if (isUnsafeKey(tk) || FORBIDDEN_KEY_RE.test(tk) || !isCleanText(tk, 48)) {
            errors.push('Invalid task id "tasks.completed.' + tk + '".');
            continue;
          }
          var tv = input.tasks.completed[tk];
          var validVal = tv === true ||
            (typeof tv === 'string' && Number.isFinite(Date.parse(tv))) ||
            (Number.isInteger(tv) && tv >= 0 && tv <= MAX_XP);
          if (!validVal) {
            errors.push('tasks.completed.' + tk + ' must be true, ISO timestamp, or non-negative integer.');
          } else {
            tasks.completed[tk] = tv;
          }
        }
      }

      if (!isPlainObject(input.tasks.progress)) {
        errors.push('tasks.progress must be an object.');
      } else {
        checkObjectKeys(input.tasks.progress, PROGRESS_KEYS, 'tasks.progress.', errors);
        for (var p = 0; p < PROGRESS_KEYS.length; p++) {
          var pk = PROGRESS_KEYS[p];
          var pv = input.tasks.progress[pk];
          if (!Number.isInteger(pv) || pv < 0 || pv > MAX_XP) {
            errors.push('tasks.progress.' + pk + ' must be an integer in [0, ' + MAX_XP + '].');
          } else {
            tasks.progress[pk] = pv;
          }
        }
      }
    }

    for(const key of Object.keys(tasks.completed)){
      if(!/^(grow|bonus)_/.test(key))continue;
      const match=/^(grow_at|grow_mask|grow_days|bonus_treat|bonus_fun)_([0-9]|1[0-4])$/.exec(key);
      if(!match||Number(match[2])>=animals.length){errors.push('Invalid animal clock.');continue}
      const [,tag,index]=match,m=tasks.completed,n=m[key];
      if(['grow_at','grow_days','grow_mask'].some(t=>m[t+'_'+index]===undefined)||
          (tag==='grow_mask'||tag==='grow_days'?!Number.isInteger(n)||n>(tag==='grow_days'?40:31):typeof n!=='string'))
        errors.push('Invalid growth marks.');
    }

    // Inventory
    var inventory = { items: {}, accessories: [], decorations: {} };
    if (!isPlainObject(input.inventory)) {
      errors.push('inventory must be an object.');
    } else {
      checkObjectKeys(input.inventory, INVENTORY_KEYS, 'inventory.', errors);
      inventory.items = validateCountMap(input.inventory.items, 9999, 'inventory.items', errors);
      inventory.decorations = validateCountMap(input.inventory.decorations, 999, 'inventory.decorations', errors);
      if (!Array.isArray(input.inventory.accessories)) {
        errors.push('inventory.accessories must be an array.');
      } else {
        var seenAcc = Object.create(null);
        for (var acc = 0; acc < input.inventory.accessories.length; acc++) {
          var accId = input.inventory.accessories[acc];
          if (!isCleanText(accId, 32) || isUnsafeKey(accId) || FORBIDDEN_KEY_RE.test(accId)) {
            errors.push('inventory.accessories[' + acc + '] is invalid.');
          } else if (seenAcc[accId]) {
            errors.push('Duplicate accessory "' + accId + '" in inventory.accessories.');
          } else {
            seenAcc[accId] = true;
            inventory.accessories.push(accId);
          }
        }
      }
    }

    if (errors.length > 0) {
      return { valid: false, errors: errors, state: null };
    }

    animals.forEach((a,i)=>linkAge(a,tasks.completed,i));
    return {
      valid: true,
      errors: [],
      state: {
        farmCode: farmCode,
        version: SCHEMA_VERSION,
        createdAt: input.createdAt,
        updatedAt: input.updatedAt,
        coins: input.coins,
        animals: animals,
        decorations: decorations,
        tasks: tasks,
        inventory: inventory
      }
    };
  }

  /* ---------- Strict Client-Local Storage (Isolated per Exact farmCode) ---------- */

  function requireLocalStorage(code, key) {
    var ls;
    try {
      ls = typeof root !== 'undefined' && root ? root.localStorage : null;
    } catch (err) {
      throw new BakicilikStorageError(
        ERROR_CODES.STORAGE_UNAVAILABLE,
        'localStorage access denied.',
        { farmCode: code, storageKey: key, cause: err }
      );
    }
    if (!ls || typeof ls.getItem !== 'function' || typeof ls.setItem !== 'function') {
      throw new BakicilikStorageError(
        ERROR_CODES.STORAGE_UNAVAILABLE,
        'Client-local localStorage is unavailable.',
        { farmCode: code, storageKey: key }
      );
    }
    return ls;
  }

  function readRawPayload(ls, code, key) {
    try {
      return ls.getItem(key);
    } catch (err) {
      throw new BakicilikStorageError(
        ERROR_CODES.STORAGE_READ_FAILED,
        'Failed to read farm state from localStorage.',
        { farmCode: code, storageKey: key, cause: err }
      );
    }
  }

  function parseStoredPayload(code, key, raw) {
    var parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      throw new BakicilikStorageError(
        ERROR_CODES.CORRUPT_JSON,
        'Stored farm payload is malformed JSON.',
        { farmCode: code, storageKey: key, rawPayload: raw, cause: err }
      );
    }

    if (!isPlainObject(parsed)) {
      throw new BakicilikStorageError(
        ERROR_CODES.INVALID_STORED_STATE,
        'Stored farm payload must be a JSON object.',
        { farmCode: code, storageKey: key, rawPayload: raw }
      );
    }

    if (parsed.version !== SCHEMA_VERSION) {
      throw new BakicilikStorageError(
        ERROR_CODES.UNSUPPORTED_VERSION,
        'Unsupported stored schema version ' + String(parsed.version) + ' (expected ' + SCHEMA_VERSION + ').',
        {
          farmCode: code,
          storageKey: key,
          rawPayload: raw,
          foundVersion: parsed.version,
          expectedVersion: SCHEMA_VERSION
        }
      );
    }

    if (parsed.farmCode !== code) {
      throw new BakicilikStorageError(
        ERROR_CODES.STORED_FARM_CODE_MISMATCH,
        'Stored payload farmCode does not match requested farmCode.',
        { farmCode: code, storageKey: key, rawPayload: raw, foundFarmCode: parsed.farmCode }
      );
    }

    var checked = validate(parsed);
    if (!checked.valid) {
      throw new BakicilikStorageError(
        ERROR_CODES.INVALID_STORED_STATE,
        'Stored farm payload failed schema validation.',
        {
          farmCode: code,
          storageKey: key,
          rawPayload: raw,
          validationErrors: checked.errors
        }
      );
    }

    return checked.state;
  }

  function load(farmCode) {
    var code = normalizeFarmCode(farmCode);
    var key = storageKey(code);
    var ls = requireLocalStorage(code, key);
    var raw = readRawPayload(ls, code, key);

    if (hasOwn(writeFailureByKey, key)) {
      throw new BakicilikStorageError(
        ERROR_CODES.STALE_PERSISTED_STATE,
        'Persisted farm state is stale after a failed write; retry save() or explicitly reset().',
        {
          farmCode: code,
          storageKey: key,
          rawPayload: raw,
          cause: writeFailureByKey[key]
        }
      );
    }

    if (raw === null) {
      return initial(code);
    }

    // No missed-day penalties: elapsed offline days never deduct stats or coins.
    const state=parseStoredPayload(code,key,raw);
    if(state.animals.some((a,i)=>!state.tasks.completed['grow_at_'+i])){
      const anchor='bakicilik.growth.v1.'+code;
      let now=Number(ls.getItem(anchor));
      if(!Number.isFinite(now)||now<=0){now=Date.now();try{ls.setItem(anchor,String(now))}catch{}}
      state.animals.forEach((a,i)=>seedAge(state,i,Math.max(now,Date.parse(a.createdAt)),true))
    }
    return state;
  }

  function save(farmCode, state, now) {
    var code, key, ls;
    try {
      code = normalizeFarmCode(farmCode);
      key = storageKey(code);
      ls = requireLocalStorage(code, key);
    } catch (err) {
      return { ok: false, state: null, persistence: 'none', error: err };
    }

    if (!isPlainObject(state)) {
      return {
        ok: false,
        state: null,
        persistence: 'none',
        error: new BakicilikStorageError(
          ERROR_CODES.INVALID_STATE,
          'State must be a plain object.',
          { farmCode: code, storageKey: key, validationErrors: ['State must be a plain object.'] }
        )
      };
    }

    if (state.farmCode !== code) {
      return {
        ok: false,
        state: null,
        persistence: 'none',
        error: new BakicilikStorageError(
          ERROR_CODES.FARM_CODE_MISMATCH,
          'State farmCode does not exactly match target farmCode.',
          { farmCode: code, storageKey: key, foundFarmCode: state.farmCode }
        )
      };
    }

    var inputCheck = validate(state);
    if (!inputCheck.valid) {
      return {
        ok: false,
        state: null,
        persistence: 'none',
        error: new BakicilikStorageError(
          ERROR_CODES.INVALID_STATE,
          'Refusing to save invalid farm state.',
          { farmCode: code, storageKey: key, validationErrors: inputCheck.errors }
        )
      };
    }

    // Protect existing malformed or unsupported stored payload from silent overwrite.
    var existingRaw;
    try {
      existingRaw = readRawPayload(ls, code, key);
    } catch (readErr) {
      return { ok: false, state: null, persistence: 'none', error: readErr };
    }

    if (existingRaw !== null) {
      try {
        parseStoredPayload(code, key, existingRaw);
      } catch (existingErr) {
        return {
          ok: false,
          state: null,
          persistence: 'none',
          error: new BakicilikStorageError(
            ERROR_CODES.EXISTING_DATA_PROTECTED,
            'Refusing to overwrite malformed or unsupported stored payload; call reset() explicitly to replace.',
            {
              farmCode: code,
              storageKey: key,
              rawPayload: existingRaw,
              cause: existingErr
            }
          )
        };
      }
    }

    var nowMs = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
    var toPersist = deepClone(inputCheck.state);
    toPersist.updatedAt = toIso(nowMs);
    toPersist.animals.forEach((a,i)=>linkAge(a,toPersist.tasks.completed,i));
    var serialized = JSON.stringify(toPersist);

    try {
      ls.setItem(key, serialized);
    } catch (err) {
      var writeErr = new BakicilikStorageError(
        ERROR_CODES.STORAGE_WRITE_FAILED,
        'Failed to persist farm state to localStorage.',
        { farmCode: code, storageKey: key, cause: err }
      );
      writeFailureByKey[key] = writeErr;
      return { ok: false, state: null, persistence: 'none', error: writeErr };
    }

    delete writeFailureByKey[key];
    return { ok: true, state: toPersist, persistence: 'localStorage', error: null };
  }

  function reset(farmCode, now) {
    var code = normalizeFarmCode(farmCode);
    var key = storageKey(code);
    var ls = requireLocalStorage(code, key);
    var fresh = initial(code, now);
    var serialized = JSON.stringify(fresh);

    try {
      // Single atomic write: prior payload stays intact if setItem throws.
      ls.setItem(key, serialized);
    } catch (err) {
      throw new BakicilikStorageError(
        ERROR_CODES.RESET_FAILED,
        'Failed to atomically persist fresh reset state to localStorage.',
        { farmCode: code, storageKey: key, cause: err }
      );
    }

    delete writeFailureByKey[key];
    return fresh;
  }

  /* ---------- Pure Gameplay Transition Helpers ---------- */

  function earnCoins(state, amount, now) {
    var checked = validate(state);
    if (!checked.valid) {
      return { ok: false, state: null, balance: null, delta: 0, error: 'invalid_state', validationErrors: checked.errors };
    }
    var base = checked.state;
    if (typeof amount !== 'number' || !Number.isInteger(amount) || amount <= 0) {
      return { ok: false, state: base, balance: base.coins, delta: 0, error: 'invalid_amount' };
    }
    var prev = base.coins;
    base.coins = clampInt(prev + amount, 0, MAX_COINS, prev);
    base.updatedAt = toIso(now);
    return { ok: true, state: base, balance: base.coins, delta: base.coins - prev, error: null };
  }

  function spendCoins(state, amount, now) {
    var checked = validate(state);
    if (!checked.valid) {
      return { ok: false, state: null, balance: null, delta: 0, error: 'invalid_state', validationErrors: checked.errors };
    }
    var base = checked.state;
    if (typeof amount !== 'number' || !Number.isInteger(amount) || amount <= 0) {
      return { ok: false, state: base, balance: base.coins, delta: 0, error: 'invalid_amount' };
    }
    if (base.coins < amount) {
      return { ok: false, state: base, balance: base.coins, delta: 0, error: 'insufficient_coins' };
    }
    base.coins = clampInt(base.coins - amount, 0, MAX_COINS, 0);
    base.updatedAt = toIso(now);
    return { ok: true, state: base, balance: base.coins, delta: -amount, error: null };
  }

  function applyCareAction(state, animalId, actionType, now) {
    var checked = validate(state);
    if (!checked.valid) {
      return { ok: false, state: null, animal: null, error: 'invalid_state', validationErrors: checked.errors };
    }
    var base = checked.state;
    if (typeof actionType !== 'string' || !hasOwn(CARE_ACTIONS, actionType)) {
      return { ok: false, state: base, animal: null, error: 'unknown_action' };
    }
    if (typeof animalId !== 'string' || !animalId) {
      return { ok: false, state: base, animal: null, error: 'animal_not_found' };
    }

    var spec = CARE_ACTIONS[actionType];
    var animal = null;
    for (var i = 0; i < base.animals.length; i++) {
      if (base.animals[i].id === animalId) {
        animal = base.animals[i];
        break;
      }
    }
    if (!animal) {
      return { ok: false, state: base, animal: null, error: 'animal_not_found' };
    }

    var needKeys = Object.keys(spec.needs);
    for (var k = 0; k < needKeys.length; k++) {
      var nk = needKeys[k];
      animal.needs[nk] = clampInt(animal.needs[nk] + spec.needs[nk], 0, 100, animal.needs[nk]);
    }

    const gained=recordDay(base,i,actionType,Number.isFinite(now)?now:Date.now())?spec.careXp:0;
    animal.careXp = clampInt(animal.careXp + gained, 0, MAX_XP, animal.careXp);
    animal.trust = clampInt(animal.trust + spec.trust, 0, 100, animal.trust);
    base.coins = clampInt(base.coins + spec.coins, 0, MAX_COINS, base.coins);
    base.tasks.progress.totalCareActions = clampInt(base.tasks.progress.totalCareActions + 1, 0, MAX_XP, 0);
    if (spec.stat && hasOwn(base.tasks.progress, spec.stat)) {
      base.tasks.progress[spec.stat] = clampInt(base.tasks.progress[spec.stat] + 1, 0, MAX_XP, 0);
    }
    base.updatedAt = toIso(now);

    return {
      ok: true,
      state: base,
      animal: animal,
      stage: computeAgeStage(animal, now),
      rewardCoins: spec.coins,
      xpGained: gained,
      trustGained: spec.trust,
      error: null
    };
  }

  function adoptAnimal(state, options, now) {
    var checked = validate(state);
    if (!checked.valid) {
      return { ok: false, state: null, animal: null, error: 'invalid_state', validationErrors: checked.errors };
    }
    var base = checked.state;
    if (!isPlainObject(options)) {
      return { ok: false, state: base, animal: null, error: 'invalid_options' };
    }

    var species = options.species;
    if (typeof species !== 'string' || SPECIES.indexOf(species) === -1 || !hasOwn(ADOPTION_COSTS, species)) {
      return { ok: false, state: base, animal: null, error: 'invalid_species' };
    }
    if (base.animals.length >= MAX_ANIMALS) {
      return { ok: false, state: base, animal: null, error: 'farm_full' };
    }

    var cost = options.cost !== undefined ? options.cost : ADOPTION_COSTS[species];
    if (typeof cost !== 'number' || !Number.isInteger(cost) || cost < 0) {
      return { ok: false, state: base, animal: null, error: 'invalid_cost' };
    }
    if (cost > 0) {
      var spent = spendCoins(base, cost, now);
      if (!spent.ok) {
        return { ok: false, state: base, animal: null, error: spent.error };
      }
      base = spent.state;
    }

    var nowMs = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
    var defaultName = species === 'cat' ? 'Pamuk' : 'Mavi';
    var personality = typeof options.personality === 'string' && PERSONALITIES.indexOf(options.personality) !== -1
      ? options.personality
      : PERSONALITIES[base.animals.length % PERSONALITIES.length];

    var newAnimal = {
      id: sanitizeText(options.id, 64, makeId(species, nowMs)),
      species: species,
      name: sanitizeText(options.name, 24, defaultName),
      createdAt: toIso(nowMs),
      careXp: 0,
      trust: 15,
      needs: { hunger: 75, happiness: 80, cleanliness: 85, energy: 80 },
      accessory: null,
      personality: personality
    };

    for (var i = 0; i < base.animals.length; i++) {
      if (base.animals[i].id === newAnimal.id) {
        newAnimal.id = makeId(species, nowMs);
        break;
      }
    }

    base.animals.push(newAnimal);
    seedAge(base,base.animals.length-1,nowMs,false);
    base.tasks.progress.adoptions = clampInt(base.tasks.progress.adoptions + 1, 0, MAX_XP, 0);
    base.updatedAt = toIso(nowMs);

    return { ok: true, state: base, animal: newAnimal, error: null };
  }

  function equipAccessory(state, animalId, accessory, now) {
    var checked = validate(state);
    if (!checked.valid) {
      return { ok: false, state: null, animal: null, error: 'invalid_state', validationErrors: checked.errors };
    }
    var base = checked.state;
    var target = null;
    for (var i = 0; i < base.animals.length; i++) {
      if (base.animals[i].id === animalId) {
        target = base.animals[i];
        break;
      }
    }
    if (!target) {
      return { ok: false, state: base, animal: null, error: 'animal_not_found' };
    }
    if (accessory === null || accessory === undefined) {
      target.accessory = null;
    } else if (typeof accessory === 'string') {
      var cleanAcc = sanitizeText(accessory, 32, '');
      if (!cleanAcc) {
        return { ok: false, state: base, animal: null, error: 'invalid_accessory' };
      }
      target.accessory = cleanAcc;
    } else {
      return { ok: false, state: base, animal: null, error: 'invalid_accessory' };
    }
    base.updatedAt = toIso(now);
    return { ok: true, state: base, animal: target, error: null };
  }

  function placeDecoration(state, decoration, now) {
    var checked = validate(state);
    if (!checked.valid) {
      return { ok: false, state: null, decoration: null, error: 'invalid_state', validationErrors: checked.errors };
    }
    var base = checked.state;
    if (!isPlainObject(decoration)) {
      return { ok: false, state: base, decoration: null, error: 'invalid_decoration' };
    }
    var type = sanitizeText(decoration.type, 32, '');
    if (!type) {
      return { ok: false, state: base, decoration: null, error: 'invalid_decoration_type' };
    }
    if (base.decorations.length >= MAX_DECORATIONS) {
      return { ok: false, state: base, decoration: null, error: 'decorations_full' };
    }

    var rawX = decoration.x === undefined ? 0 : decoration.x;
    var rawZ = decoration.z === undefined ? 0 : decoration.z;
    var rawRot = decoration.rotation === undefined ? 0 : decoration.rotation;
    if (
      typeof rawX !== 'number' || !Number.isFinite(rawX) ||
      typeof rawZ !== 'number' || !Number.isFinite(rawZ) ||
      typeof rawRot !== 'number' || !Number.isFinite(rawRot)
    ) {
      return { ok: false, state: base, decoration: null, error: 'invalid_coordinates' };
    }

    var nowMs = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
    var entry = {
      id: sanitizeText(decoration.id, 64, makeId('decor', nowMs)),
      type: type,
      x: Math.round(clamp(rawX, -100, 100) * 1000) / 1000,
      z: Math.round(clamp(rawZ, -100, 100) * 1000) / 1000,
      rotation: Math.round(clamp(rawRot, -360, 360) * 1000) / 1000
    };
    for (var i = 0; i < base.decorations.length; i++) {
      if (base.decorations[i].id === entry.id) {
        entry.id = makeId('decor', nowMs);
        break;
      }
    }
    base.decorations.push(entry);
    base.updatedAt = toIso(nowMs);
    return { ok: true, state: base, decoration: entry, error: null };
  }

  function removeDecoration(state, decorationId, now) {
    var checked = validate(state);
    if (!checked.valid) {
      return { ok: false, state: null, error: 'invalid_state', validationErrors: checked.errors };
    }
    var base = checked.state;
    var before = base.decorations.length;
    base.decorations = base.decorations.filter(function (d) { return d.id !== decorationId; });
    if (base.decorations.length === before) {
      return { ok: false, state: base, error: 'decoration_not_found' };
    }
    base.updatedAt = toIso(now);
    return { ok: true, state: base, error: null };
  }

  function completeTask(state, taskId, rewardCoins, now) {
    var checked = validate(state);
    if (!checked.valid) {
      return { ok: false, state: null, rewardCoins: 0, error: 'invalid_state', validationErrors: checked.errors };
    }
    var base = checked.state;
    var id = sanitizeText(taskId, 48, '');
    if (!id || isUnsafeKey(id) || FORBIDDEN_KEY_RE.test(id)) {
      return { ok: false, state: base, rewardCoins: 0, error: 'invalid_task_id' };
    }
    if (hasOwn(base.tasks.completed, id)) {
      return { ok: false, state: base, rewardCoins: 0, error: 'already_completed' };
    }
    var reward = rewardCoins === undefined ? 0 : rewardCoins;
    if (typeof reward !== 'number' || !Number.isInteger(reward) || reward < 0 || reward > MAX_COINS) {
      return { ok: false, state: base, rewardCoins: 0, error: 'invalid_reward' };
    }
    var iso = toIso(now);
    base.tasks.completed[id] = iso;
    if (reward > 0) {
      base.coins = clampInt(base.coins + reward, 0, MAX_COINS, base.coins);
    }
    base.updatedAt = iso;
    return { ok: true, state: base, rewardCoins: reward, error: null };
  }

  /* ---------- Public API ---------- */

  var api = Object.freeze({
    SCHEMA_VERSION: SCHEMA_VERSION,
    STARTING_COINS: STARTING_COINS,
    PERSISTENCE_MODE: 'client-local-only',
    SPECIES: SPECIES,
    PERSONALITIES: PERSONALITIES,
    AGE_STAGES: AGE_STAGES,
    GROWTH_CONFIG: GROWTH_CONFIG,
    ADOPTION_COSTS: ADOPTION_COSTS,
    CARE_ACTIONS: CARE_ACTIONS,
    ERROR_CODES: ERROR_CODES,
    StorageError: BakicilikStorageError,

    // Core state & storage API
    initial: initial,
    load: load,
    save: save,
    reset: reset,
    validate: validate,

    // Pure helpers
    isValidFarmCode: isValidFarmCode,
    normalizeFarmCode: normalizeFarmCode,
    storageKey: storageKey,
    clamp: clamp,
    computeAgeStage: computeAgeStage,
    applyCareAction: applyCareAction,
    adoptAnimal: adoptAnimal,
    earnCoins: earnCoins,
    spendCoins: spendCoins,
    equipAccessory: equipAccessory,
    placeDecoration: placeDecoration,
    removeDecoration: removeDecoration,
    completeTask: completeTask
  });

  if (typeof root !== 'undefined' && root) {
    root.BakicilikState = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
