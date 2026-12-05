(function () {
    'use strict';

    if (window.__BAMBI_OBEYS_CORE_LOADED__) return;
    window.__BAMBI_OBEYS_CORE_LOADED__ = true;


    // CONFIG

    const BAMBI_VERSION = '1.7.1-beta.2';
    const PRODUCT_NAME = 'Bambi Obeys';

    const BASE_URL =
        'https://ophielilac.github.io/Bambi-obeys/bambi%20triggers/';

    const UPDATE_STORAGE_KEY =
        'bambiObeysBetaLastSeenVersion_v1';

    const UPDATE_NOTIFIED_KEY =
        'bambiObeysBetaUpdateNotifiedVersion_v1';

    const PENDING_UPDATE_KEY =
        'bambiObeysBetaPendingUpdateVersion_v1';

    const UPDATE_CHECK_URL =
        'https://ophielilac.github.io/Bambi-obeys/Bambi-Obeys-beta.js';

    const SETTINGS_KEY =
        'bambiObeysSettings_v6';

    const LEGACY_SETTINGS_KEY =
        'bambiObeysSettings_v5';

    const SLEEP_KEY =
        'bambiObeysSleep_v3';

    const LEGACY_SLEEP_KEY =
        'bambiObeysSleep_v2';

    const CHAT_FORGET_KEY =
        'bambiObeysChatForget_v1';

    const CUSTOM_COMBOS_KEY =
        'bambiObeysCustomCombos_v1';

    const CUSTOM_SHARES_KEY =
        'bambiObeysPendingComboShares_v1';

    const PROTOCOL =
        'BambiObeysMsg';

    // Targeted Bambi control traffic uses the same AccountBeep/Leash
    const CROSS_SERVER_BEEP_TYPE =
        'Leash';

    const BAMBI_BEEP_MARKER =
        true;

    const BCX_ACCESS_LEVEL = {
        self: 0,
        clubowner: 1,
        owner: 2,
        lover: 3,
        mistress: 4,
        whitelist: 5,
        friend: 6,
        public: 7
    };

    const TRIGGERS = [
        {
            name: 'Bambi Focus',
            file: 'Bambi Focus.m4a',
            description: 'Causes Bambi to pay attention to what she is supposed to be doing.'
        },
        {
            name: 'Bambi Freeze',
            file: 'Bambi Freeze.m4a',
            description: 'Deepens trance, blanks mind, and erases all thought. Ensures acceptance and amnesia of further suggestions.'
        },
        {
            name: 'Bambi Reset',
            file: 'Bambi Reset.m4a',
            description: 'Memory wipe and replacement. Self-acceptance and belief that everything conditioned has always been that way.'
        },
        {
            name: "Bambi does as she's told",
            file: "Bambi does as she's told.m4a",
            description: 'Instant obedience override. Causes automatic mindless compliance with the last command given until fully carried out.'
        },
        {
            name: 'Bambi sleep',
            file: 'Bambi sleep.m4a',
            description: 'Instant deep trance trigger..'
        },
        {
            name: 'Bambi wake and obey',
            file: 'Bambi wake and obey.m4a',
            description: 'Wakes Bambi from sleep, waiting for her next command with perfect posture.'
        },
        {
            name: 'Blonde Moment',
            file: 'Blonde moment.m4a',
            description: 'Dumb-down trigger causing IQ drop and loss of thought, replaced with ditzy airhead confusion.'
        },
        {
            name: 'Drop for cock',
            file: 'Drop for cock.m4a',
            description: 'Legs buckle, body drops to its knees, mind goes blank, and mouth opens.'
        },
        {
            name: 'Good girl',
            file: 'Good girl.m4a',
            description: 'Causes feelings of happiness, euphoria, and pleasure.'
        },
        {
            name: 'Safe and Secure',
            file: 'Safe and Secure.m4a',
            description: 'Reinforces a safe and secure state.'
        },
        {
            name: 'Snap and forget',
            file: 'Snap and forget.m4a',
            description: 'Reinforces feelings of comfort and acceptance for all conditioning.'
        },
        {
            name: 'Zap cock drain obey',
            file: 'Zap cock drain obey.m4a',
            description: 'Silences the mental monologue by plugging it with cock. Overwhelms with feelings of sucking cock inside the mind.'
        },
        {
            name: 'Bambi Obeys',
            file: 'Bambi Obeys.m4a',
            description: 'Affirms your understanding, acceptance, and readiness to embody your commands, reinforcing your devotion.'
        },
        {
            name: 'Airhead barbie',
            file: 'Airhead barbie.m4a',
            description: 'Activates bimbo mental dumb-down level #1; obedient, intelligence restricted, easily confused, small and simple bimbo-voiced thoughts only, fixation on cock and appearance.'
        },
        {
            name: 'Braindead bobblehead',
            file: 'Braindead bobblehead.m4a',
            description: 'Activates bimbo mental dumb-down level #2; relaxation, completely and permanent thoughtless confusion, any attempt to think immediately shut down by mental windshield wipers, instinctively bobs blankly on cock.'
        },
        {
            name: 'Cockblank lovedoll',
            file: 'Cockblank lovedoll.m4a',
            description: 'Activates bimbo mental dumb-down level #3; shuts off all awareness, becoming a silicone sexdoll, feeling only tits and holes, rendered immobile, passive and compliant with limbs positioned to allow easy access and use.'
        }
    ];

    // Keep built-in audio triggers separate from user-created combo entries.
    const BUILTIN_TRIGGER_COUNT = TRIGGERS.length;

    const DEFAULT_SETTINGS = {
        // Authority
        authorityMode: 'owner',
        whitelist: '',

        // Incoming / range
        acceptIncoming: true,
        outOfRoomTriggers: true,

        // Limits / safety
        autoWakeMinutes: 30,
        autoWakeEnabled: true,
        enabledTriggers: {},
        textTriggers: {},

        // Audio
        maxSimultaneous: 5,
        secondaryVolume: 0.40,
        fadeInMs: 150,
        fadeOutMs: 300,
        alternateEars: true,
        cooldownMs: 0,
        maxTriggersPerMinute: 30,

        // Customization
        showBambiLabels: true,
        labelOpacity: 0.42,
        labelText: 'Bambi',
        labelXOffset: 300,
        labelYOffset: -30
    };


    // STATE


    let settings = clone(DEFAULT_SETTINGS);

    let selectedTrigger = 0;
    let selectedTarget = '';
    let panelOpen = false;
    let activeTab = 'Triggers';

    let container = null;
    let panel = null;
    let floatingButton = null;
    let tabs = {};
    let tabContents = {};
    let versionText = null;
    let statusText = null;
    let targetSelect = null;
    let targetMemberInput = null;
    let triggerSelect = null;
    let triggerDescription = null;
    let authorityRoleStatus = null;
    let whitelistInput = null;
    let whitelistLabelElement = null;
    let customLimitsContainer = null;
    let textTriggerControlsContainer = null;
    let customShareComboSelect = null;
    let customShareTargetSelect = null;
    let customShareTargetMemberInput = null;
    let customSharePendingContainer = null;
    let customSavedListRefresh = null;

    const bambiPresence = new Map();
    const pendingTriggerRequests = new Map();
    const processedTextTriggerMessages = new WeakSet();

    let customCombos = [];
    let pendingComboShares = [];
    const pendingComboShareSends = new Map();
    const comboRuns = new Map();

    let bambiMod = null;
    let bambiMessageHookInstalled = false;
    let bambiDrawHookInstalled = false;
    let bambiSleepHooksInstalled = false;

    let audioContext = null;
    const audioBuffers = new Map();
    const loadingBuffers = new Map();
    const activeLayers = new Set();

    // One BOTH-ear/main track at a time.
    let mainAudioLayer = null;

    // -1 = left, +1 = right. Persists after the main track ends.
    let lastSecondaryPan = 1;

    let lastTriggerTime = 0;
    let triggerHistory = [];

    let sleepState = {
        active: false,
        startedAt: 0
    };
    let sleepTimer = null;

    let chatForgetState = {
        active: false,
        cutoff: 0
    };
    const forgottenChatObjects = new WeakSet();
    const forgottenChatSignatures = new Set();
    let chatForgetObserver = null;



    // HELPERS
    function clone(value) {
        try {
            return JSON.parse(JSON.stringify(value));
        } catch {
            return Object.assign({}, value);
        }
    }

    function now() {
        return Date.now();
    }

    function normalizeMemberNumber(value) {
        const n = Number(value);
        return Number.isFinite(n) ? n : 0;
    }

    function triggerIndexByName(name) {
        const wanted = String(name || '').toLowerCase();
        return TRIGGERS.findIndex(
            trigger => trigger.name.toLowerCase() === wanted
        );
    }

    function getTriggerURL(index) {
        if (!TRIGGERS[index]) return null;
        return BASE_URL + encodeURIComponent(TRIGGERS[index].file);
    }

    function getRoomCharacters() {
        try {
            if (
                typeof ChatRoomData !== 'undefined' &&
                ChatRoomData &&
                Array.isArray(ChatRoomData.Character)
            ) {
                return ChatRoomData.Character;
            }
        } catch {}

        try {
            if (
                typeof ChatRoomCharacter !== 'undefined' &&
                Array.isArray(ChatRoomCharacter)
            ) {
                return ChatRoomCharacter;
            }
        } catch {}

        return [];
    }

    function getCharacter(memberNumber) {
        const target = normalizeMemberNumber(memberNumber);
        if (!target) return null;

        return getRoomCharacters().find(character => {
            return normalizeMemberNumber(character?.MemberNumber) === target;
        }) || null;
    }

    function getCharacterName(memberNumber) {
        const character = getCharacter(memberNumber);
        if (!character) return 'Unknown';
        return character.Nickname || character.Name || 'Unknown';
    }

    function isInCurrentRoom(memberNumber) {
        const target = normalizeMemberNumber(memberNumber);
        if (!target) return false;

        return getRoomCharacters().some(character => {
            return normalizeMemberNumber(character?.MemberNumber) === target;
        });
    }

    function getFriendNumbers() {
        const result = new Set();
        const player = typeof Player !== 'undefined' ? Player : null;
        if (!player) return result;

        const possibleLists = [
            player.FriendList,
            player.Friends,
            player.FriendNumbers
        ];

        for (const list of possibleLists) {
            if (!Array.isArray(list)) continue;

            for (const entry of list) {
                const n = normalizeMemberNumber(
                    typeof entry === 'object'
                        ? entry?.MemberNumber ?? entry?.memberNumber
                        : entry
                );

                if (n) result.add(n);
            }
        }

        return result;
    }

    function getOwnerNumber() {
        const player = typeof Player !== 'undefined' ? Player : null;
        if (!player) return 0;

        const candidates = [
            player.OwnerNumber,
            player.OwnerMemberNumber,
            player.Owner?.MemberNumber,
            player.Owner?.memberNumber,
            player.Owner
        ];

        for (const value of candidates) {
            const n = normalizeMemberNumber(
                typeof value === 'object'
                    ? value?.MemberNumber ?? value?.memberNumber
                    : value
            );
            if (n) return n;
        }

        return 0;
    }

    function getWhitelist() {
        return new Set(
            String(settings.whitelist || '')
                .split(',')
                .map(item => Number(item.trim()))
                .filter(Number.isFinite)
                .filter(Boolean)
        );
    }

    function getTextTriggerRule(triggerName) {
        const stored = settings.textTriggers?.[triggerName];
        return {
            enabled: Boolean(stored && typeof stored === 'object' && stored.enabled === true),
            // Text trigger phrases are global and fixed to the trigger name.
            phrase: String(triggerName || '').slice(0, 120)
        };
    }

    function setTextTriggerRule(triggerName, updates) {
        if (!settings.textTriggers || typeof settings.textTriggers !== 'object') {
            settings.textTriggers = {};
        }

        const current = getTextTriggerRule(triggerName);
        settings.textTriggers[triggerName] = {
            enabled: typeof updates.enabled === 'boolean'
                ? updates.enabled
                : current.enabled,
            phrase: String(triggerName || '').slice(0, 120)
        };
        saveSettings();
    }

    function activateAllTextTriggers() {
        if (!settings.textTriggers || typeof settings.textTriggers !== 'object') {
            settings.textTriggers = {};
        }

        // Activate every trigger that currently exists. Combos created later
        // have no stored rule yet, so they remain disabled until enabled manually.
        for (const trigger of TRIGGERS) {
            settings.textTriggers[trigger.name] = {
                enabled: true,
                phrase: String(trigger.name).slice(0, 120)
            };
        }

        saveSettings();
        refreshTextTriggerControls();
        setStatus('All current text triggers activated. New combos start disabled.');
    }

    function normalizeTextTriggerText(value) {
        return String(value || '')
            .normalize('NFKC')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function textTriggerPhraseMatches(message, phrase) {
        const normalizedMessage = normalizeTextTriggerText(message);
        const normalizedPhrase = normalizeTextTriggerText(phrase);
        if (!normalizedMessage || !normalizedPhrase) return false;

        const escapedPhrase = normalizedPhrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        try {
            // Match the configured phrase as a phrase, not as part of a larger word.
            const matcher = new RegExp(
                `(^|[^\\p{L}\\p{N}_])${escapedPhrase}(?=$|[^\\p{L}\\p{N}_])`,
                'iu'
            );
            return matcher.test(normalizedMessage);
        } catch {
            return normalizedMessage.toLocaleLowerCase().includes(
                normalizedPhrase.toLocaleLowerCase()
            );
        }
    }

    function getBCXModAPI() {
        try {
            const bcx = window.bcx;
            if (!bcx) return null;

            const candidates = [];

            if (typeof bcx.getModApi === 'function') {
                for (const name of [
                    'BondageClubExtended',
                    'Bondage Club Extended',
                    'BCX',
                    'bcx'
                ]) {
                    try {
                        const api = bcx.getModApi(name);
                        if (api) candidates.push(api);
                    } catch {}
                }
            }

            if (bcx.api) candidates.push(bcx.api);
            candidates.push(bcx);

            return candidates.find(api => {
                return api && (
                    typeof api.getCharacterRole === 'function' ||
                    typeof api.GetCharacterRole === 'function' ||
                    typeof api.getRole === 'function'
                );
            }) || null;
        } catch {
            return null;
        }
    }

    function getBCXCharacterRole(memberNumber) {
        const member = normalizeMemberNumber(memberNumber);
        if (!member) return null;

        try {
            const api = getBCXModAPI();
            if (!api) return null;

            const methods = [
                'getCharacterRole',
                'GetCharacterRole',
                'getRole'
            ];

            for (const methodName of methods) {
                if (typeof api[methodName] !== 'function') continue;

                const role = api[methodName](member);
                if (
                    typeof role === 'string' &&
                    Object.prototype.hasOwnProperty.call(
                        BCX_ACCESS_LEVEL,
                        role.toLowerCase()
                    )
                ) {
                    return role.toLowerCase();
                }
            }
        } catch (error) {
            console.debug('Bambi Obeys: BCX role lookup unavailable', error);
        }

        return null;
    }

    function relationIsTrue(memberNumber, methodNames) {
        const member = normalizeMemberNumber(memberNumber);
        if (!member) return false;

        const owners = [
            typeof Player !== 'undefined' ? Player : null,
            typeof ChatRoomCharacter !== 'undefined' ? ChatRoomCharacter : null
        ];

        for (const object of owners) {
            if (!object) continue;

            for (const methodName of methodNames) {
                try {
                    if (typeof object[methodName] === 'function') {
                        if (object[methodName](member)) return true;
                    }
                } catch {}
            }
        }

        return false;
    }

    function isMemberInPlayerWhitelist(memberNumber) {
        const member = normalizeMemberNumber(memberNumber);
        if (!member) return false;

        const lists = [
            typeof Player !== 'undefined' ? Player.WhiteList : null,
            typeof Player !== 'undefined' ? Player.Whitelist : null,
            typeof Player !== 'undefined' ? Player.WhiteListMembers : null
        ];

        for (const list of lists) {
            if (!Array.isArray(list)) continue;

            for (const entry of list) {
                const number = normalizeMemberNumber(
                    typeof entry === 'object'
                        ? entry?.MemberNumber ?? entry?.memberNumber
                        : entry
                );

                if (number === member) return true;
            }
        }

        return relationIsTrue(member, [
            'IsPlayerInWhitelist',
            'IsInWhitelist',
            'IsWhiteListed'
        ]);
    }

    function isMemberFriend(memberNumber) {
        const member = normalizeMemberNumber(memberNumber);
        if (!member) return false;

        if (getFriendNumbers().has(member)) return true;

        return relationIsTrue(member, [
            'IsFriendOfMemberNumber',
            'IsFriendOf'
        ]);
    }

    function isMemberLover(memberNumber) {
        const member = normalizeMemberNumber(memberNumber);
        if (!member) return false;

        return relationIsTrue(member, [
            'IsLoverOfMemberNumber',
            'IsLoverOf',
            'IsLover'
        ]);
    }

    function isMemberOwner(memberNumber) {
        const member = normalizeMemberNumber(memberNumber);
        if (!member) return false;

        if (member === getOwnerNumber()) return true;

        return relationIsTrue(member, [
            'IsOwnedByMemberNumber',
            'IsOwnedBy'
        ]);
    }

    function getBambiAccessLevel(memberNumber) {
        const member = normalizeMemberNumber(memberNumber);
        if (!member) return BCX_ACCESS_LEVEL.public;

        const myNumber = normalizeMemberNumber(
            typeof Player !== 'undefined' ? Player.MemberNumber : 0
        );

        if (member === myNumber) return BCX_ACCESS_LEVEL.self;

        const bcxRole = getBCXCharacterRole(member);
        if (bcxRole) {
            return BCX_ACCESS_LEVEL[bcxRole] ?? BCX_ACCESS_LEVEL.public;
        }

        // owner -> lover -> whitelist -> friend -> public.
        if (isMemberOwner(member)) return BCX_ACCESS_LEVEL.owner;
        if (isMemberLover(member)) return BCX_ACCESS_LEVEL.lover;
        if (isMemberInPlayerWhitelist(member)) return BCX_ACCESS_LEVEL.whitelist;
        if (isMemberFriend(member)) return BCX_ACCESS_LEVEL.friend;

        return BCX_ACCESS_LEVEL.public;
    }

    function getAuthorityMinimumLevel() {
        switch (settings.authorityMode) {
            case 'owner':
                return BCX_ACCESS_LEVEL.owner;
            case 'lover':
                return BCX_ACCESS_LEVEL.lover;
            case 'friends':
                return BCX_ACCESS_LEVEL.friend;
            case 'whitelist':
                return BCX_ACCESS_LEVEL.whitelist;
            case 'anyone':
                return BCX_ACCESS_LEVEL.public;
            default:
                return BCX_ACCESS_LEVEL.owner;
        }
    }

    function getAuthorityModeLabel() {
        switch (settings.authorityMode) {
            case 'owner': return 'Owner only';
            case 'lover': return 'Lovers only';
            case 'friends': return 'Friends only';
            case 'whitelist': return 'Whitelist only';
            case 'anyone': return 'Anyone';
            default: return 'Owner only';
        }
    }

    function getRoleName(memberNumber) {
        const member = normalizeMemberNumber(memberNumber);
        if (!member) return 'Unknown';

        const customWhitelist = getWhitelist();
        if (customWhitelist.has(member)) return 'Bambi whitelist';

        const role = getBCXCharacterRole(member);
        if (role) {
            const labels = {
                self: 'Self',
                clubowner: 'Club owner',
                owner: 'Owner',
                lover: 'Lover',
                mistress: 'Mistress',
                whitelist: 'BCX whitelist',
                friend: 'Friend',
                public: 'Public'
            };
            return labels[role] || role;
        }

        const level = getBambiAccessLevel(member);
        for (const [key, value] of Object.entries(BCX_ACCESS_LEVEL)) {
            if (value === level) {
                const labels = {
                    self: 'Self',
                    clubowner: 'Club owner',
                    owner: 'Owner',
                    lover: 'Lover',
                    mistress: 'Mistress',
                    whitelist: 'Whitelist',
                    friend: 'Friend',
                    public: 'Public'
                };
                return labels[key] || key;
            }
        }

        return 'Public';
    }

    function setStatus(text) {
        if (statusText) statusText.textContent = text || '';
    }


    // STORAGE

    function mergeSettings(saved) {
        if (!saved || typeof saved !== 'object') return;

        for (const [key, defaultValue] of Object.entries(DEFAULT_SETTINGS)) {
            if (!Object.prototype.hasOwnProperty.call(saved, key)) continue;

            if (
                (key === 'enabledTriggers' || key === 'textTriggers') &&
                defaultValue &&
                typeof defaultValue === 'object' &&
                !Array.isArray(defaultValue)
            ) {
                settings[key] = Object.assign(
                    {},
                    defaultValue,
                    saved[key] || {}
                );
            } else {
                settings[key] = saved[key];
            }
        }
    }

    function migrateLegacySettings() {
        let current = null;
        let legacy = null;

        try {
            current = JSON.parse(localStorage.getItem(SETTINGS_KEY));
        } catch (error) {
            console.debug('Bambi Obeys: current settings could not be parsed', error);
        }

        try {
            legacy = JSON.parse(localStorage.getItem(LEGACY_SETTINGS_KEY));
        } catch (error) {
            console.debug('Bambi Obeys: legacy settings could not be parsed', error);
        }

        if (current && typeof current === 'object') {
            mergeSettings(current);

            if (current.authorityMode === 'connected' ||
                !['owner', 'lover', 'friends', 'whitelist', 'anyone'].includes(settings.authorityMode)) {
                settings.authorityMode = 'owner';
            }

            return;
        }

        if (legacy && typeof legacy === 'object') {
            const migrated = Object.assign({}, legacy);

            // The old connection-based authority mode no longer exists.
            if (migrated.authorityMode === 'connected' || !migrated.authorityMode) {
                migrated.authorityMode = 'owner';
            }

            delete migrated.autoAcceptConnections;
            mergeSettings(migrated);

            try {
                localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
            } catch (error) {
                console.error('Bambi Obeys: failed to save migrated settings', error);
            }

            return;
        }

        mergeSettings(DEFAULT_SETTINGS);
    }

    function createComboId() {
        return `combo-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    }

    function clampNumber(value, min, max, fallback = min) {
        const number = Number(value);
        if (!Number.isFinite(number)) return fallback;
        return Math.max(min, Math.min(max, number));
    }

    function normalizeComboDefinition(value, options = {}) {
        if (!value || typeof value !== 'object' || !Array.isArray(value.steps)) {
            return null;
        }

        const steps = value.steps
            .slice(0, 32)
            .map(step => {
                const triggerIndex = Number(step?.triggerIndex);
                if (
                    !Number.isInteger(triggerIndex) ||
                    triggerIndex < 0 ||
                    triggerIndex >= BUILTIN_TRIGGER_COUNT
                ) {
                    return null;
                }

                return {
                    triggerIndex,
                    pan: clampNumber(step.pan, -1, 1, 0),
                    volume: clampNumber(step.volume, 0, 1, 1),
                    delayMs: Math.round(clampNumber(step.delayMs, 0, 600000, 0)),
                    crossfadeMs: Math.round(clampNumber(step.crossfadeMs, 0, 10000, 0)),
                    waitForEnd: Boolean(step.waitForEnd)
                };
            })
            .filter(Boolean);

        if (!steps.length) return null;

        const id = String(value.id || (options.createId ? createComboId() : ''))
            .replace(/[^a-zA-Z0-9_-]/g, '')
            .slice(0, 100);
        if (!id && !options.createId) return null;

        const name = String(value.name || '').trim().slice(0, 60);
        if (!name && !options.allowEmptyName) return null;

        return {
            id: id || createComboId(),
            name,
            loop: Boolean(value.loop),
            steps
        };
    }

    function syncCustomTriggerEntries() {
        TRIGGERS.splice(BUILTIN_TRIGGER_COUNT);

        for (const combo of customCombos) {
            TRIGGERS.push({
                name: combo.name,
                description: `Custom combo · ${combo.steps.length} set${combo.steps.length === 1 ? '' : 's'}${combo.loop ? ' · loops until stopped' : ''}.`,
                isCustomCombo: true,
                comboId: combo.id,
                combo
            });

            if (combo.loop) {
                TRIGGERS.push({
                    name: `${combo.name} stop`,
                    description: `Stops the looping custom combo "${combo.name}".`,
                    isCustomLoopStop: true,
                    comboId: combo.id,
                    comboName: combo.name
                });
            }
        }

        refreshTextTriggerControls();
    }

    function loadCustomCombos() {
        try {
            const saved = JSON.parse(localStorage.getItem(CUSTOM_COMBOS_KEY) || '[]');
            customCombos = Array.isArray(saved)
                ? saved
                    .map(combo => normalizeComboDefinition(combo))
                    .filter(combo => combo && combo.name)
                : [];
        } catch (error) {
            customCombos = [];
            console.error('Bambi Obeys: custom combos load failed', error);
        }

        syncCustomTriggerEntries();
    }

    function saveCustomCombos() {
        try {
            localStorage.setItem(CUSTOM_COMBOS_KEY, JSON.stringify(customCombos));
        } catch (error) {
            console.error('Bambi Obeys: custom combos save failed', error);
        }

        syncCustomTriggerEntries();
        refreshTriggerOptions();
        refreshAllUI();
    }

    function loadPendingComboShares() {
        try {
            const saved = JSON.parse(localStorage.getItem(CUSTOM_SHARES_KEY) || '[]');
            pendingComboShares = Array.isArray(saved)
                ? saved.slice(0, 30).map(request => {
                    const combo = normalizeComboDefinition(request?.combo);
                    const senderMemberNumber = normalizeMemberNumber(request?.senderMemberNumber);
                    const requestId = String(request?.requestId || '').slice(0, 160);
                    if (!combo || !senderMemberNumber || !requestId) return null;
                    return {
                        requestId,
                        senderMemberNumber,
                        senderName: String(request?.senderName || 'Someone').slice(0, 80),
                        combo,
                        receivedAt: Number(request?.receivedAt) || Date.now()
                    };
                }).filter(Boolean)
                : [];
        } catch (error) {
            pendingComboShares = [];
            console.error('Bambi Obeys: pending combo shares load failed', error);
        }
    }

    function savePendingComboShares() {
        try {
            localStorage.setItem(CUSTOM_SHARES_KEY, JSON.stringify(pendingComboShares));
        } catch (error) {
            console.error('Bambi Obeys: pending combo shares save failed', error);
        }
        refreshCustomShareControls();
    }

    function loadStorage() {
        migrateLegacySettings();
        if (!settings.textTriggers || typeof settings.textTriggers !== 'object' || Array.isArray(settings.textTriggers)) {
            settings.textTriggers = {};
        }
        loadCustomCombos();
        loadPendingComboShares();

        for (const trigger of TRIGGERS) {
            if (
                !Object.prototype.hasOwnProperty.call(
                    settings.enabledTriggers,
                    trigger.name
                )
            ) {
                settings.enabledTriggers[trigger.name] = true;
            }
        }

        try {
            let saved = JSON.parse(localStorage.getItem(SLEEP_KEY));

            if (!saved) {
                saved = JSON.parse(localStorage.getItem(LEGACY_SLEEP_KEY));
            }

            if (saved?.active && Number(saved.startedAt) > 0) {
                sleepState.active = true;
                sleepState.startedAt = Number(saved.startedAt);
            }
        } catch (error) {
            console.error('Bambi Obeys: sleep state load failed', error);
        }

        try {
            const saved = JSON.parse(
                localStorage.getItem(CHAT_FORGET_KEY)
            );

            if (saved?.active && Number(saved.cutoff) > 0) {
                chatForgetState.active = true;
                chatForgetState.cutoff = Number(saved.cutoff);
            }
        } catch (error) {
            console.error('Bambi Obeys: chat forget state load failed', error);
        }
    }

    function saveSettings() {
        try {
            localStorage.setItem(
                SETTINGS_KEY,
                JSON.stringify(settings)
            );
            announcePresence();
        } catch (error) {
            console.error('Bambi Obeys: settings save failed', error);
        }
    }

    function saveSleepState() {
        try {
            localStorage.setItem(
                SLEEP_KEY,
                JSON.stringify(sleepState)
            );
        } catch (error) {
            console.error('Bambi Obeys: sleep state save failed', error);
        }
    }

    function saveChatForgetState() {
        try {
            localStorage.setItem(
                CHAT_FORGET_KEY,
                JSON.stringify(chatForgetState)
            );
        } catch (error) {
            console.error('Bambi Obeys: chat forget state save failed', error);
        }
    }


    // VERSION / UPDATE NOTIFICATIONS
    function compareVersions(a, b) {
        const left = String(a || '')
            .replace(/^v/i, '')
            .split('.')
            .map(part => parseInt(part, 10) || 0);
        const right = String(b || '')
            .replace(/^v/i, '')
            .split('.')
            .map(part => parseInt(part, 10) || 0);

        const length = Math.max(left.length, right.length);

        for (let i = 0; i < length; i += 1) {
            const l = left[i] || 0;
            const r = right[i] || 0;

            if (l > r) return 1;
            if (l < r) return -1;
        }

        return 0;
    }

    function getStoredValue(key) {
        try {
            return localStorage.getItem(key);
        } catch (error) {
            console.error(`Bambi Obeys: failed to read ${key}`, error);
            return null;
        }
    }

    function setStoredValue(key, value) {
        try {
            localStorage.setItem(key, value);
            return true;
        } catch (error) {
            console.error(`Bambi Obeys: failed to save ${key}`, error);
            return false;
        }
    }

    function removeStoredValue(key) {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error(`Bambi Obeys: failed to remove ${key}`, error);
        }
    }

    function showUpdateGreeting(version) {
        try {
            const existing = document.getElementById('bambiObeysUpdateGreeting');
            if (existing) existing.remove();

            const notice = document.createElement('div');
            notice.id = 'bambiObeysUpdateGreeting';
            notice.textContent = `Good Girl Bambi~ Version ${version}`;

            Object.assign(notice.style, {
                position: 'fixed',
                left: '18px',
                top: '18px',
                zIndex: '2147483647',
                padding: '9px 14px',
                borderRadius: '8px',
                border: '1px solid #ff69b4',
                background: 'rgba(58,23,48,0.94)',
                color: '#ff69b4',
                fontFamily: 'Arial, sans-serif',
                fontSize: '15px',
                fontWeight: 'bold',
                lineHeight: '1.2',
                boxShadow: '0 4px 14px rgba(0,0,0,0.4)',
                pointerEvents: 'none',
                opacity: '0',
                transition: 'opacity 250ms ease'
            });

            (document.body || document.documentElement).appendChild(notice);

            requestAnimationFrame(() => {
                notice.style.opacity = '1';
            });

            setTimeout(() => {
                if (!notice.isConnected) return;
                notice.style.opacity = '0';

                setTimeout(() => {
                    try {
                        notice.remove();
                    } catch {}
                }, 300);
            }, 5000);
        } catch (error) {
            console.debug('Bambi Obeys: update greeting failed', error);
        }
    }

    function sendLocalMessage(message) {
        if (typeof ChatRoomSendLocal !== 'function') {
            console.log(`Bambi Obeys: ${message}`);
            return false;
        }

        try {
            const isLightTheme =
                typeof Player !== 'undefined' &&
                Player?.ChatSettings?.ColorTheme?.includes('Light');

            const backgroundColor = isLightTheme
                ? '#D7F6E9'
                : '#23523E';

            const escaped = String(message)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');

            ChatRoomSendLocal(
                `<div style='background-color:${backgroundColor};'>${escaped}</div>`
            );

            return true;
        } catch (error) {
            console.error('Bambi Obeys: local chat message failed', error);
            return false;
        }
    }

    function checkVersionUpdate() {
        const previousVersion = getStoredValue(UPDATE_STORAGE_KEY);
        const pendingVersion = getStoredValue(PENDING_UPDATE_KEY);

        // First install: simply remember the currently running version.
        if (!previousVersion) {
            setStoredValue(UPDATE_STORAGE_KEY, BAMBI_VERSION);
            return;
        }

        // The new code is now running. If this version was previously
        // announced as an available update, tell the user the update
        // completed instead of asking them to refresh again.
        if (
            compareVersions(BAMBI_VERSION, previousVersion) > 0 &&
            pendingVersion &&
            compareVersions(BAMBI_VERSION, pendingVersion) >= 0
        ) {
            sendLocalMessage('Update complete! Good girl~');
            showUpdateGreeting(BAMBI_VERSION);
            removeStoredValue(PENDING_UPDATE_KEY);
            removeStoredValue(UPDATE_NOTIFIED_KEY);
        }

        setStoredValue(UPDATE_STORAGE_KEY, BAMBI_VERSION);
    }

    async function checkForNewVersion() {
        try {
            const response = await fetch(
                `${UPDATE_CHECK_URL}?versionCheck=${Date.now()}`,
                {
                    cache: 'no-store',
                    credentials: 'omit'
                }
            );

            if (!response.ok) return;

            const source = await response.text();
            const match = source.match(
                /const\s+BAMBI_VERSION\s*=\s*['"]([^'"]+)['"]/i
            );

            if (!match) return;

            const latestVersion = match[1];

            if (compareVersions(latestVersion, BAMBI_VERSION) <= 0) {
                return;
            }

            const notifiedVersion = getStoredValue(UPDATE_NOTIFIED_KEY);

            if (notifiedVersion === latestVersion) return;

            sendLocalMessage(
                "bzzzt Bambi! There's an update! refresh like a good girl~"
            );

            setStoredValue(UPDATE_NOTIFIED_KEY, latestVersion);
            setStoredValue(PENDING_UPDATE_KEY, latestVersion);
        } catch (error) {
            console.debug('Bambi Obeys: version check failed', error);
        }
    }


    // BC MODSDK
    function registerBambiMod() {
        if (
            typeof bcModSdk === 'undefined' ||
            !bcModSdk ||
            typeof bcModSdk.registerMod !== 'function'
        ) {
            return false;
        }

        if (bambiMod) return true;

        try {
            bambiMod = bcModSdk.registerMod({
                name: 'BambiObeys',
                fullName: PRODUCT_NAME,
                version: BAMBI_VERSION,
                repository: 'https://github.com/ophielilac/Bambi-obeys'
            });

            return true;
        } catch (error) {
            console.error('Bambi Obeys: ModSDK registration failed', error);
            return false;
        }
    }


    // AUDIO

    function ensureAudioContext() {
        if (audioContext) return audioContext;

        const AudioContextCtor =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioContextCtor) return null;

        try {
            audioContext = new AudioContextCtor();
            return audioContext;
        } catch (error) {
            console.error('Bambi Obeys: audio context creation failed', error);
            return null;
        }
    }

    function unlockAudio() {
        const context = ensureAudioContext();
        if (!context) return;

        try {
            if (context.state === 'suspended') {
                context.resume().catch(() => {});
            }
        } catch {}
    }

    function installAudioUnlock() {
        const handler = () => unlockAudio();
        document.addEventListener('pointerdown', handler, { passive: true });
        document.addEventListener('keydown', handler, { passive: true });
    }

    async function getAudioBuffer(index) {
        if (audioBuffers.has(index)) {
            return audioBuffers.get(index);
        }

        if (loadingBuffers.has(index)) {
            return loadingBuffers.get(index);
        }

        const url = getTriggerURL(index);
        if (!url) throw new Error('Invalid trigger index');

        const promise = (async () => {
            const response = await fetch(url, { cache: 'force-cache' });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const data = await response.arrayBuffer();
            const context = ensureAudioContext();
            if (!context) throw new Error('Web Audio API unavailable');

            const buffer = await context.decodeAudioData(data.slice(0));
            audioBuffers.set(index, buffer);
            return buffer;
        })();

        loadingBuffers.set(index, promise);

        try {
            return await promise;
        } finally {
            loadingBuffers.delete(index);
        }
    }

    function stopLayer(layer) {
        if (!layer) return;

        try {
            const context = ensureAudioContext();
            if (context) {
                const fade = Math.max(
                    0.01,
                    Number(settings.fadeOutMs) / 1000
                );
                const t = context.currentTime;
                layer.gain.gain.cancelScheduledValues(t);
                layer.gain.gain.setValueAtTime(
                    Math.max(0, Number(layer.gain.gain.value) || 0),
                    t
                );
                layer.gain.gain.linearRampToValueAtTime(0, t + fade);
                layer.source.stop(t + fade + 0.02);
                return;
            }
        } catch {}

        try {
            layer.source.stop();
        } catch {}
    }

    function trimActiveLayersIfNeeded(exemptLayer = null) {
        const limit = Math.max(1, Number(settings.maxSimultaneous) || 1);

        while (activeLayers.size >= limit) {
            const oldest = [...activeLayers].find(layer => layer !== exemptLayer);
            if (!oldest) break;
            stopLayer(oldest);
            activeLayers.delete(oldest);

            if (mainAudioLayer === oldest) {
                mainAudioLayer = null;
            }
        }
    }

    async function playLayer(index, options = {}) {
        const context = ensureAudioContext();
        if (!context) return false;

        try {
            if (context.state === 'suspended') {
                await context.resume();
            }
        } catch {}

        trimActiveLayersIfNeeded(options.crossfadeFromLayer || null);

        let buffer;
        try {
            buffer = await getAudioBuffer(index);
        } catch (error) {
            console.error(
                'Bambi Obeys: failed to load trigger',
                TRIGGERS[index]?.name,
                error
            );
            return false;
        }

        const source = context.createBufferSource();
        source.buffer = buffer;

        const gain = context.createGain();
        const panner = context.createStereoPanner();

        const isMain = !mainAudioLayer;

        let pan = 0;
        let initialGain = 1;

        if (Object.prototype.hasOwnProperty.call(options, 'pan')) {
            pan = clampNumber(options.pan, -1, 1, 0);
        } else if (!isMain) {
            if (settings.alternateEars) {
                lastSecondaryPan = lastSecondaryPan === 1 ? -1 : 1;
                pan = lastSecondaryPan;
            } else {
                pan = 0;
            }

            initialGain = Math.max(
                0,
                Math.min(1, Number(settings.secondaryVolume))
            );
        }

        if (Object.prototype.hasOwnProperty.call(options, 'volume')) {
            initialGain = clampNumber(options.volume, 0, 1, 1);
        }

        panner.pan.value = pan;
        source.connect(gain);
        gain.connect(panner);
        panner.connect(context.destination);

        const fadeIn = Math.max(0, Number(settings.fadeInMs) / 1000);
        const fadeOut = Math.max(0, Number(settings.fadeOutMs) / 1000);
        const startTime = context.currentTime;
        const requestedCrossfadeMs = clampNumber(options.crossfadeMs, 0, 10000, 0);
        const requestedCrossfadeSeconds = requestedCrossfadeMs / 1000;
        const previousLayer = options.crossfadeFromLayer;
        const previousRemainingSeconds = previousLayer && Number.isFinite(previousLayer.endsAt)
            ? Math.max(0, previousLayer.endsAt - startTime)
            : requestedCrossfadeSeconds;
        const crossfadeSeconds = Math.min(requestedCrossfadeSeconds, previousRemainingSeconds);
        const canCrossfade = Boolean(
            crossfadeSeconds > 0 &&
            previousLayer &&
            activeLayers.has(previousLayer)
        );
        const effectiveFadeIn = canCrossfade ? crossfadeSeconds : fadeIn;

        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(
            initialGain,
            startTime + Math.max(0.01, effectiveFadeIn)
        );

        // When a combo step crossfades into this one, fade the previous step
        // down over the same interval instead of abruptly cutting it off.
        if (canCrossfade) {
            try {
                const previousGain = previousLayer.gain.gain;
                previousGain.cancelScheduledValues(startTime);
                previousGain.setValueAtTime(
                    Math.max(0, Number(previousLayer.baseGain ?? previousGain.value) || 0),
                    startTime
                );
                previousGain.linearRampToValueAtTime(0, startTime + crossfadeSeconds);
                previousLayer.source.stop(startTime + crossfadeSeconds + 0.03);
                previousLayer.endsAt = Math.min(previousLayer.endsAt, startTime + crossfadeSeconds + 0.03);
            } catch (error) {
                console.debug('Bambi Obeys: combo crossfade could not fade previous layer', error);
            }
        }

        const layer = {
            source,
            gain,
            panner,
            index,
            isMain,
            baseGain: initialGain,
            startTime,
            endsAt: startTime + buffer.duration,
            comboRunKey: options.comboRunKey || null
        };

        activeLayers.add(layer);

        if (isMain || (canCrossfade && mainAudioLayer === previousLayer)) {
            mainAudioLayer = layer;
        }

        source.onended = () => {
            activeLayers.delete(layer);

            if (mainAudioLayer === layer) {
                mainAudioLayer = null;
            }

            try {
                gain.disconnect();
                panner.disconnect();
                source.disconnect();
            } catch {}
        };

        source.start();

        const comboWillCrossfadeOut = Boolean(
            options.comboRunKey &&
            Number(options.outgoingCrossfadeMs) > 0 &&
            options.outgoingWaitForEnd
        );
        if (!comboWillCrossfadeOut && fadeOut > 0 && buffer.duration > fadeOut) {
            const stopAt =
                startTime +
                Math.max(0, buffer.duration - fadeOut);

            gain.gain.setValueAtTime(initialGain, stopAt);
            gain.gain.linearRampToValueAtTime(0, stopAt + fadeOut);
        }

        console.log(
            `Bambi Obeys: ${isMain ? 'main' : 'secondary'} trigger`,
            TRIGGERS[index].name,
            isMain ? '' : pan > 0 ? '(right)' : pan < 0 ? '(left)' : '(center)'
        );

        return options.returnLayer ? layer : true;
    }

    // LOCAL TRIGGER VISUAL EFFECTS

    function getTriggerVisualSymbols(index) {
        const trigger = TRIGGERS[index];
        const name = String(trigger?.name || '').toLowerCase();

        if (name.includes('focus')) return ['✦', '🎯', '✧', '✨'];
        if (name.includes('freeze')) return ['❄', '✧', '❄', '✦'];
        if (name.includes('reset')) return ['✨', '♡', '✧', '💫'];
        if (name.includes("does as she's told")) return ['💗', '✦', '♡', '✨'];
        if (name.includes('sleep')) return ['🌙', 'z', '💤', '✧'];
        if (name.includes('wake')) return ['☀', '✦', '✨', '💫'];
        if (name.includes('blonde moment')) return ['💫', '✧', '⭐', '💗'];
        if (name.includes('drop for cock')) return ['↓', '✦', '♡', '💫'];
        if (name.includes('good girl')) return ['💖', '♡', '♥', '✧'];
        if (name.includes('safe and secure')) return ['♡', '🫧', '✧', '💗'];
        if (name.includes('snap and forget')) return ['✧', '◈', '✨', '⋆'];
        if (name.includes('zap cock drain obey')) return ['⚡', '✦', '⚡', '💫'];
        if (name.includes('bambi obeys')) return ['💗', '♡', '✧', '💖'];
        if (name.includes('airhead barbie')) return ['💋', '💖', '✧', '♡'];
        if (name.includes('braindead bobblehead')) return ['🫧', '💫', '✧', '🫧'];
        if (name.includes('cockblank lovedoll')) return ['✧', '♡', '✨', '⋆'];
        return ['💗', '✧', '✨', '♡'];
    }

    function showTriggerVisualEffect(index, customName = '') {
        try {
            if (!document.body) return;

            const styleId = 'bambiObeysVisualEffectsStyle';
            if (!document.getElementById(styleId)) {
                const style = document.createElement('style');
                style.id = styleId;
                style.textContent = `
                    @keyframes bambiObeysLocalSparkle {
                        0% { opacity: 0; transform: translate3d(0, 12px, 0) scale(.45) rotate(0deg); }
                        16% { opacity: .95; }
                        100% { opacity: 0; transform: translate3d(var(--bambi-drift, 0px), -125px, 0) scale(1.2) rotate(var(--bambi-rotate, 22deg)); }
                    }
                    .bambi-obeys-local-fx {
                        position: fixed;
                        inset: 0;
                        overflow: hidden;
                        pointer-events: none;
                        z-index: 999998;
                    }
                    .bambi-obeys-local-fx > span {
                        position: absolute;
                        display: block;
                        line-height: 1;
                        user-select: none;
                        will-change: transform, opacity;
                        animation-name: bambiObeysLocalSparkle;
                        animation-timing-function: ease-out;
                        animation-fill-mode: forwards;
                        filter: drop-shadow(0 1px 6px rgba(255, 105, 180, .45));
                    }
                `;
                document.head.appendChild(style);
            }

            const triggerName = String(customName || TRIGGERS[index]?.name || 'Bambi');
            const symbols = getTriggerVisualSymbols(index);
            const overlay = document.createElement('div');
            overlay.className = 'bambi-obeys-local-fx';
            overlay.setAttribute('aria-hidden', 'true');
            overlay.dataset.trigger = triggerName;

            const count = triggerName.toLowerCase().includes('sleep') ? 7 : 11;
            for (let i = 0; i < count; i += 1) {
                const particle = document.createElement('span');
                particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
                particle.style.left = `${5 + Math.random() * 90}%`;
                particle.style.top = `${48 + Math.random() * 42}%`;
                particle.style.fontSize = `${15 + Math.round(Math.random() * 17)}px`;
                particle.style.color = ['#ff9bce', '#ffc6e3', '#f7d8ff', '#fff0fa'][Math.floor(Math.random() * 4)];
                particle.style.setProperty('--bambi-drift', `${Math.round(Math.random() * 120 - 60)}px`);
                particle.style.setProperty('--bambi-rotate', `${Math.round(Math.random() * 90 - 45)}deg`);
                particle.style.animationDuration = `${1250 + Math.round(Math.random() * 700)}ms`;
                particle.style.animationDelay = `${Math.round(Math.random() * 170)}ms`;
                overlay.appendChild(particle);
            }

            document.body.appendChild(overlay);
            setTimeout(() => overlay.remove(), 2400);
        } catch (error) {
            console.debug('Bambi Obeys: local visual effect failed', error);
        }
    }

    function applyBuiltInTriggerEffect(index) {
        const sleepIndex = triggerIndexByName('Bambi sleep');
        const wakeIndex = triggerIndexByName('Bambi wake and obey');
        const forgetIndex = triggerIndexByName('Snap and forget');

        if (index === sleepIndex) {
            startBambiSleepState();
        } else if (index === wakeIndex) {
            wakeCharacter(true);
            clearBambiSleepState();
        } else if (index === forgetIndex) {
            activateSnapAndForget();
        }
    }

    function waitForComboDelay(control, milliseconds) {
        const duration = Math.max(0, Number(milliseconds) || 0);
        if (control.stopped || duration <= 0) return Promise.resolve();

        return new Promise(resolve => {
            const finish = () => {
                control.timers.delete(timer);
                control.waiters.delete(finish);
                resolve();
            };
            const timer = setTimeout(finish, duration);
            control.timers.add(timer);
            control.waiters.add(finish);
        });
    }

    function stopComboRun(runKey) {
        const control = comboRuns.get(runKey);
        if (!control) return false;

        control.stopped = true;
        for (const timer of control.timers) clearTimeout(timer);
        control.timers.clear();
        for (const wakeWaiter of [...control.waiters]) wakeWaiter();
        control.waiters.clear();

        for (const layer of [...activeLayers]) {
            if (layer.comboRunKey !== runKey) continue;
            stopLayer(layer);
            activeLayers.delete(layer);
            if (mainAudioLayer === layer) mainAudioLayer = null;
        }

        if (comboRuns.get(runKey) === control) comboRuns.delete(runKey);
        return true;
    }

    async function runCustomCombo(comboValue, runKey) {
        const combo = normalizeComboDefinition(comboValue);
        if (!combo || !combo.name) return false;

        if (comboRuns.has(runKey)) {
            setStatus(`"${combo.name}" is already running.`);
            return false;
        }

        const control = {
            stopped: false,
            timers: new Set(),
            waiters: new Set(),
            lastLayer: null,
            pendingCrossfadeMs: 0
        };
        comboRuns.set(runKey, control);

        try {
            do {
                for (let stepIndex = 0; stepIndex < combo.steps.length; stepIndex += 1) {
                    if (control.stopped) break;

                    const step = combo.steps[stepIndex];
                    const trigger = TRIGGERS[step.triggerIndex];
                    if (!trigger || trigger.isCustomCombo || trigger.isCustomLoopStop) continue;
                    if (settings.enabledTriggers?.[trigger.name] === false) continue;

                    applyBuiltInTriggerEffect(step.triggerIndex);
                    showTriggerVisualEffect(step.triggerIndex);

                    let buffer;
                    try {
                        buffer = await getAudioBuffer(step.triggerIndex);
                    } catch (error) {
                        console.error('Bambi Obeys: combo audio load failed', trigger.name, error);
                        continue;
                    }

                    if (control.stopped) break;

                    const hasNextStep = stepIndex < combo.steps.length - 1;
                    const hasTransition = hasNextStep || combo.loop;
                    const played = await playLayer(step.triggerIndex, {
                        pan: step.pan,
                        volume: step.volume,
                        comboRunKey: runKey,
                        crossfadeMs: control.pendingCrossfadeMs,
                        crossfadeFromLayer: control.lastLayer,
                        outgoingCrossfadeMs: hasTransition ? step.crossfadeMs : 0,
                        outgoingWaitForEnd: Boolean(step.waitForEnd),
                        returnLayer: true
                    });
                    if (!played) continue;
                    control.lastLayer = played;
                    control.pendingCrossfadeMs = 0;

                    if (hasNextStep || combo.loop) {
                        const audioDurationMs = Math.ceil(buffer.duration * 1000);
                        const waitMs = step.waitForEnd
                            ? Math.max(0, audioDurationMs - step.crossfadeMs)
                            : step.delayMs;
                        await waitForComboDelay(control, waitMs);
                        control.pendingCrossfadeMs = step.crossfadeMs;
                    }
                }
            } while (combo.loop && !control.stopped);
        } catch (error) {
            console.error('Bambi Obeys: custom combo failed', combo.name, error);
        } finally {
            for (const timer of control.timers) clearTimeout(timer);
            control.timers.clear();
            for (const wakeWaiter of [...control.waiters]) wakeWaiter();
            control.waiters.clear();
            if (comboRuns.get(runKey) === control) comboRuns.delete(runKey);
        }

        return true;
    }

    function triggerAllowedLocally(index) {
        const trigger = TRIGGERS[index];
        if (!trigger) return false;

        if (
            settings.enabledTriggers &&
            settings.enabledTriggers[trigger.name] === false
        ) {
            return false;
        }

        const cooldown = Math.max(0, Number(settings.cooldownMs) || 0);
        if (cooldown > 0 && now() - lastTriggerTime < cooldown) {
            return false;
        }

        const minute = 60 * 1000;
        triggerHistory = triggerHistory.filter(
            timestamp => now() - timestamp < minute
        );

        const limit = Math.max(
            1,
            Number(settings.maxTriggersPerMinute) || 1
        );

        return triggerHistory.length < limit;
    }

    async function playTrigger(index, options = {}) {
        const trigger = TRIGGERS[index];
        if (!trigger) return false;

        // A loop's stop trigger must never be blocked by cooldown or audio limits.
        if (trigger.isCustomLoopStop) {
            const stopped = stopComboRun(`local:${trigger.comboId}`);
            setStatus(stopped ? `Stopped "${trigger.comboName}".` : 'That combo is not currently running.');
            return stopped;
        }

        if (
            !options.ignoreLocalSafety &&
            !triggerAllowedLocally(index)
        ) {
            console.log(
                'Bambi Obeys: trigger blocked by local limits/safety:',
                trigger.name
            );
            return false;
        }

        lastTriggerTime = now();
        triggerHistory.push(lastTriggerTime);

        if (trigger.isCustomCombo) {
            showTriggerVisualEffect(-1, trigger.name);
            return runCustomCombo(trigger.combo, `local:${trigger.comboId}`);
        }

        if (!options.skipCharacterEffect) {
            applyBuiltInTriggerEffect(index);
        }
        showTriggerVisualEffect(index);
        return playLayer(index);
    }

    function stopAllLayers() {
        for (const runKey of [...comboRuns.keys()]) {
            stopComboRun(runKey);
        }

        const layers = [...activeLayers];
        for (const layer of layers) {
            stopLayer(layer);
        }

        activeLayers.clear();
        mainAudioLayer = null;
        setStatus('Stopped all Bambi audio.');
    }

    // CHARACTER SLEEP / AUTO WAKE

    function getLSCGStateSettings() {
        try {
            if (
                typeof Player !== 'undefined' &&
                Player?.LSCG?.StateModule
            ) {
                return Player.LSCG.StateModule;
            }
        } catch {}

        return null;
    }

    function getLSCGSleepConfig() {
        const stateSettings =
            getLSCGStateSettings();

        if (
            !stateSettings ||
            !Array.isArray(stateSettings.states)
        ) {
            return null;
        }

        let config =
            stateSettings.states.find(
                state => state?.type === 'asleep'
            );

        if (!config) {
            config = {
                type: 'asleep',
                active: false,
                activationCount: 0,
                extensions: {}
            };

            stateSettings.states.push(config);
        }

        return config;
    }

    function getLSCGSleepState() {
        try {
            if (
                typeof Player !== 'undefined' &&
                Player?.LSCG?.StateModule?.SleepState
            ) {
                return Player.LSCG.StateModule.SleepState;
            }
        } catch {}

        try {
            if (
                window.LSCG?.StateModule?.SleepState
            ) {
                return window.LSCG.StateModule.SleepState;
            }
        } catch {}

        try {
            if (
                typeof window.LSCG?.getModule === 'function'
            ) {
                const stateModule =
                    window.LSCG.getModule('StateModule');

                if (stateModule?.SleepState) {
                    return stateModule.SleepState;
                }
            }
        } catch {}

        return null;
    }

    function isLSCGImmersive() {
        try {
            const stateSettings =
                getLSCGStateSettings();

            if (
                stateSettings &&
                typeof stateSettings.immersive === 'boolean'
            ) {
                return stateSettings.immersive;
            }
        } catch {}

        try {
            const sleepStateApi =
                getLSCGSleepState();

            const stateModule =
                sleepStateApi?.StateModule;

            if (
                stateModule &&
                typeof stateModule.settings?.immersive === 'boolean'
            ) {
                return stateModule.settings.immersive;
            }
        } catch {}

        return false;
    }

    function addBambiForceKneel() {
        try {
            if (typeof addCustomEffect === 'function') {
                addCustomEffect(
                    Player,
                    'ForceKneel'
                );
                return true;
            }
        } catch {}

        return false;
    }

    function removeBambiForceKneel() {
        try {
            if (typeof removeCustomEffect === 'function') {
                removeCustomEffect(
                    Player,
                    'ForceKneel'
                );
                return true;
            }
        } catch {}

        return false;
    }

    function setBambiSleepExpression(duration) {
        try {
            if (
                typeof CharacterSetFacialExpression !==
                'function'
            ) {
                return;
            }

            if (!!duration) {
                CharacterSetFacialExpression(
                    Player,
                    'Eyes',
                    'Closed',
                    duration / 1000
                );

                CharacterSetFacialExpression(
                    Player,
                    'Emoticon',
                    'Sleep',
                    duration / 1000
                );
            } else {
                CharacterSetFacialExpression(
                    Player,
                    'Eyes',
                    'Closed'
                );

                CharacterSetFacialExpression(
                    Player,
                    'Emoticon',
                    'Sleep'
                );
            }
        } catch (error) {
            console.error(
                'Bambi Obeys: sleep expression failed',
                error
            );
        }
    }

    function fallDownIfPossible() {
        try {
            if (
                typeof PoseSetActive === 'function' &&
                typeof Player !== 'undefined' &&
                typeof Player.CanKneel === 'function' &&
                Player.CanKneel()
            ) {
                PoseSetActive(
                    Player,
                    'Kneel',
                    true
                );
            }
        } catch (error) {
            console.debug(
                'Bambi Obeys: kneel state could not be applied',
                error
            );
        }
    }

    function releaseAllBambiGrabs() {
        // LSCG calls LeashingModule.ReleaseAllLeashingsAsSource().
        // The module is internal to LSCG, so use any exposed equivalent
        // that the current client makes available.
        try {
            const api =
                getLSCGSleepState();

            const module =
                api?.StateModule?.LeashingModule ||
                window.LSCG?.LeashingModule;

            if (
                module &&
                typeof module.ReleaseAllLeashingsAsSource ===
                'function'
            ) {
                module.ReleaseAllLeashingsAsSource();
                return true;
            }
        } catch {}

        try {
            if (
                typeof Player !== 'undefined' &&
                typeof Player.ReleaseAllLeashingsAsSource ===
                'function'
            ) {
                Player.ReleaseAllLeashingsAsSource();
                return true;
            }
        } catch {}

        return false;
    }

    function saveLSCGSleepConfig(
        config
    ) {
        if (!config) return;

        try {
            if (typeof settingsSave === 'function') {
                settingsSave(true);
                return;
            }
        } catch {}

        try {
            if (typeof localStorage !== 'undefined') {
                const playerState =
                    getLSCGStateSettings();

                if (
                    playerState &&
                    typeof playerState === 'object'
                ) {
                    // LSCG owns the actual persistent settings format.
                    // Do not attempt to recreate its complete storage key.
                }
            }
        } catch {}
    }

    function replicateLSCGSleepActivate(
        memberNumber
    ) {
        try {
            SendAction(
                "%NAME% slumps weakly as %PRONOUN% slips into unconciousness."
            );
        } catch {}

        setBambiSleepExpression();

        fallDownIfPossible();

        releaseAllBambiGrabs();

        addBambiForceKneel();

        const config =
            getLSCGSleepConfig();

        if (config) {
            config.active = true;
            config.activatedAt = Date.now();
            config.activatedBy =
                normalizeMemberNumber(memberNumber) || -1;
            config.activationCount =
                Number(config.activationCount) + 1;
            config.duration = undefined;
            saveLSCGSleepConfig(config);
        }
    }

    function replicateLSCGSleepRecover(
        emote = true
    ) {
        try {
            if (emote) {
                SendAction(
                    "%NAME%'s eyelids flutter and start to open sleepily..."
                );
            }
        } catch {}

        try {
            if (
                typeof CharacterSetFacialExpression ===
                'function'
            ) {
                CharacterSetFacialExpression(
                    Player,
                    'Eyes',
                    'Dazed',
                    15
                );

                if (
                    typeof WardrobeGetExpression ===
                    'function' &&
                    WardrobeGetExpression(
                        Player
                    )?.Emoticon ===
                    'Sleep'
                ) {
                    CharacterSetFacialExpression(
                        Player,
                        'Emoticon',
                        null
                    );
                }
            }
        } catch (error) {
            console.error(
                'Bambi Obeys: wake expression failed',
                error
            );
        }

        removeBambiForceKneel();

        const config =
            getLSCGSleepConfig();

        if (config) {
            config.active = false;
            config.recoveredAt = Date.now();
            saveLSCGSleepConfig(config);
        }
    }

    function sleepCharacterIndefinitely() {
        const sleepStateApi =
            getLSCGSleepState();

        // Use LSCG's actual SleepState object whenever
        // the client exposes it.
        if (
            sleepStateApi &&
            typeof sleepStateApi.Activate ===
            'function'
        ) {
            try {
                sleepStateApi.Activate(
                    typeof Player !== 'undefined'
                        ? Player.MemberNumber
                        : -1,
                    undefined,
                    true
                );
                return true;
            } catch (error) {
                console.error(
                    'Bambi Obeys: LSCG sleep activation failed',
                    error
                );
            }
        }

        // Fallback: replicate LSCG's SleepState.Activate().
        replicateLSCGSleepActivate(
            typeof Player !== 'undefined'
                ? Player.MemberNumber
                : -1
        );

        return false;
    }

    function wakeCharacter(
        emote = true
    ) {
        const sleepStateApi =
            getLSCGSleepState();

        if (
            sleepStateApi &&
            typeof sleepStateApi.Recover ===
            'function'
        ) {
            try {
                sleepStateApi.Recover(
                    emote
                );
                return true;
            } catch (error) {
                console.error(
                    'Bambi Obeys: LSCG wake failed',
                    error
                );
            }
        }

        // Fallback: replicate LSCG's SleepState.Recover().
        replicateLSCGSleepRecover(
            emote
        );

        return false;
    }

    function startBambiSleepState() {
        if (sleepState.active) {
            setBambiSleepExpression();
            fallDownIfPossible();
            addBambiForceKneel();
            scheduleRemainingWake();
            return;
        }

        sleepState.active = true;
        sleepState.startedAt = now();

        saveSleepState();

        sleepCharacterIndefinitely();
        refreshChatForgetObserver();
        scheduleRemainingWake();
    }

    function clearBambiSleepState() {
        if (sleepTimer) {
            clearTimeout(
                sleepTimer
            );
            sleepTimer = null;
        }

        sleepState.active = false;
        sleepState.startedAt = 0;
        saveSleepState();
    }

    function scheduleRemainingWake() {
        if (sleepTimer) {
            clearTimeout(
                sleepTimer
            );
            sleepTimer = null;
        }

        if (!sleepState.active) {
            return;
        }

        if (
            !settings.autoWakeEnabled ||
            Number(settings.autoWakeMinutes) <= 0
        ) {
            // Indefinite sleep, exactly like an LSCG SleepState with no duration.
            if (!getLSCGSleepState()) {
                setBambiSleepExpression();
                fallDownIfPossible();
                addBambiForceKneel();
            }

            return;
        }

        const total =
            Math.max(
                0,
                Number(settings.autoWakeMinutes)
            ) *
            60 *
            1000;

        const elapsed =
            now() -
            sleepState.startedAt;

        const remaining =
            Math.max(
                0,
                total - elapsed
            );

        if (remaining <= 0) {
            performAutoWake();
            return;
        }

        // Keep the exact LSCG sleep state active while the auto-wake timer runs.
        if (!getLSCGSleepState()) {
            setBambiSleepExpression();
            fallDownIfPossible();
            addBambiForceKneel();
        }

        sleepTimer =
            setTimeout(
                performAutoWake,
                remaining
            );
    }

    function performAutoWake() {
        if (!sleepState.active) {
            return;
        }

        wakeCharacter(true);
        clearBambiSleepState();

        const wakeIndex =
            triggerIndexByName(
                'Bambi wake and obey'
            );

        if (wakeIndex >= 0) {
            playTrigger(
                wakeIndex,
                {
                    ignoreLocalSafety: false,
                    trackSleep: false,
                    skipCharacterEffect: true
                }
            );
        }
    }


    // AUTHORITY

    function canTrigger(senderMemberNumber) {
        const sender = normalizeMemberNumber(senderMemberNumber);
        if (!sender) return false;

        if (settings.authorityMode === 'anyone') {
            return true;
        }

        // The Bambi whitelist is only active while Whitelist only is selected.
        if (settings.authorityMode === 'whitelist') {
            return getWhitelist().has(sender);
        }

        const senderLevel = getBambiAccessLevel(sender);
        const minimumLevel = getAuthorityMinimumLevel();

        return senderLevel <= minimumLevel;
    }


    // NETWORK

    function sendBambiAccountMessage(targetMemberNumber, payload) {
        if (typeof ServerSend !== 'function') return false;

        const target = normalizeMemberNumber(targetMemberNumber);
        if (!target) return false;

        try {
            ServerSend('AccountBeep', {
                MemberNumber: target,
                BeepType: CROSS_SERVER_BEEP_TYPE,
                IsSecret: true,
                Message: {
                    ...payload,
                    IsBambiObeys: BAMBI_BEEP_MARKER
                }
            });
            return true;
        } catch (error) {
            console.error('Bambi Obeys: cross-server send failed', error);
            return false;
        }
    }

    function sendBambiRoomMessage(targetMemberNumber, payload) {
        if (typeof ServerSend !== 'function') return false;

        try {
            const packet = {
                Type: 'Hidden',
                Content: PROTOCOL,
                Sender: typeof Player !== 'undefined' ? Player.MemberNumber : 0,
                Dictionary: [
                    {
                        message: payload
                    }
                ]
            };

            const target = normalizeMemberNumber(targetMemberNumber);
            if (target) packet.Target = target;

            ServerSend('ChatRoomChat', packet);
            return true;
        } catch (error) {
            console.error('Bambi Obeys: room hidden send failed', error);
            return false;
        }
    }

    function announcePresence() {
        const myNumber = normalizeMemberNumber(
            typeof Player !== 'undefined' ? Player.MemberNumber : 0
        );
        if (!myNumber) return;

        sendBambiRoomMessage(null, {
            type: 'presence',
            memberNumber: myNumber,
            name: typeof Player !== 'undefined' ? Player.Name || 'Bambi' : 'Bambi',
            labelXOffset: Number(settings.labelXOffset),
            labelYOffset: Number(settings.labelYOffset)
        });
    }

    function createTriggerRequestId() {
        return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }

    function sendTriggerToUser(memberNumber, triggerIndex) {
        const target = normalizeMemberNumber(memberNumber);
        const myNumber = normalizeMemberNumber(
            typeof Player !== 'undefined' ? Player.MemberNumber : 0
        );

        if (!target) {
            setStatus('Enter a Member Number or choose someone in the room.');
            return;
        }

        if (target === myNumber) {
            setStatus('Use Test Trigger Locally for yourself.');
            return;
        }

        const trigger = TRIGGERS[triggerIndex];
        if (!trigger) return;

        if (!settings.outOfRoomTriggers && !isInCurrentRoom(target)) {
            setStatus('Out of room triggers are disabled.');
            return;
        }

        const requestId = createTriggerRequestId();
        pendingTriggerRequests.set(requestId, {
            memberNumber: target,
            triggerIndex,
            triggerLabel: trigger.name
        });

        const payload = {
            type: 'trigger',
            targetMemberNumber: target,
            triggerIndex,
            requestId,
            senderName: typeof Player !== 'undefined' ? Player.Name || 'Bambi' : 'Bambi'
        };

        if (trigger.isCustomCombo) {
            payload.customCombo = {
                id: trigger.combo.id,
                name: trigger.combo.name,
                loop: Boolean(trigger.combo.loop),
                steps: trigger.combo.steps.map(step => ({
                    triggerIndex: step.triggerIndex,
                    pan: step.pan,
                    volume: step.volume,
                    delayMs: step.delayMs,
                    crossfadeMs: step.crossfadeMs,
                    waitForEnd: Boolean(step.waitForEnd)
                }))
            };
        } else if (trigger.isCustomLoopStop) {
            payload.stopComboId = trigger.comboId;
        }

        const sent = sendBambiAccountMessage(target, payload);
        if (!sent) {
            pendingTriggerRequests.delete(requestId);
            setStatus('Could not send the trigger.');
            return;
        }

        setStatus('Sent');

        setTimeout(() => {
            if (!pendingTriggerRequests.has(requestId)) return;
            pendingTriggerRequests.delete(requestId);
            setStatus('No response');
        }, 8000);
    }

    function createComboShareRequestId() {
        return `combo-share-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }

    function shareCustomComboToUser(memberNumber, comboId) {
        const target = normalizeMemberNumber(memberNumber);
        const myNumber = normalizeMemberNumber(
            typeof Player !== 'undefined' ? Player.MemberNumber : 0
        );
        const combo = customCombos.find(item => item.id === String(comboId));

        if (!target) {
            setStatus('Choose a player or enter their Member Number.');
            return false;
        }
        if (target === myNumber) {
            setStatus('You already have this combo.');
            return false;
        }
        if (!combo) {
            setStatus('Choose a custom combo to share.');
            return false;
        }

        const requestId = createComboShareRequestId();
        const transferableCombo = {
            id: combo.id,
            name: combo.name,
            loop: Boolean(combo.loop),
            steps: combo.steps.map(step => ({
                triggerIndex: step.triggerIndex,
                pan: step.pan,
                volume: step.volume,
                delayMs: step.delayMs,
                crossfadeMs: step.crossfadeMs,
                waitForEnd: Boolean(step.waitForEnd)
            }))
        };

        const sent = sendBambiAccountMessage(target, {
            type: 'combo_share_request',
            targetMemberNumber: target,
            requestId,
            senderName: typeof Player !== 'undefined' ? Player.Name || 'Bambi' : 'Bambi',
            customCombo: transferableCombo
        });

        if (!sent) {
            setStatus('Could not send the combo share request.');
            return false;
        }

        pendingComboShareSends.set(requestId, {
            memberNumber: target,
            comboName: combo.name
        });
        setStatus(`Combo share request sent for "${combo.name}".`);

        setTimeout(() => {
            if (!pendingComboShareSends.has(requestId)) return;
            pendingComboShareSends.delete(requestId);
            setStatus('No response to combo share request.');
        }, 30000);

        return true;
    }

    function respondToComboShare(requestId, accepted) {
        const index = pendingComboShares.findIndex(item => item.requestId === requestId);
        if (index < 0) return;

        const request = pendingComboShares[index];
        pendingComboShares.splice(index, 1);
        savePendingComboShares();

        let importedName = request.combo.name;
        if (accepted) {
            const baseName = request.combo.name.slice(0, 48);
            importedName = baseName;
            let suffix = 2;
            while (customCombos.some(item => item.name.toLowerCase() === importedName.toLowerCase())) {
                const ending = suffix === 2 ? ' (shared)' : ` (shared ${suffix})`;
                importedName = `${baseName.slice(0, Math.max(1, 60 - ending.length))}${ending}`;
                suffix += 1;
            }

            const imported = normalizeComboDefinition({
                ...request.combo,
                id: createComboId(),
                name: importedName
            });

            if (imported) {
                customCombos.push(imported);
                saveCustomCombos();
                if (typeof customSavedListRefresh === 'function') customSavedListRefresh();
            } else {
                accepted = false;
            }
        }

        sendBambiAccountMessage(request.senderMemberNumber, {
            type: 'combo_share_result',
            targetMemberNumber: request.senderMemberNumber,
            requestId: request.requestId,
            accepted: Boolean(accepted),
            comboName: request.combo.name,
            senderName: typeof Player !== 'undefined' ? Player.Name || 'Bambi' : 'Bambi'
        });

        setStatus(
            accepted
                ? `Accepted combo "${importedName}" from ${request.senderName}.`
                : `Refused combo "${request.combo.name}" from ${request.senderName}.`
        );
        refreshCustomShareControls();
    }

    function packetIsForMe(payload) {
        if (!payload || typeof payload !== 'object') return false;

        if (payload.type === 'presence') return true;

        const myNumber = normalizeMemberNumber(
            typeof Player !== 'undefined' ? Player.MemberNumber : 0
        );
        const target = normalizeMemberNumber(payload.targetMemberNumber);

        return target !== 0 && target === myNumber;
    }


    // SNAP AND FORGET

    function randomGagWord(length) {
        const syllables = [
            'mm',
            'mph',
            'ph',
            'hm',
            'mh',
            'mp',
            'ah',
            'uh',
            'eh',
            'am',
            'um',
            'hy',
            'py',
            'my',
            'ha',
            'pa',
            'ma'
        ];

        const targetLength = Math.max(3, Math.min(12, Number(length) || 4));
        let result = '';

        while (result.length < targetLength) {
            result += syllables[Math.floor(Math.random() * syllables.length)];
        }

        return result.slice(0, targetLength);
    }

    function muffleGagText(text) {
        return String(text || '').replace(/[\p{L}\p{N}]+/gu, token => {
            return randomGagWord(token.length);
        });
    }

    function getChatDOMContainers() {
        const selectors = [
            '#TextAreaChatLog',
            '#TextAreaChatLog2',
            '#ChatRoomChatLog',
            '.ChatRoomChatLog',
            '[id*="ChatLog" i]'
        ];

        const found = [];
        const seen = new Set();

        for (const selector of selectors) {
            let nodes = [];
            try {
                nodes = document.querySelectorAll(selector);
            } catch {
                nodes = [];
            }

            for (const node of nodes) {
                if (!node || seen.has(node)) continue;
                seen.add(node);
                found.push(node);
            }
        }

        return found.filter(node => {
            const text = String(node.textContent || '').trim();
            return text.length > 0;
        });
    }

    function getDOMNodeTime(node) {
        if (!node || typeof node.getAttribute !== 'function') return null;

        const values = [
            node.getAttribute('data-time'),
            node.getAttribute('data-timestamp'),
            node.getAttribute('data-created'),
            node.getAttribute('data-date')
        ];

        for (const value of values) {
            if (!value) continue;

            const asNumber = Number(value);
            if (Number.isFinite(asNumber)) {
                return asNumber < 10000000000 ? asNumber * 1000 : asNumber;
            }

            const parsed = Date.parse(value);
            if (Number.isFinite(parsed)) return parsed;
        }

        return null;
    }

    function muffleHistoricalChatDOM() {
        if (!chatForgetState.active || !chatForgetState.cutoff) return;

        for (const containerElement of getChatDOMContainers()) {
            for (const child of [...containerElement.childNodes]) {
                const timestamp = getDOMNodeTime(child);

                if (timestamp !== null && timestamp <= chatForgetState.cutoff) {
                    const signature = getNodeSignature(child);
                    if (signature) forgottenChatSignatures.add(signature);
                    forgottenChatObjects.add(child);
                    muffleChatDOMNode(child);
                }
            }
        }
    }

    function getNodeSignature(node) {
        if (!node) return '';

        const id = node.id || '';
        const classes = typeof node.className === 'string'
            ? node.className
            : '';
        const text = String(node.textContent || '').trim();
        const member = node.getAttribute?.('data-membernumber') ||
            node.getAttribute?.('data-member-number') || '';
        const time = node.getAttribute?.('data-time') || '';

        return `${id}|${classes}|${member}|${time}|${text}`;
    }

    function muffleDOMTree(node) {
        if (!node) return;

        if (node.nodeType === 3) {
            node.nodeValue = muffleGagText(node.nodeValue || '');
            return;
        }

        if (node.nodeType !== 1) return;

        const tag = String(node.tagName || '').toLowerCase();
        if (tag === 'script' || tag === 'style') return;

        for (const child of [...node.childNodes]) {
            muffleDOMTree(child);
        }
    }

    function getChatMessageNodes() {
        const found = [];
        const seen = new Set();

        for (const containerElement of getChatDOMContainers()) {
            try {
                if (
                    containerElement.matches &&
                    containerElement.matches('.ChatMessage.ChatMessageChat')
                ) {
                    seen.add(containerElement);
                    found.push(containerElement);
                }

                for (const node of containerElement.querySelectorAll('.ChatMessage.ChatMessageChat')) {
                    if (seen.has(node)) continue;
                    seen.add(node);
                    found.push(node);
                }
            } catch {}
        }

        return found;
    }

    function muffleChatDOMNode(node) {
        if (!node) return;

        muffleDOMTree(node);
    }

    function muffleExistingChatDOM() {
        for (const containerElement of getChatDOMContainers()) {
            for (const child of [...containerElement.childNodes]) {
                const signature = getNodeSignature(child);
                if (signature) forgottenChatSignatures.add(signature);
                forgottenChatObjects.add(child);
                muffleChatDOMNode(child);
            }
        }
    }

    function getChatLogArrays() {
        const names = [
            'ChatRoomChatLog',
            'ChatRoomChatLogData',
            'ChatRoomLog',
            'ChatRoomChatHistory'
        ];

        const result = [];
        const seen = new Set();

        for (const name of names) {
            try {
                const value = window[name];
                if (!Array.isArray(value) || seen.has(value)) continue;
                seen.add(value);
                result.push(value);
            } catch {}
        }

        return result;
    }

    function getChatEntryTime(entry) {
        if (!entry || typeof entry !== 'object') return null;

        const candidates = [
            entry.Timestamp,
            entry.TimeStamp,
            entry.Time,
            entry.CreationTime,
            entry.Date,
            entry.timestamp,
            entry.time,
            entry.date
        ];

        for (const candidate of candidates) {
            if (typeof candidate === 'number' && Number.isFinite(candidate)) {
                return candidate < 10000000000 ? candidate * 1000 : candidate;
            }

            if (typeof candidate === 'string') {
                const parsed = Date.parse(candidate);
                if (Number.isFinite(parsed)) return parsed;

                const numeric = Number(candidate);
                if (Number.isFinite(numeric)) {
                    return numeric < 10000000000 ? numeric * 1000 : numeric;
                }
            }
        }

        return null;
    }

    function muffleChatObject(entry) {
        if (!entry || typeof entry !== 'object') return;
        if (forgottenChatObjects.has(entry)) return;

        forgottenChatObjects.add(entry);

        const nameFields = [
            'Name',
            'MemberName',
            'SenderName',
            'Nickname',
            'name',
            'memberName',
            'senderName',
            'nickname'
        ];

        const textFields = [
            'Content',
            'Message',
            'Text',
            'content',
            'message',
            'text'
        ];

        for (const field of nameFields) {
            if (typeof entry[field] === 'string') {
                entry[field] = randomGagWord(4 + Math.floor(Math.random() * 5));
            }
        }

        for (const field of textFields) {
            if (typeof entry[field] === 'string') {
                entry[field] = muffleGagText(entry[field]);
            }
        }

    }

    function muffleHistoricalChatData() {
        if (!chatForgetState.active || !chatForgetState.cutoff) return;

        for (const log of getChatLogArrays()) {
            for (const entry of log) {
                const timestamp = getChatEntryTime(entry);

                if (timestamp !== null && timestamp <= chatForgetState.cutoff) {
                    muffleChatObject(entry);
                }
            }
        }
    }

    function installChatForgetObserver() {
        if (chatForgetObserver || typeof MutationObserver === 'undefined') return;

        const containers = getChatDOMContainers();
        if (containers.length === 0) return;

        chatForgetObserver = new MutationObserver(mutations => {
            for (const mutation of mutations) {
                for (const node of mutation.addedNodes) {
                    if (!node || node.nodeType !== 1) continue;

                    if (chatForgetState.active) {
                        const signature = getNodeSignature(node);
                        if (signature && forgottenChatSignatures.has(signature)) {
                            forgottenChatObjects.add(node);
                            muffleChatDOMNode(node);
                        }

                        if (node.matches?.('.ChatMessage.ChatMessageChat')) {
                            const timestamp = getDOMNodeTime(node);
                            if (timestamp !== null && timestamp <= chatForgetState.cutoff) {
                                const historicalSignature = getNodeSignature(node);
                                if (historicalSignature) {
                                    forgottenChatSignatures.add(historicalSignature);
                                }
                                forgottenChatObjects.add(node);
                                muffleChatDOMNode(node);
                            }
                        }
                    }

                    for (const child of node.querySelectorAll?.('.ChatMessage.ChatMessageChat') || []) {
                        if (chatForgetState.active) {
                            const signature = getNodeSignature(child);
                            if (signature && forgottenChatSignatures.has(signature)) {
                                forgottenChatObjects.add(child);
                                muffleChatDOMNode(child);
                            }
                        }
                    }
                }
            }
        });

        for (const node of containers) {
            try {
                chatForgetObserver.observe(node, {
                    childList: true,
                    subtree: true
                });
            } catch {}
        }
    }

    function refreshChatForgetObserver() {
        if (chatForgetState.active) {
            installChatForgetObserver();
            return;
        }

        if (chatForgetObserver) {
            try {
                chatForgetObserver.disconnect();
            } catch {}
            chatForgetObserver = null;
        }
    }

    function activateSnapAndForget() {
        chatForgetState.active = true;
        chatForgetState.cutoff = now();
        saveChatForgetState();

        muffleExistingChatDOM();
        muffleHistoricalChatData();
        refreshChatForgetObserver();
    }

    function restoreSnapAndForget() {
        if (!chatForgetState.active) return;

        // After a page refresh, use timestamps when the chat exposes them
        // so messages that happened after Snap and Forget stay clear.
        muffleHistoricalChatData();
        muffleHistoricalChatDOM();
        refreshChatForgetObserver();
    }


    // MESSAGE HANDLING
    function processBambiPayload(senderMemberNumber, payload, senderName = '') {
        if (!payload || typeof payload !== 'object') return false;

        const sender = normalizeMemberNumber(senderMemberNumber);
        if (!sender) return false;

        const myNumber = normalizeMemberNumber(
            typeof Player !== 'undefined' ? Player.MemberNumber : 0
        );

        if (sender === myNumber) return true;

        const resolvedSenderName =
            senderName ||
            payload.senderName ||
            getCharacterName(sender) ||
            'Unknown';

        if (payload.type === 'presence') {
            let labelXOffset = Number(payload.labelXOffset);
            let labelYOffset = Number(payload.labelYOffset);

            if (!Number.isFinite(labelXOffset)) labelXOffset = 300;
            if (!Number.isFinite(labelYOffset)) labelYOffset = -30;

            bambiPresence.set(sender, {
                memberNumber: sender,
                name: payload.name || resolvedSenderName,
                labelXOffset,
                labelYOffset,
                lastSeen: now()
            });

            return true;
        }

        if (payload.type === 'trigger_result') {
            const requestId = String(payload.requestId || '');
            if (!requestId) return true;

            const pending = pendingTriggerRequests.get(requestId);
            if (!pending) return true;

            pendingTriggerRequests.delete(requestId);

            if (payload.accepted === true) {
                const targetName = isInCurrentRoom(sender)
                    ? getCharacterName(sender)
                    : `#${sender}`;

                setStatus(
                    `Sent "${pending.triggerLabel || TRIGGERS[pending.triggerIndex]?.name || 'trigger'}" to ${targetName}`
                );
            } else {
                setStatus('No access');
            }

            return true;
        }

        if (payload.type === 'combo_share_result') {
            const requestId = String(payload.requestId || '');
            const pending = pendingComboShareSends.get(requestId);
            if (!pending || pending.memberNumber !== sender) return true;

            pendingComboShareSends.delete(requestId);
            const targetName = isInCurrentRoom(sender) ? getCharacterName(sender) : `#${sender}`;
            setStatus(
                payload.accepted === true
                    ? `${targetName} accepted "${pending.comboName}".`
                    : `${targetName} refused "${pending.comboName}".`
            );
            return true;
        }

        if (!packetIsForMe(payload)) return true;

        if (payload.type === 'combo_share_request') {
            const requestId = String(payload.requestId || '').slice(0, 160);
            const incomingCombo = normalizeComboDefinition(payload.customCombo);
            if (!requestId || !incomingCombo) {
                if (requestId) {
                    sendBambiAccountMessage(sender, {
                        type: 'combo_share_result',
                        targetMemberNumber: sender,
                        requestId,
                        accepted: false,
                        comboName: String(payload.customCombo?.name || 'custom combo').slice(0, 60)
                    });
                }
                return true;
            }

            const duplicate = pendingComboShares.some(item => item.requestId === requestId);
            if (!duplicate && pendingComboShares.length < 30) {
                pendingComboShares.push({
                    requestId,
                    senderMemberNumber: sender,
                    senderName: String(resolvedSenderName || payload.senderName || `#${sender}`).slice(0, 80),
                    combo: incomingCombo,
                    receivedAt: now()
                });
                savePendingComboShares();
                setStatus(`Combo share received from ${resolvedSenderName}.`);
            } else if (pendingComboShares.length >= 30) {
                sendBambiAccountMessage(sender, {
                    type: 'combo_share_result',
                    targetMemberNumber: sender,
                    requestId,
                    accepted: false,
                    comboName: incomingCombo.name
                });
            }
            return true;
        }

        if (payload.type === 'trigger') {
            const index = Number(payload.triggerIndex);
            const incomingCombo = payload.customCombo
                ? normalizeComboDefinition(payload.customCombo)
                : null;
            const stopComboId = payload.stopComboId == null
                ? ''
                : String(payload.stopComboId).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 100);
            const isCustomAction = Boolean(incomingCombo || stopComboId);

            if (payload.stopComboId != null && !stopComboId) return true;

            if (payload.customCombo && !incomingCombo) {
                const invalidRequestId = String(payload.requestId || '');
                if (invalidRequestId) {
                    sendBambiAccountMessage(sender, {
                        type: 'trigger_result',
                        targetMemberNumber: sender,
                        requestId: invalidRequestId,
                        accepted: false,
                        reason: 'invalid_combo'
                    });
                }
                return true;
            }

            if (!isCustomAction && (!Number.isInteger(index) || !TRIGGERS[index])) {
                return true;
            }

            const resultRequestId = String(payload.requestId || '');
            const sendResult = (accepted, reason = '') => {
                if (!resultRequestId) return;

                sendBambiAccountMessage(sender, {
                    type: 'trigger_result',
                    targetMemberNumber: sender,
                    requestId: resultRequestId,
                    accepted,
                    reason
                });
            };

            if (!settings.acceptIncoming) {
                setStatus('No access');
                sendResult(false, 'no_access');
                return true;
            }

            if (!settings.outOfRoomTriggers && !isInCurrentRoom(sender)) {
                setStatus('No access');
                sendResult(false, 'out_of_room');
                return true;
            }

            if (!canTrigger(sender)) {
                console.log(
                    'Bambi Obeys: trigger rejected by authority mode:',
                    settings.authorityMode,
                    'sender:',
                    sender,
                    'role:',
                    getRoleName(sender)
                );

                setStatus('No access');
                sendResult(false, 'no_access');
                return true;
            }

            sendResult(true);

            if (incomingCombo) {
                showTriggerVisualEffect(-1, incomingCombo.name);
                runCustomCombo(incomingCombo, `remote:${sender}:${incomingCombo.id}`);
            } else if (stopComboId) {
                const stopped = stopComboRun(`remote:${sender}:${stopComboId}`);
                if (stopped) setStatus(`Stopped remote combo from #${sender}.`);
            } else {
                playTrigger(index, { senderMemberNumber: sender });
            }

            return true;
        }

        return true;
    }

    function handleBambiMessage(data) {
        if (
            !data ||
            data.Type !== 'Hidden' ||
            data.Content !== PROTOCOL ||
            !Array.isArray(data.Dictionary) ||
            !data.Dictionary[0]
        ) {
            return;
        }

        const payload = data.Dictionary[0].message;
        processBambiPayload(
            data.Sender,
            payload,
            data.MemberName || ''
        );
    }

    function handleBambiAccountBeep(data) {
        if (!data || data.BeepType !== CROSS_SERVER_BEEP_TYPE) {
            return false;
        }

        const payload = data.Message;
        if (
            !payload ||
            typeof payload !== 'object' ||
            payload.IsBambiObeys !== BAMBI_BEEP_MARKER
        ) {
            return false;
        }

        processBambiPayload(
            data.MemberNumber,
            payload,
            data.MemberName || payload.senderName || ''
        );

        return true;
    }

    function handleTextTriggerMessage(data) {
        if (!data || typeof data !== 'object' || data.Type !== 'Chat') {
            return false;
        }

        if (processedTextTriggerMessages.has(data)) return false;
        processedTextTriggerMessages.add(data);

        const sender = normalizeMemberNumber(data.Sender);
        const myNumber = normalizeMemberNumber(
            typeof Player !== 'undefined' ? Player.MemberNumber : 0
        );
        if (!sender || !myNumber || sender === myNumber) return false;

        // Text triggers are incoming triggers, so respect the same receiver-side
        // switch and authority checks used for regular trigger packets.
        if (!settings.acceptIncoming || !canTrigger(sender)) return false;

        const message = String(data.Content || '')
            .replace(/<[^>]*>/g, ' ')
            .replace(/&nbsp;/gi, ' ')
            .trim();
        if (!message) return false;

        const matches = [];
        for (let index = 0; index < TRIGGERS.length; index += 1) {
            const trigger = TRIGGERS[index];
            if (!trigger || settings.enabledTriggers?.[trigger.name] === false) continue;

            const rule = getTextTriggerRule(trigger.name);
            if (!rule.enabled || !rule.phrase.trim()) continue;
            if (!textTriggerPhraseMatches(message, rule.phrase)) continue;

            matches.push({ index, phraseLength: normalizeTextTriggerText(rule.phrase).length });
        }

        if (!matches.length) return false;

        // A single chat line activates only one trigger. Prefer the longest
        // matching phrase so a specific phrase wins over a shorter overlap.
        matches.sort((a, b) => b.phraseLength - a.phraseLength || a.index - b.index);
        const selected = matches[0];
        const trigger = TRIGGERS[selected.index];

        setStatus(`Text trigger: ${trigger.name}`);
        playTrigger(selected.index, {
            senderMemberNumber: sender,
            fromTextTrigger: true
        });
        return true;
    }

    function installChatForgetHook() {
        // ChatRoomMessage is already hooked below. This helper only ensures
        // historical chat is re-muffled if Bondage Club redraws its log.
        if (chatForgetState.active) {
            muffleHistoricalChatData();
            muffleHistoricalChatDOM();
        }

        refreshChatForgetObserver();
    }

    function installChatRoomSyncHook() {
        if (!bambiMod || typeof bambiMod.hookFunction !== 'function') {
            return false;
        }

        if (window.__BAMBI_OBEYS_SYNC_HOOK_INSTALLED__) {
            return true;
        }

        try {
            bambiMod.hookFunction(
                'ChatRoomSync',
                1,
                (args, next) => {
                    const result = next(args);
                    try {
                        setTimeout(() => {
                            announcePresence();
                            refreshRoomData();
                            installChatForgetHook();
                        }, 50);
                    } catch {}
                    return result;
                }
            );

            window.__BAMBI_OBEYS_SYNC_HOOK_INSTALLED__ = true;
            return true;
        } catch (error) {
            console.error('Bambi Obeys: ChatRoomSync hook failed', error);
            return false;
        }
    }

    function installBambiMessageHook() {
        if (bambiMessageHookInstalled) return true;
        if (!bambiMod || typeof bambiMod.hookFunction !== 'function') {
            return false;
        }

        try {
            bambiMod.hookFunction(
                'ChatRoomMessage',
                1,
                (args, next) => {
                    const data = args[0];

                    try {
                        handleBambiMessage(data);
                        handleTextTriggerMessage(data);

                        installChatForgetHook();
                    } catch (error) {
                        console.error('Bambi Obeys: message handling failed', error);
                    }

                    return next(args);
                }
            );

            bambiMessageHookInstalled = true;
            return true;
        } catch (error) {
            console.error('Bambi Obeys: ChatRoomMessage hook failed', error);
            return false;
        }
    }

    function installBambiAccountBeepHook() {
        if (!bambiMod || typeof bambiMod.hookFunction !== 'function') {
            return false;
        }

        if (window.__BAMBI_OBEYS_ACCOUNT_BEEP_HOOK_INSTALLED__) {
            return true;
        }

        try {
            bambiMod.hookFunction(
                'ServerAccountBeep',
                10,
                (args, next) => {
                    const data = args[0];

                    try {
                        if (handleBambiAccountBeep(data)) {
                            return;
                        }
                    } catch (error) {
                        console.error(
                            'Bambi Obeys: account beep handling failed',
                            error
                        );
                    }

                    return next(args);
                }
            );

            window.__BAMBI_OBEYS_ACCOUNT_BEEP_HOOK_INSTALLED__ = true;
            return true;
        } catch (error) {
            console.error('Bambi Obeys: ServerAccountBeep hook failed', error);
            return false;
        }
    }

    // CHARACTER SLEEP HOOKS

    function installBambiSleepHooks() {
        if (bambiSleepHooksInstalled) {
            return true;
        }

        if (
            !bambiMod ||
            typeof bambiMod.hookFunction !== 'function'
        ) {
            return false;
        }

        const hook = (name, priority, callback) => {
            try {
                bambiMod.hookFunction(
                    name,
                    priority,
                    callback
                );
                return true;
            } catch (error) {
                console.debug(
                    `Bambi Obeys: ${name} sleep hook unavailable`,
                    error
                );
                return false;
            }
        };

        hook(
            'ChatRoomSync',
            10,
            (args, next) => {
                const result = next(args);

                if (sleepState.active) {
                    setBambiSleepExpression();
                    fallDownIfPossible();
                    addBambiForceKneel();
                }

                return result;
            }
        );

        hook(
            'TimerProcess',
            10,
            (args, next) => {
                const result = next(args);

                if (sleepState.active) {
                    setBambiSleepExpression();
                    fallDownIfPossible();
                    addBambiForceKneel();
                }

                return result;
            }
        );

        hook(
            'Player.CanTalk',
            1,
            (args, next) => {
                if (sleepState.active) {
                    return false;
                }

                return next(args);
            }
        );

        // LSCG's SleepState only restricts walking while immersive.
        hook(
            'Player.CanWalk',
            1,
            (args, next) => {
                if (
                    sleepState.active &&
                    isLSCGImmersive()
                ) {
                    return false;
                }

                return next(args);
            }
        );

        hook(
            'Player.CanChangeClothesOn',
            1,
            (args, next) => {
                if (sleepState.active) {
                    return false;
                }

                return next(args);
            }
        );

        hook(
            'Player.CanInteract',
            1,
            (args, next) => {
                if (sleepState.active) {
                    return false;
                }

                return next(args);
            }
        );

        hook(
            'InventoryGroupIsBlockedForCharacter',
            1,
            (args, next) => {
                if (sleepState.active) {
                    return true;
                }

                return next(args);
            }
        );

        hook(
            'ChatRoomCanAttemptStand',
            1,
            (args, next) => {
                if (sleepState.active) {
                    return false;
                }

                return next(args);
            }
        );

        hook(
            'PoseCanChangeUnaided',
            6,
            (args, next) => {
                if (sleepState.active) {
                    return false;
                }

                return next(args);
            }
        );

        hook(
            'DialogFacialExpressionsLoad',
            5,
            (args, next) => {
                if (sleepState.active) {
                    return;
                }

                return next(args);
            }
        );

        // These are the same expression-menu restrictions LSCG installs
        // for the Eyes and Emoticon restrictions on SleepState.
        try {
            if (
                typeof DialogSelfMenuMapping !== 'undefined' &&
                DialogSelfMenuMapping?.Expression?.clickStatusCallbacks
            ) {
                DialogSelfMenuMapping.Expression.clickStatusCallbacks.bambiObeys =
                    (C, clickedExpression) => {
                        if (!sleepState.active) return null;

                        if (clickedExpression.Group !== 'Emoticon') {
                            return 'Movement restricted by LSCG';
                        }

                        switch (clickedExpression.Group) {
                            case 'Eyes':
                                return 'Eyes restricted by LSCG';
                            case 'Emoticon':
                                return 'Emoticon restricted by LSCG';
                            default:
                                return null;
                        }
                    };
            }

            const menubarValidator = () => {
                if (!sleepState.active) {
                    return null;
                }

                return {
                    state: 'disabled',
                    status: 'Movement restricted by LSCG'
                };
            };

            if (
                typeof DialogSelfMenuMapping !== 'undefined' &&
                DialogSelfMenuMapping?.Expression?.menubarEventListeners
            ) {
                const blink =
                    DialogSelfMenuMapping.Expression.menubarEventListeners.blink;
                const clear =
                    DialogSelfMenuMapping.Expression.menubarEventListeners.clear;

                if (blink) {
                    (blink.validate ??= {}).bambiObeys = menubarValidator;
                }

                if (clear) {
                    (clear.validate ??= {}).bambiObeys = menubarValidator;
                }
            }
        } catch (error) {
            console.debug(
                'Bambi Obeys: expression menu restrictions unavailable',
                error
            );
        }

        hook(
            'ServerSend',
            5,
            (args, next) => {
                if (
                    sleepState.active &&
                    args[0] === 'ChatRoomChat' &&
                    args[1]?.Type === 'Chat' &&
                    String(args[1]?.Content || '')[0] !== '('
                ) {
                    try {
                        if (typeof SendAction === 'function') {
                            SendAction(
                                [
                                    "%NAME%'s eyes move dreamily under %POSSESSIVE% closed eyelids...",
                                    "%NAME% exhales slowly, fully relaxed...",
                                    "%NAME%'s muscles twitch weakly in %POSSESSIVE% sleep...",
                                    "%NAME% moans softly and relaxes..."
                                ][
                                    Math.floor(
                                        Math.random() * 4
                                    )
                                ]
                            );
                        }
                    } catch {}

                    return null;
                }

                return next(args);
            }
        );

        bambiSleepHooksInstalled = true;
        return true;
    }


    // BAMBI LABELS
    function getMainCanvasContext() {
        try {
            if (
                typeof MainCanvasCtx !== 'undefined' &&
                MainCanvasCtx &&
                typeof MainCanvasCtx.fillText === 'function'
            ) {
                return MainCanvasCtx;
            }
        } catch {}

        try {
            if (typeof MainCanvas !== 'undefined' && MainCanvas) {
                if (typeof MainCanvas.fillText === 'function') {
                    return MainCanvas;
                }

                if (typeof MainCanvas.getContext === 'function') {
                    const ctx = MainCanvas.getContext('2d');
                    if (ctx && typeof ctx.fillText === 'function') {
                        return ctx;
                    }
                }
            }
        } catch {}

        return null;
    }

    function drawBambiLabel(context, memberNumber, charX, charY, zoom) {
        if (!settings.showBambiLabels) return;

        const normalized = normalizeMemberNumber(memberNumber);
        if (!normalized) return;

        const myNumber = normalizeMemberNumber(Player?.MemberNumber);
        const isMe = normalized === myNumber;

        let labelXOffset;
        let labelYOffset;

        if (isMe) {
            labelXOffset = Number(settings.labelXOffset);
            labelYOffset = Number(settings.labelYOffset);
        } else {
            const presence = bambiPresence.get(normalized);
            if (!presence) return;

            if (now() - Number(presence.lastSeen) > 15000) return;
            if (!isInCurrentRoom(normalized)) return;

            labelXOffset = Number(presence.labelXOffset);
            labelYOffset = Number(presence.labelYOffset);
        }

        if (!Number.isFinite(labelXOffset)) labelXOffset = 300;
        if (!Number.isFinite(labelYOffset)) labelYOffset = -30;

        const x = Number(charX);
        const y = Number(charY);
        const zoomValue = Number(zoom);

        if (
            !Number.isFinite(x) ||
            !Number.isFinite(y) ||
            !Number.isFinite(zoomValue)
        ) {
            return;
        }

        const text = String(settings.labelText || 'Bambi');
        const alpha = Math.max(
            0,
            Math.min(1, Number(settings.labelOpacity))
        );

        try {
            context.save();
            context.globalAlpha = alpha;
            context.fillStyle = '#ff8fc7';
            context.font = 'bold 18px Arial';
            context.textAlign = 'center';
            context.textBaseline = 'middle';

            const labelX = x + labelXOffset;
            const labelY = y + 950 * zoomValue + labelYOffset;

            if (typeof context.shadowColor !== 'undefined') {
                context.shadowColor = 'rgba(255,105,180,0.9)';
                context.shadowBlur = 4;
            }

            context.fillText(text, labelX, labelY);
        } catch (error) {
            console.error('Bambi Obeys: label draw failed', error);
        } finally {
            try {
                context.restore();
            } catch {}
        }
    }

    function installBambiLabelHook() {
        if (bambiDrawHookInstalled) return true;
        if (!bambiMod || typeof bambiMod.hookFunction !== 'function') {
            return false;
        }

        try {
            bambiMod.hookFunction(
                'ChatRoomDrawCharacterStatusIcons',
                1,
                (args, next) => {
                    const result = next(args);

                    try {
                        const [C, CharX, CharY, Zoom] = args;
                        if (!settings.showBambiLabels) return result;
                        if (!C?.MemberNumber) return result;

                        const context = getMainCanvasContext();
                        if (!context) return result;

                        drawBambiLabel(
                            context,
                            C.MemberNumber,
                            CharX,
                            CharY,
                            Zoom
                        );
                    } catch (error) {
                        console.error('Bambi Obeys: label hook failed', error);
                    }

                    return result;
                }
            );

            bambiDrawHookInstalled = true;
            return true;
        } catch (error) {
            console.error(
                'Bambi Obeys: ChatRoomDrawCharacterStatusIcons hook failed',
                error
            );
            return false;
        }
    }


    // UI HELPERS

    function makeButton(label, onClick, primary = false) {
        const button = document.createElement('button');
        button.textContent = label;

        Object.assign(button.style, {
            width: '100%',
            padding: '8px',
            marginBottom: '8px',
            cursor: 'pointer',
            background: primary ? '#ff4fa3' : '#6b3158',
            color: '#fff',
            border: primary
                ? '1px solid #ff8fc7'
                : '1px solid #9d477e',
            borderRadius: '5px',
            fontWeight: primary ? 'bold' : 'normal'
        });

        button.addEventListener('click', event => {
            event.preventDefault();
            onClick();
        });

        return button;
    }

    function makeCheckbox(labelText, checked, onChange) {
        const row = document.createElement('label');
        Object.assign(row.style, {
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            marginBottom: '7px',
            cursor: 'pointer'
        });

        const input = document.createElement('input');
        input.type = 'checkbox';
        input.checked = Boolean(checked);

        input.addEventListener('change', () => {
            onChange(input.checked);
        });

        const text = document.createElement('span');
        text.textContent = labelText;

        row.appendChild(input);
        row.appendChild(text);
        return row;
    }

    function makeNumberSlider(
        labelText,
        min,
        max,
        step,
        initial,
        formatValue,
        onChange
    ) {
        const wrapper = document.createElement('div');
        wrapper.style.marginBottom = '12px';

        const header = document.createElement('div');
        Object.assign(header.style, {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '4px'
        });

        const label = document.createElement('span');
        label.textContent = labelText;
        label.style.color = '#ffb8d9';
        label.style.fontSize = '12px';

        const value = document.createElement('span');
        value.style.color = '#fff';
        value.style.fontSize = '12px';

        const input = document.createElement('input');
        input.type = 'range';
        input.min = String(min);
        input.max = String(max);
        input.step = String(step);
        input.value = String(initial);
        input.style.width = '100%';

        function updateValue() {
            const numeric = Number(input.value);
            value.textContent = formatValue(numeric);
        }

        input.addEventListener('input', () => {
            const numeric = Number(input.value);
            updateValue();
            onChange(numeric);
        });

        header.appendChild(label);
        header.appendChild(value);
        wrapper.appendChild(header);
        wrapper.appendChild(input);

        updateValue();
        return wrapper;
    }

    function styleSelect(select) {
        Object.assign(select.style, {
            width: '100%',
            padding: '7px',
            marginBottom: '7px',
            boxSizing: 'border-box',
            background: '#fff0f7',
            color: '#48172f',
            border: '1px solid #ff69b4',
            borderRadius: '5px'
        });
    }

    function createContentArea() {
        const content = document.createElement('div');
        Object.assign(content.style, {
            maxHeight: '65vh',
            overflowY: 'auto',
            paddingRight: '3px'
        });
        return content;
    }

    function switchTab(tabName) {
        activeTab = tabName;

        for (const [name, button] of Object.entries(tabs)) {
            button.style.background =
                name === activeTab ? '#ff4fa3' : '#5b2447';
        }

        for (const [name, content] of Object.entries(tabContents)) {
            content.style.display =
                name === activeTab ? 'block' : 'none';
        }
    }


    // AUTHORITY TAB

    function buildAuthorityTab(content) {
        const heading = document.createElement('div');
        heading.textContent = 'Trigger authority';
        heading.style.fontWeight = 'bold';
        heading.style.marginBottom = '7px';
        content.appendChild(heading);

        const description = document.createElement('div');
        description.textContent =
            'Choose who is allowed to send Bambi triggers. This does not depend on connections.';
        Object.assign(description.style, {
            color: '#d994ba',
            fontSize: '11px',
            lineHeight: '1.4',
            marginBottom: '10px'
        });
        content.appendChild(description);

        const modes = [
            ['owner', 'Owner only'],
            ['lover', 'Lovers only'],
            ['friends', 'Friends only'],
            ['whitelist', 'Whitelist only'],
            ['anyone', 'Anyone']
        ];

        for (const [value, labelText] of modes) {
            const row = document.createElement('label');
            Object.assign(row.style, {
                display: 'flex',
                gap: '7px',
                marginBottom: '7px',
                cursor: 'pointer'
            });

            const input = document.createElement('input');
            input.type = 'radio';
            input.name = 'bambi-authority';
            input.value = value;
            input.checked =
                settings.authorityMode === value;

            input.addEventListener('change', () => {
                if (!input.checked) return;

                settings.authorityMode = value;

                saveSettings();
                refreshAllUI();
            });

            const label = document.createElement('span');
            label.textContent = labelText;

            row.appendChild(input);
            row.appendChild(label);
            content.appendChild(row);
        }

        whitelistLabelElement =
            document.createElement('div');

        whitelistLabelElement.textContent =
            'Bambi whitelist Member Numbers';

        Object.assign(
            whitelistLabelElement.style,
            {
                color: '#ffb8d9',
                fontSize: '12px',
                marginTop: '12px',
                marginBottom: '4px'
            }
        );

        content.appendChild(
            whitelistLabelElement
        );

        whitelistInput =
            document.createElement('textarea');

        whitelistInput.value =
            settings.whitelist;

        whitelistInput.placeholder =
            '12345, 67890, 13579';

        Object.assign(
            whitelistInput.style,
            {
                width: '100%',
                minHeight: '60px',
                boxSizing: 'border-box',
                background: '#fff0f7',
                color: '#48172f',
                border: '1px solid #ff69b4',
                borderRadius: '5px',
                padding: '6px',
                resize: 'vertical',
                marginBottom: '4px'
            }
        );

        whitelistInput.addEventListener(
            'change',
            () => {
                // Keep the saved list even when the mode changes.
                settings.whitelist =
                    whitelistInput.value;

                saveSettings();
                refreshAllUI();
            }
        );

        content.appendChild(
            whitelistInput
        );

        const whitelistNote =
            document.createElement('div');

        whitelistNote.textContent =
            'Whitelist entries are only active while Whitelist only is selected. Your saved IDs stay here when another authority mode is selected.';

        Object.assign(
            whitelistNote.style,
            {
                fontSize: '10px',
                color: '#b77d9e',
                lineHeight: '1.4',
                marginBottom: '8px'
            }
        );

        content.appendChild(
            whitelistNote
        );

        const roleHeading =
            document.createElement('div');

        roleHeading.textContent =
            'Selected target access';

        Object.assign(
            roleHeading.style,
            {
                color: '#ffb8d9',
                fontSize: '12px',
                marginTop: '8px',
                marginBottom: '4px'
            }
        );

        content.appendChild(
            roleHeading
        );

        authorityRoleStatus =
            document.createElement('div');

        Object.assign(
            authorityRoleStatus.style,
            {
                fontSize: '11px',
                color: '#d994ba',
                lineHeight: '1.4',
                minHeight: '34px'
            }
        );

        content.appendChild(
            authorityRoleStatus
        );

        const note =
            document.createElement('div');

        note.textContent =
            'Authority follows BCX access levels when available. Higher-authority roles retain access to lower minimum levels, the same way BCX permissions work.';

        Object.assign(
            note.style,
            {
                fontSize: '10px',
                color: '#b77d9e',
                lineHeight: '1.4',
                marginTop: '8px'
            }
        );

        content.appendChild(note);

        refreshAuthorityControls();
    }


    // TRIGGERS TAB

    function buildTriggersTab(content) {
        const targetLabel = document.createElement('div');
        targetLabel.textContent = 'Target';
        Object.assign(targetLabel.style, {
            color: '#ffb8d9',
            fontSize: '12px',
            marginBottom: '4px'
        });
        content.appendChild(targetLabel);

        targetSelect = document.createElement('select');
        styleSelect(targetSelect);
        targetSelect.addEventListener('change', () => {
            selectedTarget = targetSelect.value;
            if (targetMemberInput) targetMemberInput.value = '';
            refreshAuthorityRoleStatus();
        });
        content.appendChild(targetSelect);

        const remoteLabel = document.createElement('div');
        remoteLabel.textContent = 'Or enter a Member Number';
        Object.assign(remoteLabel.style, {
            color: '#ffb8d9',
            fontSize: '11px',
            marginTop: '4px',
            marginBottom: '4px'
        });
        content.appendChild(remoteLabel);

        targetMemberInput = document.createElement('input');
        targetMemberInput.type = 'number';
        targetMemberInput.min = '1';
        targetMemberInput.placeholder = 'Member Number';
        Object.assign(targetMemberInput.style, {
            width: '100%',
            padding: '7px',
            marginBottom: '8px',
            boxSizing: 'border-box',
            background: '#fff0f7',
            color: '#48172f',
            border: '1px solid #ff69b4',
            borderRadius: '5px'
        });

        targetMemberInput.addEventListener('input', () => {
            const value = normalizeMemberNumber(targetMemberInput.value);
            selectedTarget = value ? String(value) : '';
            if (targetSelect) targetSelect.value = '';
            refreshAuthorityRoleStatus();
        });

        content.appendChild(targetMemberInput);

        const triggerLabel = document.createElement('div');
        triggerLabel.textContent = 'Trigger';
        Object.assign(triggerLabel.style, {
            color: '#ffb8d9',
            fontSize: '12px',
            marginBottom: '4px'
        });
        content.appendChild(triggerLabel);

        triggerSelect = document.createElement('select');
        styleSelect(triggerSelect);

        refreshTriggerOptions();

        triggerSelect.addEventListener('change', () => {
            selectedTrigger = Number(triggerSelect.value);
            refreshTriggerDescription();
        });

        content.appendChild(triggerSelect);

        triggerDescription = document.createElement('div');
        Object.assign(triggerDescription.style, {
            fontSize: '11px',
            color: '#d994ba',
            lineHeight: '1.4',
            minHeight: '46px',
            marginBottom: '8px'
        });
        content.appendChild(triggerDescription);

        content.appendChild(
            makeButton(
                '▶ Send Trigger',
                () => {
                    const inputTarget = normalizeMemberNumber(targetMemberInput?.value);
                    const finalTarget = inputTarget || normalizeMemberNumber(selectedTarget);

                    if (!finalTarget) {
                        setStatus('Choose a target or enter a Member Number.');
                        return;
                    }

                    sendTriggerToUser(finalTarget, selectedTrigger);
                },
                true
            )
        );

        content.appendChild(
            makeButton(
                '▶ Test Trigger Locally',
                () => playTrigger(selectedTrigger),
                false
            )
        );

        const targetingNote = document.createElement('div');
        targetingNote.textContent =
            'Cross-server targets work through the Member Number field when out-of-room triggers are enabled.';
        Object.assign(targetingNote.style, {
            fontSize: '10px',
            color: '#b77d9e',
            lineHeight: '1.4'
        });
        content.appendChild(targetingNote);

        refreshTriggerDescription();
    }

    function refreshTriggerOptions() {
        if (!triggerSelect) return;

        const previous = Number(triggerSelect.value);
        triggerSelect.innerHTML = '';

        TRIGGERS.forEach((trigger, index) => {
            const option = document.createElement('option');
            option.value = String(index);
            option.textContent = trigger.name;
            triggerSelect.appendChild(option);
        });

        if (Number.isInteger(previous) && TRIGGERS[previous]) {
            selectedTrigger = previous;
        } else if (!TRIGGERS[selectedTrigger]) {
            selectedTrigger = 0;
        }

        triggerSelect.value = String(selectedTrigger);
        refreshTriggerDescription();
    }

    function refreshTriggerDescription() {
        if (!triggerDescription) return;
        triggerDescription.textContent =
            TRIGGERS[selectedTrigger]?.description || '';
    }

    function refreshCustomLimitControls() {
        if (!customLimitsContainer) return;
        customLimitsContainer.innerHTML = '';

        if (customCombos.length === 0) {
            const note = document.createElement('div');
            note.textContent = 'Your custom combos will appear here after you save them.';
            Object.assign(note.style, {
                color: '#b77d9e',
                fontSize: '10px',
                lineHeight: '1.4',
                marginBottom: '8px'
            });
            customLimitsContainer.appendChild(note);
            return;
        }

        for (const combo of customCombos) {
            customLimitsContainer.appendChild(
                makeCheckbox(
                    combo.name,
                    settings.enabledTriggers[combo.name] !== false,
                    checked => {
                        settings.enabledTriggers[combo.name] = checked;
                        saveSettings();
                    }
                )
            );
        }
    }


    function refreshAuthorityControls() {
        const whitelistEnabled =
            settings.authorityMode === 'whitelist';

        if (whitelistInput) {
            whitelistInput.disabled =
                !whitelistEnabled;

            whitelistInput.style.background =
                whitelistEnabled
                    ? '#fff0f7'
                    : '#5a4a52';

            whitelistInput.style.color =
                whitelistEnabled
                    ? '#48172f'
                    : '#aaa';

            whitelistInput.style.borderColor =
                whitelistEnabled
                    ? '#ff69b4'
                    : '#777';

            whitelistInput.style.cursor =
                whitelistEnabled
                    ? 'text'
                    : 'not-allowed';

            whitelistInput.style.opacity =
                whitelistEnabled
                    ? '1'
                    : '0.55';
        }

        if (whitelistLabelElement) {
            whitelistLabelElement.style.color =
                whitelistEnabled
                    ? '#ffb8d9'
                    : '#777';

            whitelistLabelElement.style.opacity =
                whitelistEnabled
                    ? '1'
                    : '0.65';
        }
    }

    function refreshAuthorityRoleStatus() {
        if (!authorityRoleStatus) return;

        const target = normalizeMemberNumber(
            targetMemberInput?.value || selectedTarget
        );

        if (!target) {
            authorityRoleStatus.textContent =
                `Current authority: ${getAuthorityModeLabel()}. Select a target to inspect their role.`;
            return;
        }

        const allowed = canTrigger(target);
        const role = getRoleName(target);
        const name = isInCurrentRoom(target)
            ? getCharacterName(target)
            : `Member #${target}`;

        authorityRoleStatus.textContent =
            `${name}: ${role}. ${allowed ? 'Allowed to send triggers.' : 'Not allowed to send triggers.'}`;
    }


    // TEXT TRIGGER SETTINGS

    function refreshTextTriggerControls() {
        if (!textTriggerControlsContainer) return;
        textTriggerControlsContainer.innerHTML = '';

        if (!TRIGGERS.length) {
            const empty = document.createElement('div');
            empty.textContent = 'No triggers are available yet.';
            empty.style.color = '#b77d9e';
            empty.style.fontSize = '10px';
            textTriggerControlsContainer.appendChild(empty);
            return;
        }

        const activateAllButton = makeButton(
            '✓ Activate all text triggers',
            activateAllTextTriggers,
            true
        );
        activateAllButton.style.marginBottom = '9px';
        textTriggerControlsContainer.appendChild(activateAllButton);

        const fixedPhraseNote = document.createElement('div');
        fixedPhraseNote.textContent =
            'Each trigger activates when its exact name is written in room chat. Trigger phrases cannot be customized. New combos are added disabled.';
        Object.assign(fixedPhraseNote.style, {
            color: '#b77d9e',
            fontSize: '10px',
            lineHeight: '1.4',
            marginBottom: '9px'
        });
        textTriggerControlsContainer.appendChild(fixedPhraseNote);

        for (const trigger of TRIGGERS) {
            const rule = getTextTriggerRule(trigger.name);
            const card = document.createElement('div');
            Object.assign(card.style, {
                border: '1px solid #75405d',
                borderRadius: '6px',
                padding: '7px',
                marginBottom: '7px',
                background: 'rgba(255, 143, 199, 0.035)'
            });

            const title = document.createElement('div');
            title.textContent = trigger.name;
            Object.assign(title.style, {
                color: '#ffb8d9',
                fontSize: '11px',
                fontWeight: 'bold',
                marginBottom: '4px'
            });
            card.appendChild(title);

            card.appendChild(
                makeCheckbox(
                    'Allow text trigger',
                    rule.enabled,
                    checked => {
                        setTextTriggerRule(trigger.name, { enabled: checked });
                        refreshTextTriggerControls();
                    }
                )
            );

            const phraseLabel = document.createElement('div');
            phraseLabel.textContent = `Chat phrase: ${trigger.name}`;
            Object.assign(phraseLabel.style, {
                color: '#d994ba',
                fontSize: '10px',
                margin: '3px 0 1px'
            });
            card.appendChild(phraseLabel);
            textTriggerControlsContainer.appendChild(card);
        }
    }

    // LIMITS TAB

    function buildLimitsTab(content) {
        const heading = document.createElement('div');
        heading.textContent = 'Trigger limits';
        heading.style.fontWeight = 'bold';
        heading.style.marginBottom = '8px';
        content.appendChild(heading);

        content.appendChild(
            makeCheckbox(
                'Accept incoming triggers',
                settings.acceptIncoming,
                checked => {
                    settings.acceptIncoming = checked;
                    saveSettings();
                }
            )
        );

        content.appendChild(
            makeCheckbox(
                'Out of room triggers',
                settings.outOfRoomTriggers,
                checked => {
                    settings.outOfRoomTriggers = checked;
                    saveSettings();
                    refreshAllUI();
                }
            )
        );

        const rangeNote = document.createElement('div');
        rangeNote.textContent =
            'When disabled, a trigger sender must be in the same room as Bambi. Cross-server or cross-room trigger packets are rejected.';
        Object.assign(rangeNote.style, {
            fontSize: '10px',
            color: '#b77d9e',
            lineHeight: '1.4',
            marginBottom: '10px'
        });
        content.appendChild(rangeNote);

        const autoHeading = document.createElement('div');
        autoHeading.textContent = 'Sleep limit';
        autoHeading.style.fontWeight = 'bold';
        autoHeading.style.margin = '8px 0 7px';
        content.appendChild(autoHeading);

        content.appendChild(
            makeCheckbox(
                'Auto wake enabled',
                settings.autoWakeEnabled,
                checked => {
                    settings.autoWakeEnabled = checked;
                    saveSettings();
                    scheduleRemainingWake();
                }
            )
        );

        content.appendChild(
            makeNumberSlider(
                'Auto wake after sleep',
                0,
                60,
                1,
                settings.autoWakeMinutes,
                value => value === 0 ? 'Indefinite' : `${value} min`,
                value => {
                    settings.autoWakeMinutes = value;
                    saveSettings();
                    scheduleRemainingWake();
                }
            )
        );

        const explanation = document.createElement('div');
        explanation.textContent =
            'The Bambi sleep trigger itself is indefinite. This option only controls whether the separate auto-wake timer wakes her later.';
        Object.assign(explanation.style, {
            fontSize: '10px',
            color: '#b77d9e',
            lineHeight: '1.4',
            marginBottom: '10px'
        });
        content.appendChild(explanation);

        const enabledHeading = document.createElement('div');
        enabledHeading.textContent = 'Allowed triggers';
        enabledHeading.style.fontWeight = 'bold';
        enabledHeading.style.margin = '8px 0 7px';
        content.appendChild(enabledHeading);

        TRIGGERS.slice(0, BUILTIN_TRIGGER_COUNT).forEach(trigger => {
            content.appendChild(
                makeCheckbox(
                    trigger.name,
                    settings.enabledTriggers[trigger.name] !== false,
                    checked => {
                        settings.enabledTriggers[trigger.name] = checked;
                        saveSettings();
                    }
                )
            );
        });

        const textHeading = document.createElement('div');
        textHeading.textContent = 'Chat text triggers';
        Object.assign(textHeading.style, {
            fontWeight: 'bold',
            margin: '14px 0 5px'
        });
        content.appendChild(textHeading);

        const textNote = document.createElement('div');
        textNote.textContent =
            'Enable text activation for each trigger, or activate all current triggers at once. The phrase is always the trigger name. Matches are case-insensitive and require the sender to pass your current authority settings. Only normal room chat is checked; your own messages are ignored.';
        Object.assign(textNote.style, {
            fontSize: '10px',
            color: '#b77d9e',
            lineHeight: '1.4',
            marginBottom: '8px'
        });
        content.appendChild(textNote);

        textTriggerControlsContainer = document.createElement('div');
        content.appendChild(textTriggerControlsContainer);
        refreshTextTriggerControls();

        const customLimitsHeading = document.createElement('div');
        customLimitsHeading.textContent = 'Custom combos';
        Object.assign(customLimitsHeading.style, {
            fontWeight: 'bold',
            margin: '12px 0 7px'
        });
        content.appendChild(customLimitsHeading);

        customLimitsContainer = document.createElement('div');
        content.appendChild(customLimitsContainer);
        refreshCustomLimitControls();

        content.appendChild(
            makeButton(
                'Stop all currently playing audio',
                stopAllLayers,
                false
            )
        );
    }


    // CUSTOMIZATION TAB

    function buildCustomizationTab(content) {
        const heading = document.createElement('div');
        heading.textContent = 'Audio';
        heading.style.fontWeight = 'bold';
        heading.style.marginBottom = '8px';
        content.appendChild(heading);

        content.appendChild(
            makeNumberSlider(
                'Maximum simultaneous layers',
                1,
                10,
                1,
                settings.maxSimultaneous,
                value => `${value}`,
                value => {
                    settings.maxSimultaneous = value;
                    saveSettings();
                }
            )
        );

        content.appendChild(
            makeNumberSlider(
                'Secondary trigger volume',
                10,
                100,
                5,
                Math.round(Number(settings.secondaryVolume) * 100),
                value => `${value}%`,
                value => {
                    settings.secondaryVolume = value / 100;
                    saveSettings();
                }
            )
        );

        content.appendChild(
            makeNumberSlider(
                'Fade in',
                0,
                1000,
                10,
                settings.fadeInMs,
                value => `${value} ms`,
                value => {
                    settings.fadeInMs = value;
                    saveSettings();
                }
            )
        );

        content.appendChild(
            makeNumberSlider(
                'Fade out',
                0,
                2000,
                10,
                settings.fadeOutMs,
                value => `${value} ms`,
                value => {
                    settings.fadeOutMs = value;
                    saveSettings();
                }
            )
        );

        content.appendChild(
            makeCheckbox(
                'Alternate secondary triggers between ears',
                settings.alternateEars,
                checked => {
                    settings.alternateEars = checked;
                    saveSettings();
                }
            )
        );

        content.appendChild(
            makeNumberSlider(
                'Trigger cooldown',
                0,
                5000,
                50,
                settings.cooldownMs,
                value => value === 0 ? 'Disabled' : `${value} ms`,
                value => {
                    settings.cooldownMs = value;
                    saveSettings();
                }
            )
        );

        content.appendChild(
            makeNumberSlider(
                'Maximum triggers per minute',
                1,
                120,
                1,
                settings.maxTriggersPerMinute,
                value => `${value}`,
                value => {
                    settings.maxTriggersPerMinute = value;
                    saveSettings();
                }
            )
        );

        const labelHeading = document.createElement('div');
        labelHeading.textContent = 'Bambi label';
        labelHeading.style.fontWeight = 'bold';
        labelHeading.style.margin = '14px 0 7px';
        content.appendChild(labelHeading);

        content.appendChild(
            makeCheckbox(
                'Show Bambi labels',
                settings.showBambiLabels,
                checked => {
                    settings.showBambiLabels = checked;
                    saveSettings();
                }
            )
        );

        const textLabel = document.createElement('div');
        textLabel.textContent = 'Label text';
        textLabel.style.color = '#ffb8d9';
        textLabel.style.fontSize = '12px';
        textLabel.style.marginBottom = '4px';
        content.appendChild(textLabel);

        const textInput = document.createElement('input');
        textInput.type = 'text';
        textInput.value = settings.labelText;
        Object.assign(textInput.style, {
            width: '100%',
            boxSizing: 'border-box',
            padding: '7px',
            background: '#fff0f7',
            color: '#48172f',
            border: '1px solid #ff69b4',
            borderRadius: '5px',
            marginBottom: '8px'
        });

        textInput.addEventListener('change', () => {
            settings.labelText = textInput.value || 'Bambi';
            saveSettings();
        });

        content.appendChild(textInput);

        content.appendChild(
            makeNumberSlider(
                'Label opacity',
                0,
                100,
                1,
                Math.round(Number(settings.labelOpacity) * 100),
                value => `${value}%`,
                value => {
                    settings.labelOpacity = value / 100;
                    saveSettings();
                }
            )
        );

        content.appendChild(
            makeNumberSlider(
                'Horizontal label offset',
                -600,
                600,
                5,
                settings.labelXOffset,
                value => `${value}px`,
                value => {
                    settings.labelXOffset = value;
                    saveSettings();
                }
            )
        );

        content.appendChild(
            makeNumberSlider(
                'Vertical label offset',
                -600,
                600,
                5,
                settings.labelYOffset,
                value => `${value}px`,
                value => {
                    settings.labelYOffset = value;
                    saveSettings();
                }
            )
        );
    }


    // CUSTOM TAB

    function buildCustomTab(content) {
        const heading = document.createElement('div');
        heading.textContent = 'Custom trigger combos';
        Object.assign(heading.style, {
            fontWeight: 'bold',
            fontSize: '14px',
            color: '#ff9bce',
            marginBottom: '5px'
        });
        content.appendChild(heading);

        const intro = document.createElement('div');
        intro.textContent = 'Build a sequence from existing triggers. Every set has its own pan, volume, and timing. Saved combos appear in the Triggers tab.';
        Object.assign(intro.style, {
            color: '#d994ba',
            fontSize: '10px',
            lineHeight: '1.45',
            marginBottom: '10px'
        });
        content.appendChild(intro);

        const newButton = makeButton('＋ New combo', () => {
            renderEditor({
                id: createComboId(),
                name: '',
                loop: false,
                steps: [{
                    triggerIndex: 0,
                    pan: 0,
                    volume: 1,
                    delayMs: 0,
                    crossfadeMs: 0,
                    waitForEnd: true
                }]
            });
        }, true);
        newButton.style.fontSize = '13px';
        newButton.style.padding = '10px';
        content.appendChild(newButton);

        const editor = document.createElement('div');
        Object.assign(editor.style, {
            display: 'none',
            border: '1px solid #ff69b4',
            borderRadius: '7px',
            padding: '9px',
            margin: '8px 0 12px',
            background: 'rgba(255,105,180,0.06)'
        });
        content.appendChild(editor);

        const savedHeading = document.createElement('div');
        savedHeading.textContent = 'Saved combos';
        Object.assign(savedHeading.style, {
            fontWeight: 'bold',
            color: '#ffb8d9',
            margin: '12px 0 7px'
        });
        content.appendChild(savedHeading);

        const savedList = document.createElement('div');
        content.appendChild(savedList);

        let draft = null;
        let editingExisting = false;
        let previewRunKey = '';

        function makeFieldLabel(text) {
            const label = document.createElement('div');
            label.textContent = text;
            Object.assign(label.style, {
                color: '#ffb8d9',
                fontSize: '11px',
                marginBottom: '4px'
            });
            return label;
        }

        function renderEditor(comboValue) {
            draft = clone(comboValue);
            editingExisting = customCombos.some(combo => combo.id === draft.id);
            if (!Array.isArray(draft.steps) || !draft.steps.length) {
                draft.steps = [{ triggerIndex: 0, pan: 0, volume: 1, delayMs: 0, crossfadeMs: 0, waitForEnd: true }];
            }

            editor.innerHTML = '';
            editor.style.display = 'block';

            const editorTitle = document.createElement('div');
            editorTitle.textContent = editingExisting ? 'Edit combo' : 'New combo';
            Object.assign(editorTitle.style, {
                fontWeight: 'bold',
                fontSize: '13px',
                color: '#ff9bce',
                marginBottom: '8px'
            });
            editor.appendChild(editorTitle);

            editor.appendChild(makeFieldLabel('Combo name'));
            const nameInput = document.createElement('input');
            nameInput.type = 'text';
            nameInput.maxLength = 60;
            nameInput.placeholder = 'For example, Bambi loop';
            nameInput.value = draft.name || '';
            Object.assign(nameInput.style, {
                width: '100%',
                boxSizing: 'border-box',
                padding: '7px',
                marginBottom: '10px',
                background: '#fff0f7',
                color: '#48172f',
                border: '1px solid #ff69b4',
                borderRadius: '5px'
            });
            nameInput.addEventListener('input', () => {
                draft.name = nameInput.value;
            });
            editor.appendChild(nameInput);

            const stepsContainer = document.createElement('div');
            editor.appendChild(stepsContainer);

            function renderSteps() {
                stepsContainer.innerHTML = '';
                draft.steps.forEach((step, stepIndex) => {
                    const card = document.createElement('div');
                    Object.assign(card.style, {
                        border: '1px solid #804266',
                        borderRadius: '6px',
                        padding: '8px',
                        marginBottom: '8px',
                        background: 'rgba(0,0,0,0.12)'
                    });

                    const stepHeader = document.createElement('div');
                    Object.assign(stepHeader.style, {
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '7px'
                    });
                    const stepTitle = document.createElement('div');
                    stepTitle.textContent = stepIndex === 0 ? 'First set' : stepIndex === 1 ? 'Second set' : stepIndex === 2 ? 'Third set' : `${stepIndex + 1}${[11, 12, 13].includes((stepIndex + 1) % 100) ? 'th' : (stepIndex + 1) % 10 === 1 ? 'st' : (stepIndex + 1) % 10 === 2 ? 'nd' : (stepIndex + 1) % 10 === 3 ? 'rd' : 'th'} set`;
                    stepTitle.style.fontWeight = 'bold';
                    stepTitle.style.color = '#ffb8d9';
                    stepHeader.appendChild(stepTitle);

                    if (draft.steps.length > 1) {
                        const removeButton = document.createElement('button');
                        removeButton.type = 'button';
                        removeButton.textContent = 'Remove';
                        Object.assign(removeButton.style, {
                            background: '#5b2447',
                            color: '#fff',
                            border: '1px solid #9d477e',
                            borderRadius: '4px',
                            padding: '3px 6px',
                            cursor: 'pointer',
                            fontSize: '10px'
                        });
                        removeButton.addEventListener('click', () => {
                            draft.steps.splice(stepIndex, 1);
                            renderSteps();
                        });
                        stepHeader.appendChild(removeButton);
                    }
                    card.appendChild(stepHeader);

                    card.appendChild(makeFieldLabel('Trigger'));
                    const triggerInput = document.createElement('select');
                    styleSelect(triggerInput);
                    TRIGGERS.slice(0, BUILTIN_TRIGGER_COUNT).forEach((trigger, index) => {
                        const option = document.createElement('option');
                        option.value = String(index);
                        option.textContent = trigger.name;
                        triggerInput.appendChild(option);
                    });
                    triggerInput.value = String(step.triggerIndex);
                    triggerInput.addEventListener('change', () => {
                        step.triggerIndex = Number(triggerInput.value);
                    });
                    card.appendChild(triggerInput);

                    card.appendChild(makeNumberSlider(
                        'Ear panning',
                        -1,
                        1,
                        0.05,
                        step.pan,
                        value => {
                            if (value <= -0.99) return 'Hard left';
                            if (value >= 0.99) return 'Hard right';
                            if (Math.abs(value) < 0.025) return 'Middle';
                            return value < 0 ? `Left ${Math.round(Math.abs(value) * 100)}%` : `Right ${Math.round(value * 100)}%`;
                        },
                        value => { step.pan = value; }
                    ));

                    card.appendChild(makeNumberSlider(
                        'Volume',
                        0,
                        100,
                        1,
                        Math.round(clampNumber(step.volume, 0, 1, 1) * 100),
                        value => `${value}%`,
                        value => { step.volume = value / 100; }
                    ));

                    card.appendChild(makeFieldLabel('Delay before next set (ms)'));
                    const delayInput = document.createElement('input');
                    delayInput.type = 'number';
                    delayInput.min = '0';
                    delayInput.max = '600000';
                    delayInput.step = '50';
                    delayInput.value = String(Math.round(clampNumber(step.delayMs, 0, 600000, 0)));
                    Object.assign(delayInput.style, {
                        width: '100%',
                        boxSizing: 'border-box',
                        padding: '6px',
                        marginBottom: '5px',
                        background: '#fff0f7',
                        color: '#48172f',
                        border: '1px solid #ff69b4',
                        borderRadius: '5px'
                    });
                    delayInput.disabled = Boolean(step.waitForEnd);
                    delayInput.style.opacity = delayInput.disabled ? '0.5' : '1';
                    delayInput.addEventListener('input', () => {
                        step.delayMs = Math.round(clampNumber(delayInput.value, 0, 600000, 0));
                    });
                    card.appendChild(delayInput);

                    card.appendChild(makeCheckbox(
                        'Wait for audio to finish instead',
                        Boolean(step.waitForEnd),
                        checked => {
                            step.waitForEnd = checked;
                            delayInput.disabled = checked;
                            delayInput.style.opacity = checked ? '0.5' : '1';
                        }
                    ));

                    card.appendChild(makeNumberSlider(
                        'Crossfade into next trigger',
                        0,
                        10000,
                        50,
                        Math.round(clampNumber(step.crossfadeMs, 0, 10000, 0)),
                        value => value === 0 ? 'Off' : `${value} ms`,
                        value => { step.crossfadeMs = Math.round(value); }
                    ));

                    const crossfadeNote = document.createElement('div');
                    crossfadeNote.textContent = 'The current set fades down while the next set fades up over this duration.';
                    Object.assign(crossfadeNote.style, {
                        color: '#b77d9e',
                        fontSize: '10px',
                        lineHeight: '1.35',
                        marginTop: '-5px',
                        marginBottom: '5px'
                    });
                    card.appendChild(crossfadeNote);

                    stepsContainer.appendChild(card);
                });
            }

            renderSteps();

            const addStep = makeButton('＋ Add next trigger', () => {
                if (draft.steps.length >= 32) {
                    setStatus('A combo can contain up to 32 sets.');
                    return;
                }
                draft.steps.push({
                    triggerIndex: 0,
                    pan: 0,
                    volume: 1,
                    delayMs: 0,
                    crossfadeMs: 0,
                    waitForEnd: true
                });
                renderSteps();
            }, false);
            addStep.style.padding = '6px';
            editor.appendChild(addStep);

            editor.appendChild(makeCheckbox(
                'Loop until stopped',
                Boolean(draft.loop),
                checked => { draft.loop = checked; }
            ));

            const footer = document.createElement('div');
            Object.assign(footer.style, {
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '6px',
                marginTop: '8px'
            });

            const testButton = makeButton('▶ Test draft', () => {
                if (!draft || !draft.steps.length) {
                    setStatus('Add at least one trigger before testing.');
                    return;
                }
                if (previewRunKey && comboRuns.has(previewRunKey)) {
                    stopComboRun(previewRunKey);
                }
                const testCombo = normalizeComboDefinition({
                    ...clone(draft),
                    name: String(draft.name || 'Combo preview').trim() || 'Combo preview'
                }, { createId: true });
                if (!testCombo) {
                    setStatus('Add at least one valid trigger set before testing.');
                    return;
                }
                const runKey = `preview:${createComboId()}`;
                previewRunKey = runKey;
                setStatus(`Testing draft "${testCombo.name}"${testCombo.loop ? ' (looping)' : ''}.`);
                runCustomCombo(testCombo, runKey).finally(() => {
                    if (previewRunKey === runKey) previewRunKey = '';
                });
            }, false);
            testButton.style.marginBottom = '0';

            const stopTestButton = makeButton('■ Stop test', () => {
                if (previewRunKey && stopComboRun(previewRunKey)) {
                    setStatus('Combo preview stopped.');
                } else {
                    setStatus('No combo preview is running.');
                }
                previewRunKey = '';
            }, false);
            stopTestButton.style.marginBottom = '0';

            const saveButton = makeButton('Save combo', () => {
                if (previewRunKey && comboRuns.has(previewRunKey)) {
                    stopComboRun(previewRunKey);
                    previewRunKey = '';
                }
                const name = String(draft.name || '').trim();
                if (!name) {
                    setStatus('Give your combo a name first.');
                    nameInput.focus();
                    return;
                }

                if (customCombos.some(combo => combo.id !== draft.id && combo.name.toLowerCase() === name.toLowerCase())) {
                    setStatus('A combo with that name already exists.');
                    nameInput.focus();
                    return;
                }

                draft.name = name;
                const normalized = normalizeComboDefinition(draft);
                if (!normalized) {
                    setStatus('Add at least one valid trigger set.');
                    return;
                }

                const existingIndex = customCombos.findIndex(combo => combo.id === normalized.id);
                const previousCombo = existingIndex >= 0
                    ? customCombos[existingIndex]
                    : null;

                if (existingIndex >= 0) {
                    customCombos[existingIndex] = normalized;
                } else {
                    customCombos.push(normalized);
                }

                // A newly created combo is always added to the text-trigger
                // list disabled. It must be enabled manually by the player.
                if (!settings.textTriggers || typeof settings.textTriggers !== 'object') {
                    settings.textTriggers = {};
                }

                const newTriggerNames = [];
                if (!previousCombo || previousCombo.name !== normalized.name) {
                    newTriggerNames.push(normalized.name);
                }
                if (
                    normalized.loop &&
                    (!previousCombo || !previousCombo.loop || previousCombo.name !== normalized.name)
                ) {
                    newTriggerNames.push(`${normalized.name} stop`);
                }

                for (const triggerName of newTriggerNames) {
                    settings.textTriggers[triggerName] = {
                        enabled: false,
                        phrase: triggerName
                    };
                }

                if (newTriggerNames.length) {
                    saveSettings();
                }

                saveCustomCombos();
                refreshSavedList();
                editor.style.display = 'none';
                setStatus(`Saved custom combo "${normalized.name}".`);
            }, true);
            saveButton.style.marginBottom = '0';

            const cancelButton = makeButton('Cancel', () => {
                if (previewRunKey && comboRuns.has(previewRunKey)) stopComboRun(previewRunKey);
                previewRunKey = '';
                editor.style.display = 'none';
                draft = null;
            }, false);
            cancelButton.style.marginBottom = '0';

            footer.appendChild(testButton);
            footer.appendChild(stopTestButton);
            footer.appendChild(saveButton);
            footer.appendChild(cancelButton);
            editor.appendChild(footer);
        }

        function refreshSavedList() {
            savedList.innerHTML = '';

            if (customCombos.length === 0) {
                const empty = document.createElement('div');
                empty.textContent = 'No custom combos yet. Click + New combo to create one.';
                Object.assign(empty.style, {
                    fontSize: '11px',
                    color: '#b77d9e',
                    lineHeight: '1.4'
                });
                savedList.appendChild(empty);
                return;
            }

            for (const combo of customCombos) {
                const row = document.createElement('div');
                Object.assign(row.style, {
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '7px',
                    marginBottom: '6px',
                    border: '1px solid #804266',
                    borderRadius: '5px'
                });

                const labelWrap = document.createElement('div');
                labelWrap.style.flex = '1';
                const label = document.createElement('div');
                label.textContent = combo.name;
                Object.assign(label.style, {
                    color: '#ffb8d9',
                    fontSize: '11px',
                    fontWeight: 'bold',
                    overflowWrap: 'anywhere'
                });
                const detail = document.createElement('div');
                detail.textContent = `${combo.steps.length} set${combo.steps.length === 1 ? '' : 's'}${combo.loop ? ' · loop + stop trigger' : ''}`;
                Object.assign(detail.style, {
                    color: '#b77d9e',
                    fontSize: '10px',
                    marginTop: '2px'
                });
                labelWrap.appendChild(label);
                labelWrap.appendChild(detail);

                const editButton = document.createElement('button');
                editButton.type = 'button';
                editButton.textContent = 'Edit';
                Object.assign(editButton.style, {
                    padding: '5px 7px',
                    cursor: 'pointer',
                    background: '#6b3158',
                    color: '#fff',
                    border: '1px solid #9d477e',
                    borderRadius: '4px',
                    fontSize: '10px'
                });
                editButton.addEventListener('click', () => renderEditor(combo));

                const deleteButton = document.createElement('button');
                deleteButton.type = 'button';
                deleteButton.textContent = '×';
                deleteButton.title = 'Delete combo';
                Object.assign(deleteButton.style, {
                    padding: '5px 7px',
                    cursor: 'pointer',
                    background: '#5b2447',
                    color: '#fff',
                    border: '1px solid #9d477e',
                    borderRadius: '4px',
                    fontSize: '11px'
                });
                deleteButton.addEventListener('click', () => {
                    const confirmed = typeof window.confirm === 'function'
                        ? window.confirm(`Delete the combo "${combo.name}"?`)
                        : true;
                    if (!confirmed) return;

                    stopComboRun(`local:${combo.id}`);
                    customCombos = customCombos.filter(item => item.id !== combo.id);
                    saveCustomCombos();
                    refreshSavedList();
                    setStatus(`Deleted custom combo "${combo.name}".`);
                });

                row.appendChild(labelWrap);
                row.appendChild(editButton);
                row.appendChild(deleteButton);
                savedList.appendChild(row);
            }
        }

        refreshSavedList();
        customSavedListRefresh = refreshSavedList;

        const shareHeading = document.createElement('div');
        shareHeading.textContent = 'Share a custom combo';
        Object.assign(shareHeading.style, {
            fontWeight: 'bold',
            color: '#ffb8d9',
            margin: '14px 0 7px'
        });
        content.appendChild(shareHeading);

        const shareIntro = document.createElement('div');
        shareIntro.textContent = 'Send a copy to another player. They must accept it in their own Custom tab before it is added to their saved combos.';
        Object.assign(shareIntro.style, {
            color: '#d994ba',
            fontSize: '10px',
            lineHeight: '1.4',
            marginBottom: '7px'
        });
        content.appendChild(shareIntro);

        customShareComboSelect = document.createElement('select');
        styleSelect(customShareComboSelect);
        content.appendChild(customShareComboSelect);

        customShareTargetSelect = document.createElement('select');
        styleSelect(customShareTargetSelect);
        content.appendChild(customShareTargetSelect);

        const memberNumberLabel = document.createElement('div');
        memberNumberLabel.textContent = 'Or enter a Member Number (including another server)';
        Object.assign(memberNumberLabel.style, {
            color: '#ffb8d9',
            fontSize: '10px',
            marginBottom: '4px'
        });
        content.appendChild(memberNumberLabel);

        customShareTargetMemberInput = document.createElement('input');
        customShareTargetMemberInput.type = 'number';
        customShareTargetMemberInput.min = '1';
        customShareTargetMemberInput.placeholder = 'Member Number (optional)';
        Object.assign(customShareTargetMemberInput.style, {
            width: '100%',
            boxSizing: 'border-box',
            padding: '7px',
            marginBottom: '7px',
            background: '#fff0f7',
            color: '#48172f',
            border: '1px solid #ff69b4',
            borderRadius: '5px'
        });
        content.appendChild(customShareTargetMemberInput);

        content.appendChild(makeButton('💌 Share combo', () => {
            const comboId = customShareComboSelect?.value || '';
            const typedTarget = normalizeMemberNumber(customShareTargetMemberInput?.value);
            const selectedTargetNumber = normalizeMemberNumber(customShareTargetSelect?.value);
            shareCustomComboToUser(typedTarget || selectedTargetNumber, comboId);
        }, true));

        const pendingHeading = document.createElement('div');
        pendingHeading.textContent = 'Combos shared with you';
        Object.assign(pendingHeading.style, {
            fontWeight: 'bold',
            color: '#ffb8d9',
            margin: '14px 0 7px'
        });
        content.appendChild(pendingHeading);

        customSharePendingContainer = document.createElement('div');
        content.appendChild(customSharePendingContainer);
        refreshCustomShareControls();
    }


    // UI REFRESH


    function refreshCustomShareControls() {
        if (customShareComboSelect) {
            const oldCombo = customShareComboSelect.value;
            customShareComboSelect.innerHTML = '';
            if (!customCombos.length) {
                const option = document.createElement('option');
                option.value = '';
                option.textContent = 'No saved custom combos';
                customShareComboSelect.appendChild(option);
            } else {
                for (const combo of customCombos) {
                    const option = document.createElement('option');
                    option.value = combo.id;
                    option.textContent = combo.name;
                    customShareComboSelect.appendChild(option);
                }
            }
            if ([...customShareComboSelect.options].some(option => option.value === oldCombo)) {
                customShareComboSelect.value = oldCombo;
            }
            customShareComboSelect.disabled = customCombos.length === 0;
        }

        if (customShareTargetSelect) {
            const oldTarget = customShareTargetSelect.value;
            customShareTargetSelect.innerHTML = '';
            const myNumber = normalizeMemberNumber(typeof Player !== 'undefined' ? Player.MemberNumber : 0);
            const members = getRoomCharacters()
                .map(character => ({
                    memberNumber: normalizeMemberNumber(character?.MemberNumber),
                    name: character?.Nickname || character?.Name || 'Unknown'
                }))
                .filter(entry => entry.memberNumber && entry.memberNumber !== myNumber)
                .sort((a, b) => String(a.name).localeCompare(String(b.name)));

            const placeholder = document.createElement('option');
            placeholder.value = '';
            placeholder.textContent = members.length ? 'Choose a player in this room' : 'No other players in room';
            customShareTargetSelect.appendChild(placeholder);
            for (const member of members) {
                const option = document.createElement('option');
                option.value = String(member.memberNumber);
                option.textContent = `${member.name} (#${member.memberNumber})`;
                customShareTargetSelect.appendChild(option);
            }
            if ([...customShareTargetSelect.options].some(option => option.value === oldTarget)) {
                customShareTargetSelect.value = oldTarget;
            }
        }

        if (customSharePendingContainer) {
            customSharePendingContainer.innerHTML = '';
            if (!pendingComboShares.length) {
                const empty = document.createElement('div');
                empty.textContent = 'No pending combo shares.';
                Object.assign(empty.style, {
                    color: '#b77d9e',
                    fontSize: '10px',
                    lineHeight: '1.4'
                });
                customSharePendingContainer.appendChild(empty);
            } else {
                for (const request of pendingComboShares) {
                    const card = document.createElement('div');
                    Object.assign(card.style, {
                        border: '1px solid #804266',
                        borderRadius: '5px',
                        padding: '7px',
                        marginBottom: '7px'
                    });

                    const title = document.createElement('div');
                    title.textContent = request.combo.name;
                    Object.assign(title.style, {
                        fontSize: '11px',
                        fontWeight: 'bold',
                        color: '#ffb8d9',
                        overflowWrap: 'anywhere'
                    });
                    card.appendChild(title);

                    const detail = document.createElement('div');
                    detail.textContent = `From ${request.senderName} (#${request.senderMemberNumber}) · ${request.combo.steps.length} set${request.combo.steps.length === 1 ? '' : 's'}${request.combo.loop ? ' · loop' : ''}`;
                    Object.assign(detail.style, {
                        fontSize: '10px',
                        color: '#b77d9e',
                        margin: '3px 0 7px'
                    });
                    card.appendChild(detail);

                    const actions = document.createElement('div');
                    Object.assign(actions.style, {
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '5px'
                    });
                    const accept = makeButton('Accept', () => respondToComboShare(request.requestId, true), true);
                    const refuse = makeButton('Refuse', () => respondToComboShare(request.requestId, false), false);
                    accept.style.marginBottom = '0';
                    refuse.style.marginBottom = '0';
                    actions.appendChild(accept);
                    actions.appendChild(refuse);
                    card.appendChild(actions);
                    customSharePendingContainer.appendChild(card);
                }
            }
        }
    }

    function refreshTargetDropdown() {
        if (!targetSelect) return;

        const oldValue = selectedTarget;
        targetSelect.innerHTML = '';

        const myNumber = normalizeMemberNumber(
            typeof Player !== 'undefined' ? Player.MemberNumber : 0
        );

        const roomMembers = getRoomCharacters()
            .map(character => ({
                memberNumber: normalizeMemberNumber(character?.MemberNumber),
                name: character?.Nickname || character?.Name || 'Unknown'
            }))
            .filter(entry => entry.memberNumber && entry.memberNumber !== myNumber)
            .sort((a, b) => String(a.name).localeCompare(String(b.name)));

        if (roomMembers.length === 0) {
            const option = document.createElement('option');
            option.value = '';
            option.textContent = 'No other users in room';
            targetSelect.appendChild(option);
        } else {
            for (const entry of roomMembers) {
                const option = document.createElement('option');
                option.value = String(entry.memberNumber);
                option.textContent = entry.name;
                targetSelect.appendChild(option);
            }
        }

        if (
            oldValue &&
            [...targetSelect.options].some(option => option.value === String(oldValue))
        ) {
            targetSelect.value = String(oldValue);
        } else if (roomMembers.length > 0 && !targetMemberInput?.value) {
            selectedTarget = targetSelect.value || '';
        }

        refreshAuthorityRoleStatus();
    }

    function refreshStatus() {
        if (!statusText) return;

        const authority = getAuthorityModeLabel();
        const range = settings.outOfRoomTriggers ? 'Out-of-room: ON' : 'Out-of-room: OFF';
        const bambiState = sleepState.active ? 'Sleeping' : 'Awake';

        statusText.textContent =
            `${authority} · ${range} · ${bambiState}`;
    }

    function refreshAllUI() {
        refreshTargetDropdown();
        refreshStatus();
        refreshTriggerDescription();
        refreshAuthorityControls();
        refreshAuthorityRoleStatus();
        refreshCustomLimitControls();
        refreshCustomShareControls();
    }


    // DRAGGING

    function makeDraggable(element, handle) {
        let dragging = false;
        let moved = false;
        let offsetX = 0;
        let offsetY = 0;
        let startX = 0;
        let startY = 0;

        handle.addEventListener('mousedown', event => {
            if (event.button !== 0) return;

            const rect = element.getBoundingClientRect();
            offsetX = event.clientX - rect.left;
            offsetY = event.clientY - rect.top;
            startX = event.clientX;
            startY = event.clientY;
            moved = false;
            dragging = true;
            handle.style.cursor = 'grabbing';
            document.body.style.userSelect = 'none';
            event.preventDefault();
        });

        document.addEventListener('mousemove', event => {
            if (!dragging) return;

            if (
                Math.abs(event.clientX - startX) > 5 ||
                Math.abs(event.clientY - startY) > 5
            ) {
                moved = true;
            }

            let left = event.clientX - offsetX;
            let top = event.clientY - offsetY;

            const maxLeft = Math.max(0, window.innerWidth - element.offsetWidth);
            const maxTop = Math.max(0, window.innerHeight - element.offsetHeight);

            left = Math.max(0, Math.min(left, maxLeft));
            top = Math.max(0, Math.min(top, maxTop));

            element.style.left = `${left}px`;
            element.style.top = `${top}px`;
            element.style.right = 'auto';
            element.style.bottom = 'auto';
        });

        document.addEventListener('mouseup', () => {
            if (!dragging) return;

            dragging = false;
            handle.style.cursor = 'grab';
            document.body.style.userSelect = '';
            handle.__bambiMoved = moved;
        });
    }

    // UI

    function createUI() {
        if (container) return;

        container = document.createElement('div');
        Object.assign(container.style, {
            position: 'fixed',
            left: '20px',
            top: '100px',
            zIndex: '999999',
            fontFamily: 'Arial, sans-serif'
        });

        floatingButton = document.createElement('button');
        floatingButton.textContent = 'B';
        floatingButton.title = `${PRODUCT_NAME} v${BAMBI_VERSION}`;

        Object.assign(floatingButton.style, {
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            border: '2px solid #ff8fc7',
            background: '#ff4fa3',
            color: '#fff',
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: 'grab',
            boxShadow: '0 4px 12px rgba(255, 50, 150, 0.4)'
        });

        panel = document.createElement('div');
        Object.assign(panel.style, {
            display: 'none',
            width: '305px',
            marginTop: '8px',
            background: '#3a1730',
            color: '#fff',
            padding: '12px',
            borderRadius: '10px',
            boxShadow: '0 4px 18px rgba(0,0,0,0.45)',
            border: '1px solid #ff69b4',
            boxSizing: 'border-box'
        });

        const header = document.createElement('div');
        Object.assign(header.style, {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px'
        });

        const titleWrap = document.createElement('div');
        Object.assign(titleWrap.style, {
            display: 'flex',
            alignItems: 'baseline',
            gap: '7px'
        });

        const title = document.createElement('span');
        title.textContent = PRODUCT_NAME;
        Object.assign(title.style, {
            fontWeight: 'bold',
            fontSize: '16px',
            color: '#ff9bce'
        });

        // Version is visible in the Club UI whenever the B button is opened.
        versionText = document.createElement('span');
        versionText.textContent = `v${BAMBI_VERSION}`;
        Object.assign(versionText.style, {
            fontSize: '11px',
            color: '#d994ba'
        });

        titleWrap.appendChild(title);
        titleWrap.appendChild(versionText);

        const close = document.createElement('button');
        close.textContent = '×';
        Object.assign(close.style, {
            background: 'transparent',
            border: 'none',
            color: '#ff9bce',
            fontSize: '22px',
            cursor: 'pointer'
        });

        close.addEventListener('click', () => {
            panelOpen = false;
            panel.style.display = 'none';
        });

        header.appendChild(titleWrap);
        header.appendChild(close);
        panel.appendChild(header);

        statusText = document.createElement('div');
        Object.assign(statusText.style, {
            fontSize: '11px',
            color: '#ff9bce',
            marginBottom: '8px'
        });
        panel.appendChild(statusText);

        const tabBar = document.createElement('div');
        Object.assign(tabBar.style, {
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '4px',
            marginBottom: '8px'
        });

        tabs = {};
        tabContents = {};

        for (const name of ['Authority', 'Triggers', 'Limits', 'Customization', 'Custom']) {
            const tabButton = document.createElement('button');
            tabButton.textContent = name;
            Object.assign(tabButton.style, {
                padding: '6px 3px',
                cursor: 'pointer',
                color: '#fff',
                border: '1px solid #ff8fc7',
                borderRadius: '5px',
                background: name === activeTab ? '#ff4fa3' : '#5b2447',
                fontSize: '11px'
            });

            tabButton.addEventListener('click', () => switchTab(name));
            tabs[name] = tabButton;
            tabBar.appendChild(tabButton);
        }

        panel.appendChild(tabBar);

        for (const name of ['Authority', 'Triggers', 'Limits', 'Customization', 'Custom']) {
            const content = createContentArea();
            content.style.display = name === activeTab ? 'block' : 'none';
            tabContents[name] = content;
            panel.appendChild(content);
        }

        buildAuthorityTab(tabContents.Authority);
        buildTriggersTab(tabContents.Triggers);
        buildLimitsTab(tabContents.Limits);
        buildCustomizationTab(tabContents.Customization);
        buildCustomTab(tabContents.Custom);

        container.appendChild(floatingButton);
        container.appendChild(panel);
        document.body.appendChild(container);

        makeDraggable(container, floatingButton);

        floatingButton.addEventListener('click', () => {
            if (floatingButton.__bambiMoved) {
                floatingButton.__bambiMoved = false;
                return;
            }

            panelOpen = !panelOpen;
            panel.style.display = panelOpen ? 'block' : 'none';
        });

        switchTab(activeTab);
        refreshAllUI();
    }


    // ROOM MAINTENANCE

    function refreshRoomData() {
        const currentMembers = new Set(
            getRoomCharacters()
                .map(character => normalizeMemberNumber(character?.MemberNumber))
                .filter(Boolean)
        );

        for (const memberNumber of bambiPresence.keys()) {
            if (!currentMembers.has(memberNumber)) {
                bambiPresence.delete(memberNumber);
            }
        }

        announcePresence();
        refreshAllUI();
        installChatForgetHook();

    }


    // INIT

    loadStorage();
    installAudioUnlock();

    let initAttempts = 0;
    const initInterval = setInterval(() => {
        initAttempts += 1;

        if (
            typeof Player === 'undefined' ||
            typeof ChatRoomData === 'undefined'
        ) {
            if (initAttempts > 1200) clearInterval(initInterval);
            return;
        }

        if (!registerBambiMod()) {
            if (initAttempts > 1200) clearInterval(initInterval);
            return;
        }

        // Core UI should not be blocked by an optional hook failing to install.
        // The sleep, drawing, sync, and AccountBeep hooks continue retrying until
        // Bondage Club exposes the functions they need.
        installBambiMessageHook();
        installChatRoomSyncHook();
        installBambiLabelHook();
        installBambiAccountBeepHook();
        installBambiSleepHooks();

        if (!bambiMessageHookInstalled) {
            if (initAttempts > 1200) clearInterval(initInterval);
            return;
        }

        if (!container) {
            createUI();
            scheduleRemainingWake();
            restoreSnapAndForget();
            checkVersionUpdate();

            setTimeout(() => {
                checkForNewVersion();
            }, 1500);

            setInterval(() => {
                checkForNewVersion();
            }, 5 * 60 * 1000);

            setTimeout(refreshRoomData, 1000);
            setInterval(refreshRoomData, 5000);

            setInterval(() => {
                const cutoff = now() - 15000;

                for (const [memberNumber, presence] of bambiPresence) {
                    if (Number(presence.lastSeen) < cutoff) {
                        bambiPresence.delete(memberNumber);
                    }
                }
            }, 5000);

            announcePresence();

            console.log(
                `${PRODUCT_NAME} v${BAMBI_VERSION} loaded.`
            );
        }

        // Keep retrying the optional hooks after the UI is available. This
        // prevents one unavailable BC function from stopping Bambi entirely.
        if (
            bambiMessageHookInstalled &&
            bambiDrawHookInstalled &&
            bambiSleepHooksInstalled &&
            window.__BAMBI_OBEYS_SYNC_HOOK_INSTALLED__ &&
            window.__BAMBI_OBEYS_ACCOUNT_BEEP_HOOK_INSTALLED__
        ) {
            clearInterval(initInterval);
        } else if (initAttempts > 1200) {
            clearInterval(initInterval);
        }
    }, 100);
})();
