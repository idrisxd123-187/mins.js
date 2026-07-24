// ============================================
// Devast.io Mod Menu - النسخة الكاملة
// ============================================

(function() {
    'use strict';

    // ============================================
    // القسم 1: المتغيرات الأساسية والإعدادات
    // ============================================
    
    const MOD_CONFIG = {
        // إعدادات المرئيات
        visuals: {
            showPosition: false,
            showLines: false,
            showGauges: false,
            showMines: false,
            showSpikes: false,
            showWires: false,
            showNamesOnMap: false,
            pathFinder: false,
            xrayBuildings: false,
            xrayTransparency: 0.5
        },
        
        // إعدادات الأتمتة
        automation: {
            autoLootSlow: false,
            autoLootFast: false,
            autoTake: false,
            autoEat: false,
            hungryLevel: 50,
            autoRun: false,
            autoMake: {
                wood: false,
                stone: false,
                metal: false,
                alloys: false,
                uranium: false,
                teslaBots: false,
                cells: false,
                ammo: false,
                soups: false,
                steaks: false,
                gasoline: false,
                string: false,
                stoneFloors: false,
                stoneWalls: false,
                stoneDoors: false
            }
        },
        
        // إعدادات روبوت التصويب
        aimbot: {
            enabled: false,
            target: 'players', // 'players', 'ghouls', 'all'
            distanceCoefficient: 100,
            offsetCoefficient: 0.5,
            mouseFov: 200,
            autoFire: false,
            lockId: -1,
            showAngle: true,
            jitterActive: false,
            jitterOffset: 10
        },
        
        // إعدادات التخريب
        raiders: {
            openEverything: false,
            autoAttack: false,
            showBuildingOwner: false,
            showLapadoneTimer: false,
            showOtherPlayersHp: false
        },
        
        // إعدادات لوحة المفاتيح
        keyboard: {
            aimbotKey: 'Z',
            autoAttackKey: 'X',
            autoLootKey: 'C',
            xrayKey: 'V',
            menuKey: 'M'
        },
        
        // إعدادات عامة
        general: {
            antiKick: false,
            spamChat: false,
            spamText: 'Hello Everyone!',
            playerSkin: 0,
            showFPS: false
        }
    };

    // ============================================
    // القسم 2: واجهة المستخدم (GUI)
    // ============================================
    
    /**
     * إنشاء واجهة المستخدم الرئيسية
     * باستخدام dat.GUI
     */
    function createModMenu() {
        console.log('[Mod Menu] إنشاء القائمة الرئيسية...');
        
        // التحقق من وجود dat.GUI
        if (typeof dat === 'undefined' || typeof dat.GUI === 'undefined') {
            console.warn('[Mod Menu] dat.GUI غير موجودة، جاري التحميل...');
            loadDatGUI();
            return;
        }
        
        try {
            const gui = new dat.GUI({ 
                name: '🎮 Mod Menu v2.0',
                width: 350 
            });
            
            // ---- القسم 1: المرئيات ----
            const visualsFolder = gui.addFolder('👁️ المرئيات (Visuals)');
            
            visualsFolder.add(MOD_CONFIG.visuals, 'showPosition')
                .name('إظهار الموقع')
                .onChange(() => updateVisuals());
            
            visualsFolder.add(MOD_CONFIG.visuals, 'showLines')
                .name('إظهار الخطوط')
                .onChange(() => updateVisuals());
            
            visualsFolder.add(MOD_CONFIG.visuals, 'showGauges')
                .name('إظهار المؤشرات')
                .onChange(() => updateVisuals());
            
            visualsFolder.add(MOD_CONFIG.visuals, 'showMines')
                .name('إظهار الألغام')
                .onChange(() => updateVisuals());
            
            visualsFolder.add(MOD_CONFIG.visuals, 'showSpikes')
                .name('إظهار الأشواك')
                .onChange(() => updateVisuals());
            
            visualsFolder.add(MOD_CONFIG.visuals, 'showWires')
                .name('إظهار الأسلاك')
                .onChange(() => updateVisuals());
            
            visualsFolder.add(MOD_CONFIG.visuals, 'showNamesOnMap')
                .name('أسماء اللاعبين على الخريطة')
                .onChange(() => updateVisuals());
            
            visualsFolder.add(MOD_CONFIG.visuals, 'xrayBuildings')
                .name('🛡️ رؤية من خلال الجدران (X-Ray)')
                .onChange(() => toggleXRay(MOD_CONFIG.visuals.xrayBuildings));
            
            visualsFolder.add(MOD_CONFIG.visuals, 'xrayTransparency', 0.1, 0.9, 0.1)
                .name('شفافية X-Ray')
                .onChange(() => updateXRayTransparency());
            
            visualsFolder.open();
            
            // ---- القسم 2: الأتمتة ----
            const automationFolder = gui.addFolder('🤖 الأتمتة (Automation)');
            
            const lootFolder = automationFolder.addFolder('🎒 الجمع التلقائي (Auto Loot)');
            lootFolder.add(MOD_CONFIG.automation, 'autoLootSlow')
                .name('جمع بطيء')
                .onChange(() => toggleAutoLoot('slow'));
            
            lootFolder.add(MOD_CONFIG.automation, 'autoLootFast')
                .name('جمع سريع')
                .onChange(() => toggleAutoLoot('fast'));
            
            lootFolder.add(MOD_CONFIG.automation, 'autoTake')
                .name('أخذ تلقائي')
                .onChange(() => toggleAutoTake());
            
            const eatFolder = automationFolder.addFolder('🍖 الأكل التلقائي');
            eatFolder.add(MOD_CONFIG.automation, 'autoEat')
                .name('تفعيل')
                .onChange(() => toggleAutoEat());
            
            eatFolder.add(MOD_CONFIG.automation, 'hungryLevel', 0, 255, 5)
                .name('مستوى الجوع');
            
            automationFolder.add(MOD_CONFIG.automation, 'autoRun')
                .name('🏃 الركض التلقائي')
                .onChange(() => toggleAutoRun());
            
            // التصنيع التلقائي
            const makeFolder = automationFolder.addFolder('🔨 التصنيع التلقائي (Auto Make)');
            
            const resourcesFolder = makeFolder.addFolder('📦 الموارد');
            resourcesFolder.add(MOD_CONFIG.automation.autoMake, 'wood')
                .name('الحطب')
                .onChange(() => autoMakeResource('wood'));
            
            resourcesFolder.add(MOD_CONFIG.automation.autoMake, 'stone')
                .name('الحجر')
                .onChange(() => autoMakeResource('stone'));
            
            resourcesFolder.add(MOD_CONFIG.automation.autoMake, 'metal')
                .name('المعدن')
                .onChange(() => autoMakeResource('metal'));
            
            resourcesFolder.add(MOD_CONFIG.automation.autoMake, 'alloys')
                .name('السبائك')
                .onChange(() => autoMakeResource('alloys'));
            
            resourcesFolder.add(MOD_CONFIG.automation.autoMake, 'uranium')
                .name('اليورانيوم')
                .onChange(() => autoMakeResource('uranium'));
            
            const itemsFolder = makeFolder.addFolder('🎯 الأغراض');
            itemsFolder.add(MOD_CONFIG.automation.autoMake, 'teslaBots')
                .name('روبوتات تسلا')
                .onChange(() => autoMakeResource('teslaBots'));
            
            itemsFolder.add(MOD_CONFIG.automation.autoMake, 'cells')
                .name('خلايا الطاقة')
                .onChange(() => autoMakeResource('cells'));
            
            itemsFolder.add(MOD_CONFIG.automation.autoMake, 'ammo')
                .name('الذخيرة')
                .onChange(() => autoMakeResource('ammo'));
            
            itemsFolder.add(MOD_CONFIG.automation.autoMake, 'soups')
                .name('الشوربات')
                .onChange(() => autoMakeResource('soups'));
            
            itemsFolder.add(MOD_CONFIG.automation.autoMake, 'steaks')
                .name('الستيكات')
                .onChange(() => autoMakeResource('steaks'));
            
            itemsFolder.add(MOD_CONFIG.automation.autoMake, 'gasoline')
                .name('البنزين')
                .onChange(() => autoMakeResource('gasoline'));
            
            const buildingFolder = makeFolder.addFolder('🏗️ البناء');
            buildingFolder.add(MOD_CONFIG.automation.autoMake, 'stoneFloors')
                .name('أرضيات حجرية')
                .onChange(() => autoMakeResource('stoneFloors'));
            
            buildingFolder.add(MOD_CONFIG.automation.autoMake, 'stoneWalls')
                .name('جدران حجرية')
                .onChange(() => autoMakeResource('stoneWalls'));
            
            buildingFolder.add(MOD_CONFIG.automation.autoMake, 'stoneDoors')
                .name('أبواب حجرية')
                .onChange(() => autoMakeResource('stoneDoors'));
            
            automationFolder.open();
            
            // ---- القسم 3: روبوت التصويب ----
            const aimbotFolder = gui.addFolder('🎯 روبوت التصويب (Aim Bot)');
            
            aimbotFolder.add(MOD_CONFIG.aimbot, 'enabled')
                .name('✅ تفعيل Aim Bot')
                .onChange(() => toggleAimbot());
            
            aimbotFolder.add(MOD_CONFIG.aimbot, 'target', ['players', 'ghouls', 'all'])
                .name('🎯 الهدف')
                .onChange(() => updateTarget());
            
            aimbotFolder.add(MOD_CONFIG.aimbot, 'distanceCoefficient', 10, 1000, 10)
                .name('📏 معامل المسافة');
            
            aimbotFolder.add(MOD_CONFIG.aimbot, 'offsetCoefficient', 0, 3, 0.1)
                .name('📐 معامل الانحراف');
            
            aimbotFolder.add(MOD_CONFIG.aimbot, 'mouseFov', 0, 500, 10)
                .name('👁️ مجال رؤية الماوس');
            
            aimbotFolder.add(MOD_CONFIG.aimbot, 'autoFire')
                .name('🔥 إطلاق نار تلقائي')
                .onChange(() => toggleAutoFire());
            
            aimbotFolder.add(MOD_CONFIG.aimbot, 'lockId', -1, 120, 1)
                .name('🔒 قفل على ID');
            
            aimbotFolder.add(MOD_CONFIG.aimbot, 'showAngle')
                .name('📐 إظهار زاوية التصويب');
            
            aimbotFolder.add(MOD_CONFIG.aimbot, 'jitterActive')
                .name('🌀 التذبذب (Jitter)')
                .onChange(() => toggleJitter());
            
            aimbotFolder.add(MOD_CONFIG.aimbot, 'jitterOffset', 0, 360, 1)
                .name('📊 مقدار التذبذب');
            
            aimbotFolder.open();
            
            // ---- القسم 4: التخريب ----
            const raidersFolder = gui.addFolder('⚔️ أدوات التخريب (Raiders)');
            
            raidersFolder.add(MOD_CONFIG.raiders, 'openEverything')
                .name('🔓 فتح أي شيء بالنقر')
                .onChange(() => toggleOpenEverything());
            
            raidersFolder.add(MOD_CONFIG.raiders, 'autoAttack')
                .name('⚔️ هجوم تلقائي')
                .onChange(() => toggleAutoAttack());
            
            raidersFolder.add(MOD_CONFIG.raiders, 'showBuildingOwner')
                .name('🏠 عرض مالك المبنى')
                .onChange(() => toggleBuildingOwner());
            
            raidersFolder.add(MOD_CONFIG.raiders, 'showLapadoneTimer')
                .name('⏱️ مؤقت اللابادون')
                .onChange(() => toggleLapadoneTimer());
            
            raidersFolder.add(MOD_CONFIG.raiders, 'showOtherPlayersHp')
                .name('❤️ صحة اللاعبين الآخرين')
                .onChange(() => togglePlayerHealth());
            
            raidersFolder.open();
            
            // ---- القسم 5: لوحة المفاتيح ----
            const keyboardFolder = gui.addFolder('⌨️ اختصارات لوحة المفاتيح');
            
            const keySettings = {
                setKey: function(key) {
                    document.addEventListener('keydown', (e) => {
                        if (e.key.toLowerCase() === key.toLowerCase()) {
                            // تنفيذ الإجراء
                        }
                    });
                }
            };
            
            keyboardFolder.add(MOD_CONFIG.keyboard, 'aimbotKey')
                .name('🎯 Aim Bot')
                .onChange(() => keySettings.setKey(MOD_CONFIG.keyboard.aimbotKey));
            
            keyboardFolder.add(MOD_CONFIG.keyboard, 'autoAttackKey')
                .name('⚔️ Auto Attack')
                .onChange(() => keySettings.setKey(MOD_CONFIG.keyboard.autoAttackKey));
            
            keyboardFolder.add(MOD_CONFIG.keyboard, 'autoLootKey')
                .name('🎒 Auto Loot')
                .onChange(() => keySettings.setKey(MOD_CONFIG.keyboard.autoLootKey));
            
            keyboardFolder.add(MOD_CONFIG.keyboard, 'xrayKey')
                .name('🛡️ X-Ray')
                .onChange(() => keySettings.setKey(MOD_CONFIG.keyboard.xrayKey));
            
            keyboardFolder.add(MOD_CONFIG.keyboard, 'menuKey')
                .name('📋 Mod Menu')
                .onChange(() => keySettings.setKey(MOD_CONFIG.keyboard.menuKey));
            
            keyboardFolder.open();
            
            // ---- القسم 6: الإعدادات العامة ----
            const generalFolder = gui.addFolder('⚙️ الإعدادات العامة');
            
            generalFolder.add(MOD_CONFIG.general, 'antiKick')
                .name('🛡️ منع الطرد')
                .onChange(() => toggleAntiKick());
            
            generalFolder.add(MOD_CONFIG.general, 'spamChat')
                .name('💬 سبام الشات')
                .onChange(() => toggleSpamChat());
            
            generalFolder.add(MOD_CONFIG.general, 'spamText')
                .name('📝 نص السبام');
            
            generalFolder.add(MOD_CONFIG.general, 'showFPS')
                .name('📊 إظهار FPS')
                .onChange(() => toggleFPS());
            
            // زر حفظ الإعدادات
            generalFolder.add({
                saveConfig: function() {
                    saveConfig();
                    alert('✅ تم حفظ الإعدادات بنجاح!');
                }
            }, 'saveConfig').name('💾 حفظ الإعدادات');
            
            // زر إعادة تعيين الإعدادات
            generalFolder.add({
                resetConfig: function() {
                    if (confirm('هل أنت متأكد من إعادة تعيين جميع الإعدادات؟')) {
                        resetConfig();
                        alert('🔄 تم إعادة تعيين الإعدادات!');
                        location.reload();
                    }
                }
            }, 'resetConfig').name('🔄 إعادة تعيين');
            
            generalFolder.open();
            
            console.log('[Mod Menu] ✅ تم إنشاء القائمة بنجاح!');
            
        } catch (error) {
            console.error('[Mod Menu] ❌ خطأ في إنشاء القائمة:', error);
        }
    }

    // ============================================
    // القسم 3: تحميل مكتبة dat.GUI
    // ============================================
    
    function loadDatGUI() {
        console.log('[Mod Menu] جاري تحميل dat.GUI...');
        
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/dat.gui@0.7.9/build/dat.gui.min.js';
        script.onload = function() {
            console.log('[Mod Menu] ✅ تم تحميل dat.GUI بنجاح!');
            createModMenu();
        };
        script.onerror = function() {
            console.error('[Mod Menu] ❌ فشل تحميل dat.GUI');
            // محاولة بديلة باستخدام CDN آخر
            loadDatGUIFallback();
        };
        document.head.appendChild(script);
    }
    
    function loadDatGUIFallback() {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/dat-gui/0.7.9/dat.gui.min.js';
        script.onload = function() {
            console.log('[Mod Menu] ✅ تم تحميل dat.GUI من CDN الاحتياطي!');
            createModMenu();
        };
        script.onerror = function() {
            console.error('[Mod Menu] ❌ فشل تحميل dat.GUI من جميع المصادر');
            // استخدام نسخة محلية بديلة
            createFallbackGUI();
        };
        document.head.appendChild(script);
    }

    // ============================================
    // القسم 4: نظام التحديثات والتفاعل مع اللعبة
    // ============================================
    
    /**
     * تحديث المرئيات
     */
    function updateVisuals() {
        console.log('[Mod Menu] تحديث المرئيات...');
        // سيتم تنفيذ الرسم على الـ Canvas هنا
        if (MOD_CONFIG.visuals.showPosition) {
            drawPlayerPosition();
        }
        if (MOD_CONFIG.visuals.showLines) {
            drawAimLines();
        }
        // ... إلخ
    }
    
    /**
     * رسم موقع اللاعب على الشاشة
     */
    function drawPlayerPosition() {
        // الحصول على موقع اللاعب من اللعبة
        const player = window.game?.player;
        if (!player) return;
        
        const x = player.x || 0;
        const y = player.y || 0;
        
        // الرسم على Canvas
        const canvas = document.querySelector('canvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '16px Arial';
        ctx.fillText(`📍 ${Math.round(x)}, ${Math.round(y)}`, 10, 30);
    }
    
    /**
     * رسم خطوط المساعدة للتصويب
     */
    function drawAimLines() {
        const canvas = document.querySelector('canvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        
        ctx.strokeStyle = 'rgba(255, 0, 0, 0.7)';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        
        // خط عمودي
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - 100);
        ctx.lineTo(centerX, centerY + 100);
        ctx.stroke();
        
        // خط أفقي
        ctx.beginPath();
        ctx.moveTo(centerX - 100, centerY);
        ctx.lineTo(centerX + 100, centerY);
        ctx.stroke();
    }
    
    /**
     * تفعيل/إلغاء تفعيل رؤية من خلال الجدران
     */
    function toggleXRay(enabled) {
        console.log(`[Mod Menu] X-Ray: ${enabled ? '✅ مفعل' : '❌ غير مفعل'}`);
        
        if (enabled) {
            // تعديل شفافية المباني
            const buildings = document.querySelectorAll('[class*="building"]');
            buildings.forEach(building => {
                building.style.opacity = MOD_CONFIG.visuals.xrayTransparency;
            });
        } else {
            // إعادة المباني إلى طبيعتها
            const buildings = document.querySelectorAll('[class*="building"]');
            buildings.forEach(building => {
                building.style.opacity = 1;
            });
        }
    }
    
    /**
     * تحديث شفافية X-Ray
     */
    function updateXRayTransparency() {
        if (MOD_CONFIG.visuals.xrayBuildings) {
            toggleXRay(true);
        }
    }
    
    /**
     * تفعيل/إلغاء تفعيل الجمع التلقائي
     */
    function toggleAutoLoot(type) {
        console.log(`[Mod Menu] Auto Loot (${type}): ${type === 'slow' ? MOD_CONFIG.automation.autoLootSlow : MOD_CONFIG.automation.autoLootFast ? '✅ مفعل' : '❌ غير مفعل'}`);
        
        // إذا تم تفعيل الجمع السريع، يتم تعطيل البطيء تلقائياً
        if (type === 'fast' && MOD_CONFIG.automation.autoLootFast) {
            MOD_CONFIG.automation.autoLootSlow = false;
        }
        if (type === 'slow' && MOD_CONFIG.automation.autoLootSlow) {
            MOD_CONFIG.automation.autoLootFast = false;
        }
    }
    
    /**
     * تفعيل/إلغاء تفعيل الأكل التلقائي
     */
    function toggleAutoEat() {
        console.log(`[Mod Menu] Auto Eat: ${MOD_CONFIG.automation.autoEat ? '✅ مفعل' : '❌ غير مفعل'}`);
    }
    
    /**
     * تفعيل/إلغاء تفعيل الركض التلقائي
     */
    function toggleAutoRun() {
        console.log(`[Mod Menu] Auto Run: ${MOD_CONFIG.automation.autoRun ? '✅ مفعل' : '❌ غير مفعل'}`);
        
        if (MOD_CONFIG.automation.autoRun) {
            // محاكاة الضغط على Shift
            const event = new KeyboardEvent('keydown', {
                key: 'Shift',
                code: 'ShiftLeft',
                shiftKey: true
            });
            document.dispatchEvent(event);
        } else {
            // رفع الضغط عن Shift
            const event = new KeyboardEvent('keyup', {
                key: 'Shift',
                code: 'ShiftLeft',
                shiftKey: false
            });
            document.dispatchEvent(event);
        }
    }
    
    /**
     * تفعيل/إلغاء تفعيل روبوت التصويب
     */
    function toggleAimbot() {
        console.log(`[Mod Menu] Aim Bot: ${MOD_CONFIG.aimbot.enabled ? '✅ مفعل' : '❌ غير مفعل'}`);
    }
    
    /**
     * تفعيل/إلغاء تفعيل إطلاق النار التلقائي
     */
    function toggleAutoFire() {
        console.log(`[Mod Menu] Auto Fire: ${MOD_CONFIG.aimbot.autoFire ? '✅ مفعل' : '❌ غير مفعل'}`);
    }
    
    /**
     * تفعيل/إلغاء تفعيل التذبذب (Jitter)
     */
    function toggleJitter() {
        console.log(`[Mod Menu] Jitter: ${MOD_CONFIG.aimbot.jitterActive ? '✅ مفعل' : '❌ غير مفعل'}`);
    }
    
    /**
     * تفعيل/إلغاء تفعيل الهجوم التلقائي
     */
    function toggleAutoAttack() {
        console.log(`[Mod Menu] Auto Attack: ${MOD_CONFIG.raiders.autoAttack ? '✅ مفعل' : '❌ غير مفعل'}`);
    }
    
    /**
     * تفعيل/إلغاء تفعيل فتح أي شيء بالنقر
     */
    function toggleOpenEverything() {
        console.log(`[Mod Menu] Open Everything: ${MOD_CONFIG.raiders.openEverything ? '✅ مفعل' : '❌ غير مفعل'}`);
    }
    
    /**
     * تفعيل/إلغاء تفعيل منع الطرد
     */
    function toggleAntiKick() {
        console.log(`[Mod Menu] Anti-Kick: ${MOD_CONFIG.general.antiKick ? '✅ مفعل' : '❌ غير مفعل'}`);
        
        if (MOD_CONFIG.general.antiKick) {
            // إرسال حركة عشوائية لمنع الطرد
            setInterval(() => {
                if (MOD_CONFIG.general.antiKick) {
                    const randomX = Math.random() * 100 - 50;
                    const randomY = Math.random() * 100 - 50;
                    // محاكاة حركة الماوس
                    const event = new MouseEvent('mousemove', {
                        clientX: window.innerWidth / 2 + randomX,
                        clientY: window.innerHeight / 2 + randomY
                    });
                    document.dispatchEvent(event);
                }
            }, 5000);
        }
    }
    
    /**
     * تفعيل/إلغاء تفعيل سبام الشات
     */
    function toggleSpamChat() {
        console.log(`[Mod Menu] Spam Chat: ${MOD_CONFIG.general.spamChat ? '✅ مفعل' : '❌ غير مفعل'}`);
        
        if (MOD_CONFIG.general.spamChat) {
            // إرسال رسائل مكررة
            setInterval(() => {
                if (MOD_CONFIG.general.spamChat) {
                    const chatInput = document.querySelector('#chatInput');
                    if (chatInput) {
                        chatInput.value = MOD_CONFIG.general.spamText;
                        const event = new KeyboardEvent('keydown', {
                            key: 'Enter',
                            code: 'Enter'
                        });
                        chatInput.dispatchEvent(event);
                    }
                }
            }, 3000);
        }
    }
    
    /**
     * تفعيل/إلغاء تفعيل عرض FPS
     */
    function toggleFPS() {
        console.log(`[Mod Menu] Show FPS: ${MOD_CONFIG.general.showFPS ? '✅ مفعل' : '❌ غير مفعل'}`);
        
        if (MOD_CONFIG.general.showFPS) {
            createFPSCounter();
        } else {
            const fpsElement = document.querySelector('#fps-counter');
            if (fpsElement) {
                fpsElement.remove();
            }
        }
    }
    
    /**
     * إنشاء عداد FPS
     */
    function createFPSCounter() {
        if (document.querySelector('#fps-counter')) return;
        
        const div = document.createElement('div');
        div.id = 'fps-counter';
        div.style.cssText = `
            position: fixed;
            bottom: 10px;
            right: 10px;
            color: #00ff00;
            font-family: monospace;
            font-size: 14px;
            background: rgba(0,0,0,0.7);
            padding: 5px 10px;
            border-radius: 5px;
            z-index: 9999;
        `;
        document.body.appendChild(div);
        
        let frames = 0;
        let lastTime = Date.now();
        
        function updateFPS() {
            const now = Date.now();
            frames++;
            
            if (now - lastTime >= 1000) {
                div.textContent = `FPS: ${frames}`;
                frames = 0;
                lastTime = now;
            }
            
            requestAnimationFrame(updateFPS);
        }
        
        updateFPS();
    }
    
    /**
     * التصنيع التلقائي للموارد
     */
    function autoMakeResource(resource) {
        console.log(`[Mod Menu] Auto Make: ${resource}`);
        // تنفيذ التصنيع التلقائي
        // سيتم إرسال أوامر إلى السيرفر هنا
    }
    
    /**
     * تحديث الهدف في روبوت التصويب
     */
    function updateTarget() {
        console.log(`[Mod Menu] Target updated: ${MOD_CONFIG.aimbot.target}`);
    }
    
    /**
     * تفعيل/إلغاء تفعيل عرض مالك المبنى
     */
    function toggleBuildingOwner() {
        console.log(`[Mod Menu] Show Building Owner: ${MOD_CONFIG.raiders.showBuildingOwner ? '✅ مفعل' : '❌ غير مفعل'}`);
    }
    
    /**
     * تفعيل/إلغاء تفعيل مؤقت اللابادون
     */
    function toggleLapadoneTimer() {
        console.log(`[Mod Menu] Show Lapadone Timer: ${MOD_CONFIG.raiders.showLapadoneTimer ? '✅ مفعل' : '❌ غير مفعل'}`);
    }
    
    /**
     * تفعيل/إلغاء تفعيل صحة اللاعبين الآخرين
     */
    function togglePlayerHealth() {
        console.log(`[Mod Menu] Show Other Players HP: ${MOD_CONFIG.raiders.showOtherPlayersHp ? '✅ مفعل' : '❌ غير مفعل'}`);
    }
    
    /**
     * تفعيل/إلغاء تفعيل الأخذ التلقائي
     */
    function toggleAutoTake() {
        console.log(`[Mod Menu] Auto Take: ${MOD_CONFIG.automation.autoTake ? '✅ مفعل' : '❌ غير مفعل'}`);
    }

    // ============================================
    // القسم 5: حفظ وتحميل الإعدادات
    // ============================================
    
    /**
     * حفظ الإعدادات في LocalStorage
     */
    function saveConfig() {
        try {
            localStorage.setItem('mod_menu_config', JSON.stringify(MOD_CONFIG));
            console.log('[Mod Menu] ✅ تم حفظ الإعدادات');
        } catch (error) {
            console.error('[Mod Menu] ❌ فشل حفظ الإعدادات:', error);
        }
    }
    
    /**
     * تحميل الإعدادات من LocalStorage
     */
    function loadConfig() {
        try {
            const saved = localStorage.getItem('mod_menu_config');
            if (saved) {
                const config = JSON.parse(saved);
                Object.assign(MOD_CONFIG, config);
                console.log('[Mod Menu] ✅ تم تحميل الإعدادات');
                return true;
            }
        } catch (error) {
            console.warn('[Mod Menu] ⚠️ فشل تحميل الإعدادات:', error);
        }
        return false;
    }
    
    /**
     * إعادة تعيين الإعدادات
     */
    function resetConfig() {
        localStorage.removeItem('mod_menu_config');
        console.log('[Mod Menu] 🔄 تم إعادة تعيين الإعدادات');
    }

    // ============================================
    // القسم 6: واجهة المستخدم البديلة (Fallback)
    // ============================================
    
    /**
     * إنشاء واجهة مستخدم بديلة عند فشل تحميل dat.GUI
     */
    function createFallbackGUI() {
        console.log('[Mod Menu] إنشاء واجهة مستخدم بديلة...');
        
        const container = document.createElement('div');
        container.id = 'mod-menu-fallback';
        container.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: rgba(0, 0, 0, 0.9);
            color: #fff;
            padding: 15px;
            border-radius: 8px;
            z-index: 99999;
            max-width: 300px;
            max-height: 80vh;
            overflow-y: auto;
            font-family: Arial, sans-serif;
            font-size: 12px;
            border: 1px solid #444;
            box-shadow: 0 4px 20px rgba(0,0,0,0.8);
        `;
        
        container.innerHTML = `
            <div style="text-align: center; margin-bottom: 10px; font-weight: bold; color: #ffd700;">
                🎮 Mod Menu v2.0
                <button id="close-menu-fallback" style="float: right; background: #ff4444; color: white; border: none; border-radius: 50%; width: 24px; height: 24px; cursor: pointer;">✕</button>
            </div>
            <div style="margin-bottom: 5px; border-bottom: 1px solid #444; padding-bottom: 8px;">
                <strong>👁️ المرئيات</strong>
                <div style="margin: 5px 0;">
                    <label><input type="checkbox" id="cb-position"> الموقع</label>
                    <label><input type="checkbox" id="cb-lines"> الخطوط</label>
                    <label><input type="checkbox" id="cb-gauges"> المؤشرات</label>
                    <label><input type="checkbox" id="cb-xray"> X-Ray</label>
                </div>
            </div>
            <div style="margin-bottom: 5px; border-bottom: 1px solid #444; padding-bottom: 8px;">
                <strong>🤖 الأتمتة</strong>
                <div style="margin: 5px 0;">
                    <label><input type="checkbox" id="cb-loot-slow"> جمع بطيء</label>
                    <label><input type="checkbox" id="cb-loot-fast"> جمع سريع</label>
                    <label><input type="checkbox" id="cb-eat"> أكل تلقائي</label>
                    <label><input type="checkbox" id="cb-run"> ركض تلقائي</label>
                </div>
            </div>
            <div style="margin-bottom: 5px; border-bottom: 1px solid #444; padding-bottom: 8px;">
                <strong>🎯 روبوت التصويب</strong>
                <div style="margin: 5px 0;">
                    <label><input type="checkbox" id="cb-aimbot"> تفعيل</label>
                    <label><input type="checkbox" id="cb-autofire"> إطلاق تلقائي</label>
                </div>
            </div>
            <div style="margin-bottom: 5px; border-bottom: 1px solid #444; padding-bottom: 8px;">
                <strong>⚔️ التخريب</strong>
                <div style="margin: 5px 0;">
                    <label><input type="checkbox" id="cb-open"> فتح كل شيء</label>
                    <label><input type="checkbox" id="cb-attack"> هجوم تلقائي</label>
                </div>
            </div>
            <div style="margin-top: 10px; text-align: center;">
                <button id="save-fallback" style="background: #4CAF50; color: white; border: none; padding: 5px 15px; border-radius: 4px; cursor: pointer; margin: 2px;">💾 حفظ</button>
                <button id="reset-fallback" style="background: #ff9800; color: white; border: none; padding: 5px 15px; border-radius: 4px; cursor: pointer; margin: 2px;">🔄 إعادة تعيين</button>
            </div>
        `;
        
        document.body.appendChild(container);
        
        // ربط الأحداث
        document.getElementById('close-menu-fallback').addEventListener('click', () => {
            container.style.display = 'none';
        });
        
        // ربط المربعات الاختيارية بالـ config
        const bindings = [
            { id: 'cb-position', key: 'showPosition' },
            { id: 'cb-lines', key: 'showLines' },
            { id: 'cb-gauges', key: 'showGauges' },
            { id: 'cb-xray', key: 'xrayBuildings' },
            { id: 'cb-loot-slow', key: 'autoLootSlow' },
            { id: 'cb-loot-fast', key: 'autoLootFast' },
            { id: 'cb-eat', key: 'autoEat' },
            { id: 'cb-run', key: '