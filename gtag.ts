// Hog Menu
// Warning: Ugly code. I hate TypeScript.

declare const Il2Cpp: any;
declare const console: any;
declare const XRNode: any;

const version = "1.5.4";
let boardMaterial = null;
let buttonClickDelay = 0.0;
let menu = null;
let reference = null;
let referenceCollider = null;

let leftPrimary = false;
let leftSecondary = false;

let rightPrimary = false;
let rightSecondary = false;

let leftGrab = false;
let rightGrab = false;

let leftTrigger = false;
let rightTrigger = false;

let deltaTime = 0.0;
let time = 0.0;
let frameCount = 0;

let buttonSound = 8;
let LerpMenu = false;
let menuscale = 1;

let previousGhostKey = false;
let previousInvisKey = false;
let previousNoclipKey = false;
let perviousTeleportKey = false;

let walkPos = null;
let walkNormal = null;

let previousDash = false;

let closePosition = null;
let tagGunDelay = 0.0;
let idGunDelay = 0.0;
let splashDelay = 0.0;
let lagGunDelay = 0.0;
let deleteGunDelay = 0.0;
let kickGunDelay = 0.0;
let crashGunDelay = 0.0;
let nextRpcFlushTime = 0.0;

let removedWorldObjects = [];
let allCosmeticsApplied = false;
let originalCosmeticsConcat = "";
let originalControllerCosmeticsConcat = "";
let teleportGunDelay = 0.0;
let copyPlayerDelay = 0.0;
let detectorGunDelay = 0.0;
let tagSpamDelay = 0.0;
let tagSpamSoundIndex = 0;
let addedCosmeticNames: string[] = [];
let lastCosmeticsTry = -10.0;
const detectorSamples = new Map();
const playerNameTags = new Map();
let defaultMaxJumpSpeed = null;
let defaultJumpMultiplier = null;
let activeSpeedName = "";
let activeSpeedMaxJumpSpeed = 0.0;
let activeSpeedJumpMultiplier = 0.0;

let lastTime = 0.0;
let oldSlide = null;

let leftPlatform = null;
let rightPlatform = null;

let checkpoint = null;
let positions = [];

let lineRenderHolder = null;
let isLineRenderQueued = false;
let linePool = [];

let lvT = null;
let rvT = null;

let buttonNotifications: boolean = true;
let enabledRecent: boolean = false;

let highPunchPower = false;

let espCollide = false;

let bgColor: [number, number, number, number] = [1.0, 0.4, 0.65, 1.0];
let textColor: [number, number, number, number] = [1.0, 0.96, 0.98, 1.0];

let buttonColor: [number, number, number, number] = [0.82, 0.22, 0.52, 1.0];
let buttonPressedColor: [number, number, number, number] = [0.5, 0.08, 0.32, 1.0];

let menuName: string = "<b>Hog</b> Menu";
let themeIndex = 0;
let buttonIndex = 0;
let favoriteColor = 2;

let currentNotification: string = "";
let notifactionResetTime: number = 0;

Il2Cpp.perform(() => {
    const images = {
        "Assembly-CSharp": Il2Cpp.domain.assembly("Assembly-CSharp").image,
        "UnityEngine.CoreModule": Il2Cpp.domain.assembly("UnityEngine.CoreModule").image,
        "UnityEngine.PhysicsModule": Il2Cpp.domain.assembly("UnityEngine.PhysicsModule").image,
        "UnityEngine.UIModule": Il2Cpp.domain.assembly("UnityEngine.UIModule").image,
        "UnityEngine.UI": Il2Cpp.domain.assembly("UnityEngine.UI").image,
        "UnityEngine.TextRenderingModule": Il2Cpp.domain.assembly("UnityEngine.TextRenderingModule").image,
        "PhotonUnityNetworking": Il2Cpp.domain.assembly("PhotonUnityNetworking").image,
        "Unity.TextMeshPro": Il2Cpp.domain.assembly("Unity.TextMeshPro").image,
    };

    const AssemblyCSharp = images["Assembly-CSharp"];
    const UnityEngineCore = images["UnityEngine.CoreModule"];
    const UnityEnginePhysics = images["UnityEngine.PhysicsModule"];
    const UnityEngineUI = images["UnityEngine.UI"];
    const UnityEngineUIModule = images["UnityEngine.UIModule"];
    const UnityEngineTextRendering = images["UnityEngine.TextRenderingModule"];
    const PhotonUnityNetworking = images["PhotonUnityNetworking"];
    const UnityTextMeshPro = images["Unity.TextMeshPro"];

    const ControllerInputPoller = AssemblyCSharp.class("ControllerInputPoller").field("instance").value;
    const GorillaTaggerClass = AssemblyCSharp.class("GorillaTagger");
    const GTPlayerClass = AssemblyCSharp.class("GorillaLocomotion.GTPlayer");
    const VRRig = AssemblyCSharp.class("VRRig");
    const MonkeAgent = AssemblyCSharp.class("MonkeAgent");
    const GorillaParentClass = AssemblyCSharp.class("GorillaParent");
    const NetworkSystemClass = AssemblyCSharp.class("NetworkSystem");
    const GorillaReportButton = AssemblyCSharp.class("GorillaReportButton");
    const FreeHoverboardManager = AssemblyCSharp.class("FreeHoverboardManager").method("get_instance").invoke();
    const GameMode = AssemblyCSharp.class("GorillaGameModes.GameMode");
    const FriendshipGroupDetection = AssemblyCSharp.class("GorillaTagScripts.FriendshipGroupDetection").method("get_Instance").invoke();
    const GorillaVelocityTracker = AssemblyCSharp.class("GorillaLocomotion.Climbing.GorillaVelocityTracker");
    const PhotonNetwork = PhotonUnityNetworking.class("Photon.Pun.PhotonNetwork");
    const RpcTarget = PhotonUnityNetworking.class("Photon.Pun.RpcTarget");
    const PhotonViewClass = PhotonUnityNetworking.class("Photon.Pun.PhotonView");
    const CrittersManagerClass = AssemblyCSharp.class("CrittersManager");

    const GameObject = UnityEngineCore.class("UnityEngine.GameObject");
    const Object = UnityEngineCore.class("UnityEngine.Object");
    const SystemObject = Il2Cpp.corlib.class("System.Object");
    const Thread = Il2Cpp.corlib.class("System.Threading.Thread");
    const Vector3 = UnityEngineCore.class("UnityEngine.Vector3");
    const Quaternion = UnityEngineCore.class("UnityEngine.Quaternion");
    const Time = UnityEngineCore.class("UnityEngine.Time");
    const Resources = UnityEngineCore.class("UnityEngine.Resources");
    const Material = UnityEngineCore.class("UnityEngine.Material");
    const Renderer = UnityEngineCore.class("UnityEngine.Renderer");
    const Shader = UnityEngineCore.class("UnityEngine.Shader");
    const Color = UnityEngineCore.class("UnityEngine.Color");
    const RectTransform = UnityEngineCore.class("UnityEngine.RectTransform");
    const LineRenderer = UnityEngineCore.class("UnityEngine.LineRenderer");
    const PlayerPrefs = UnityEngineCore.class("UnityEngine.PlayerPrefs");

    const MeshCollider = UnityEnginePhysics.class("UnityEngine.MeshCollider");
    const BoxCollider = UnityEnginePhysics.class("UnityEngine.BoxCollider");
    const SphereCollider = UnityEnginePhysics.class("UnityEngine.SphereCollider");
    const CapsuleCollider = UnityEnginePhysics.class("UnityEngine.CapsuleCollider");
    const Collider = UnityEnginePhysics.class("UnityEngine.Collider");
    const Rigidbody = UnityEnginePhysics.class("UnityEngine.Rigidbody");
    const Physics = UnityEnginePhysics.class("UnityEngine.Physics");
    const Ray = UnityEngineCore.class("UnityEngine.Ray");
    const RaycastHit = UnityEnginePhysics.class("UnityEngine.RaycastHit");

    const Canvas = UnityEngineUIModule.class("UnityEngine.Canvas");
    const CanvasScaler = UnityEngineUI.class("UnityEngine.UI.CanvasScaler");
    const GraphicRaycaster = UnityEngineUI.class("UnityEngine.UI.GraphicRaycaster");
    const Text = UnityEngineUI.class("UnityEngine.UI.Text");
    const Font = UnityEngineTextRendering.class("UnityEngine.Font");

    const TextMeshPro = UnityTextMeshPro.class("TMPro.TextMeshPro");

    const GorillaTagger = GorillaTaggerClass.field("_instance").value;
    const GorillaParent = GorillaParentClass.field("instance").value;
    const NetworkSystem = NetworkSystemClass.field("Instance").value;
    const rigidbody = GorillaTagger.field("<rigidbody>k__BackingField").value;

    const LocalRig = GorillaTagger.field("offlineVRRig").value;
    const GTPlayer = GTPlayerClass.field("_instance").value;
    const GorillaComputer = Il2Cpp.domain.assembly("Assembly-CSharp").image.class("GorillaNetworking.GorillaComputer").field("instance").value;

    const UberShader = Shader.method("Find").invoke(Il2Cpp.string("GorillaTag/UberShader"));
    const TextShader = Shader.method("Find").invoke(Il2Cpp.string("GUI/Text Shader"));

    const GorillaSurfaceOverride = AssemblyCSharp.class("GorillaSurfaceOverride");

    const zeroVector = Vector3.field("zeroVector").value;
    const oneVector = Vector3.field("oneVector").value;
    const identityQuaternion = Quaternion.field("identityQuaternion").value;

    const leftHandTransform = GorillaTagger.field("leftHandTransform").value;
    const rightHandTransform = GorillaTagger.field("rightHandTransform").value;
    const headCollider = GorillaTagger.field("headCollider").value;
    const bodyCollider = GorillaTagger.field("bodyCollider").value;

    const punchLastLeft = [zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector];
    const punchLastRight = [zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector, zeroVector];

    let LPrev = Vector3.field("zeroVector").value;
    let RPrev = Vector3.field("zeroVector").value;
    let LVel = Vector3.field("zeroVector").value;
    let RVel = Vector3.field("zeroVector").value;
    let AvgVel = Vector3.field("zeroVector").value;

    let righthand = false;

    const arial = Resources
        .method("GetBuiltinResource", 1)
        .inflate(Font)
        .invoke(Il2Cpp.string("Arial.ttf"));

    function Destroy(object) {
        Object.method("Destroy", 1).invoke(object);
    }

    function getComponent(obj: any, type) {
        return obj.method("GetComponent", 1).inflate(type).invoke();
    }

    function getComponentInParent(obj: any, type) {
        return obj.method("GetComponentInParent", 0).inflate(type).invoke();
    }

    function addComponent(obj: any, type) {
        return obj.method("AddComponent", 1).inflate(type).invoke();
    }

    function getOrAddComponent(obj: any, type) {
        let returnType = getComponent(obj, type);
        if (returnType != null && returnType != undefined) {
            return returnType
        }
        return addComponent(obj, type);
    }

    function getObject(obj) {
        return GameObject.method("Find", 1).invoke(Il2Cpp.string(obj));
    }

    function playerIsLocal(player) {
        return player.method("get_isLocal").invoke();
    }

    function setPlayerName(name) {
        GorillaComputer.field("currentName").value = Il2Cpp.string(name);
        GorillaComputer.field("savedName").value = Il2Cpp.string(name);

        PlayerPrefs.method("SetString").invoke(Il2Cpp.string("playerName"), Il2Cpp.string(name))
        PlayerPrefs.method("Save").invoke();

        PhotonNetwork.method("get_LocalPlayer").invoke().method("set_NickName").invoke(Il2Cpp.string(name));
    }

    function setPlayerColor(color) {
        PlayerPrefs.method("SetFloat").invoke(Il2Cpp.string("redValue"), color[0]);
        PlayerPrefs.method("SetFloat").invoke(Il2Cpp.string("greenValue"), color[1]);
        PlayerPrefs.method("SetFloat").invoke(Il2Cpp.string("blueValue"), color[2]);
        PlayerPrefs.method("Save").invoke();

        GorillaTagger.method("UpdateColor").invoke(color[0], color[1], color[2]);
        const objectArray = Il2Cpp.array(SystemObject, [
            Il2Cpp.reference(color[0], Il2Cpp.Type.Enum.FLOAT),
            Il2Cpp.reference(color[1], Il2Cpp.Type.Enum.FLOAT),
            Il2Cpp.reference(color[2], Il2Cpp.Type.Enum.FLOAT)
        ]);

        const method = GorillaTagger.method("get_myVRRig").invoke().method("SendRPC", 3).overload(
            "System.String",
            "Photon.Pun.RpcTarget",
            "System.Object[]");

        method.invoke(Il2Cpp.string("RPC_InitializeNoobMaterial"), 0, objectArray);
    }

    function getTransform(obj: any) {
        return obj.method("get_transform").invoke();
    }

    function world2Player(position) {
        position = Vector3.method("op_Subtraction", 2).invoke(position, getTransform(bodyCollider).method("get_position").invoke());
        position = Vector3.method("op_Addition", 2).invoke(position, getTransform(GorillaTagger).method("get_position").invoke());
        return position;
    }

    function teleportPlayer(position) {
        GTPlayer.method("TeleportTo", 3).invoke(world2Player(position), getTransform(GTPlayer).method("get_rotation").invoke(), false);
    }

    function sendAllOutgoing() {
        try {
            // Always read the live MonkeAgent instance so a stale object is never written to.
            const agent = MonkeAgent.field("instance").value;
            if (agent && !agent.handle.isNull()) {
                try { agent.field("rpcErrorMax").value = 2147483647; } catch { }
                try { agent.field("rpcCallLimit").value = 2147483647; } catch { }
                try { agent.field("logErrorMax").value = 2147483647; } catch { }
            }
        } catch { }
        try { PhotonNetwork.method("set_MaxResendsBeforeDisconnect").invoke(2147483647); } catch { }
        try { PhotonNetwork.method("set_QuickResends").invoke(2147483647); } catch { }
        try { PhotonNetwork.method("SendAllOutgoingCommands").invoke(); } catch { }
    }

    function serialize() {
        PhotonNetwork.method("RunViewUpdate").invoke();
    }

    function renderMenuText(
        canvasObject,
        text: string = "",
        color: [number, number, number, number] = [1, 1, 1, 1],
        pos = zeroVector,
        size = oneVector
    ) {
        const title = addComponent(createObject(zeroVector, identityQuaternion, oneVector, 3, [0, 0, 0, 0], getTransform(canvasObject)), Text);
        title.method("set_text").invoke(Il2Cpp.string(text));
        title.method("set_font").invoke(arial);
        title.method("set_fontSize").invoke(1);
        title.method("set_color").invoke(color);
        title.method("set_fontStyle").invoke(2);
        title.method("set_alignment").invoke(4);
        title.method("set_resizeTextForBestFit").invoke(true);
        title.method("set_resizeTextMinSize").invoke(0);

        const rectTransform = getComponent(title, RectTransform);
        rectTransform.method("set_sizeDelta").invoke(size);
        rectTransform.method("set_position").invoke(pos);
        rectTransform.method("set_rotation").invoke(Quaternion.method("Euler").invoke(180.0, 90.0, 90.0))
    }

    function createMaterial(shader) {
        const material = Material.new();
        return Material.method("CreateWithShader").invoke(material, shader);
    }

    function createObject(
        pos = zeroVector,
        rot = identityQuaternion,
        scale = oneVector,
        primitiveType: number = 3,
        colorArr: [number, number, number, number] = [1, 1, 1, 1],
        parent = null
    ) {
        const obj = GameObject.method("CreatePrimitive").invoke(primitiveType);

        const renderer = getComponent(obj, Renderer);

        if (colorArr[3] == 0) {
            renderer.method("set_enabled").invoke(false);
        } else {
            const material = renderer.method("get_material").invoke(); material.method("set_shader").invoke(UberShader); material.method("set_color").invoke(colorArr);
        }

        const transform = getTransform(obj);
        if (parent != null) {
            transform.method("SetParent", 2).invoke(parent, false);
        }

        transform.method("set_position").invoke(pos);
        transform.method("set_rotation").invoke(rot);
        transform.method("set_localScale").invoke(scale);

        return obj;
    }

    function sendNotification(NotificationText: string = "", requiresReload: boolean = true, clearTime: number = 5) {
        const isOld = (currentNotification == NotificationText);
        notifactionResetTime = time + clearTime;
        currentNotification = NotificationText;
        if (requiresReload && !isOld)
            reloadMenu();
    }

    function renderMenu() {
        menu = createObject(zeroVector, identityQuaternion, [0.1, 0.3, 0.3825], 3, [0, 0, 0, 0]);
        Destroy(getComponent(menu, BoxCollider))

        const menuBackground = createObject([0.1, 0, 0], identityQuaternion, [0.1, 1, 1], 3, bgColor, getTransform(menu))
        Destroy(getComponent(menuBackground, BoxCollider))

        const canvasObject = createObject(zeroVector, identityQuaternion, oneVector, 3, [0, 0, 0, 0], getTransform(menu));
        const canvas = addComponent(canvasObject, Canvas);
        Destroy(getComponent(canvasObject, BoxCollider))

        const canvasScaler = addComponent(canvasObject, CanvasScaler);
        addComponent(canvasObject, GraphicRaycaster);
        canvas.method("set_renderMode").invoke(2);
        canvasScaler.method("set_dynamicPixelsPerUnit").invoke(1000.0);

        const categoryTitle = categoryTitles[currentCategory] ?? "Main";
        const totalPages = Math.max(1, Math.ceil(buttons[currentCategory].length / 8));
        const headerName = currentCategory == 0 ? menuName : menuName + ` <color=grey>></color> <color=white>${categoryTitle}</color>`;
        renderMenuText(canvasObject, headerName + `<color=grey>[</color><color=white>${currentPage + 1}</color><color=grey>/</color><color=white>${totalPages}</color><color=grey>]</color>`, textColor, [0.11, 0, 0.175], [1, 0.1]);

        if (time > notifactionResetTime)
            currentNotification = "";
        renderMenuText(canvasObject, currentNotification, textColor, [0.11, 0, 0.275], [1, 0.1]);

        const disconnectButton = createObject([0.1, 0.0, 0.225], identityQuaternion, [0.09, 0.9, 0.08], 3, buttonColor, getTransform(menu));
        disconnectButton.method("set_name").invoke(Il2Cpp.string("@Disconnect"));

        addComponent(disconnectButton, GorillaReportButton);
        getComponent(disconnectButton, BoxCollider).method("set_isTrigger").invoke(true);
        renderMenuText(canvasObject, "Disconnect", textColor, [0.11, 0, 0.225], [1, 0.1]);

        const returnButton = createObject([0.1, -0.175, -0.225], identityQuaternion, [0.09, 0.09, 0.09], 3, buttonColor, getTransform(menu));
        returnButton.method("set_name").invoke(Il2Cpp.string("@GlobalReturn"));

        addComponent(returnButton, GorillaReportButton);
        getComponent(returnButton, BoxCollider).method("set_isTrigger").invoke(true);
        renderMenuText(canvasObject, "<", textColor, [0.11, -0.175, -0.225], [1, 0.1]);

        {
            const pageButton = createObject([0.1, 0.2, 0], identityQuaternion, [0.09, 0.2, 0.9], 3, buttonColor, getTransform(menu));
            pageButton.method("set_name").invoke(Il2Cpp.string("@PreviousPage"));

            addComponent(pageButton, GorillaReportButton);
            getComponent(pageButton, BoxCollider).method("set_isTrigger").invoke(true);
            renderMenuText(canvasObject, "<", textColor, [0.11, 0.2, 0], [1, 0.1]);
        }

        {
            const pageButton = createObject([0.1, -0.2, 0], identityQuaternion, [0.09, 0.2, 0.9], 3, buttonColor, getTransform(menu));
            pageButton.method("set_name").invoke(Il2Cpp.string("@NextPage"));

            addComponent(pageButton, GorillaReportButton);
            getComponent(pageButton, BoxCollider).method("set_isTrigger").invoke(true);
            renderMenuText(canvasObject, ">", textColor, [0.11, -0.2, 0], [1, 0.1]);
        }

        let i = 0;
        const targetMods = buttons[currentCategory]
            .slice(currentPage * 8)
            .slice(0, 8);
        
        const favorited = [];
        buttons[11].forEach((buttonData) => {
            if (buttonData.buttonText != "Exit Favorite Mods")
                favorited.push(buttonData.buttonText);
        });
        const favTextColor: [number, number, number, number] = [
            Math.max( Math.min(textColor[0] + (favoriteColor == 0 ? (+1.0) : 0.2), 1), 0 ),
            Math.max( Math.min(textColor[1] + (favoriteColor == 1 ? (-0.1) : (favoriteColor == 0 ? (-0.1) : 0.2)), 1), 0 ),
            Math.max( Math.min(textColor[2] + (favoriteColor == 2 ? (-0.1) : (favoriteColor == 0 ? (-0.2) : 0.2)), 1), 0 ),
            Math.max( Math.min(textColor[3] + (favoriteColor == 3 ? (-0.7) : 0.0), 1), 0 )
        ]
        
        targetMods.forEach((buttonData, index) => {
            const button = createObject([0.105, 0, 0.13 - (i * 0.04)], identityQuaternion, [0.09, 0.9, 0.08], 3, buttonColor, getTransform(menu));
            button.method("set_name").invoke(Il2Cpp.string("@" + buttonData.buttonText));

            addComponent(button, GorillaReportButton);
            getComponent(button, BoxCollider).method("set_isTrigger").invoke(true);
            renderMenuText(canvasObject, buttonData.buttonText, favorited.includes(buttonData.buttonText) ? favTextColor : textColor, [0.11, 0, 0.13 - (i * 0.04)], [1, 0.1]);
            updateButtonColor(button, buttonData);
            i++;
        });
        getTransform(menu).method("set_localScale").invoke(Vector3.method("op_Multiply").invoke(Vector3.method("op_Multiply").invoke(getTransform(menu).method("get_localScale").invoke(), GTPlayer.field("nativeScale").value), menuscale));
        recenterMenu();
    }

    function renderReference() {
        if (righthand) {
            reference = createObject(zeroVector, identityQuaternion, [0.01, 0.01, 0.01], 0, bgColor, leftHandTransform)
            referenceCollider = getComponent(reference, Collider);

            getTransform(reference).method("set_localPosition").invoke([0.01, -0.117, 0.05]);
            reference.method("set_layer").invoke(2);
            addComponent(reference, Rigidbody).method("set_isKinematic").invoke(true);
        }
        else {
            reference = createObject(zeroVector, identityQuaternion, [0.01, 0.01, 0.01], 0, bgColor, rightHandTransform)
            referenceCollider = getComponent(reference, Collider);

            getTransform(reference).method("set_localPosition").invoke([0.01, -0.117, 0.05]);
            reference.method("set_layer").invoke(2);
            addComponent(reference, Rigidbody).method("set_isKinematic").invoke(true);
        }
    }
    
    function toggleFavorite(info: ButtonInfo) {
        let exists = false;
        for (let index = 0; index < buttons[11].length; index++) {
            const mod = buttons[11][index];
            if (mod.buttonText == info.buttonText)
            {
                exists = true;
                break;
            }
        }
        if (exists) {
            if (info.buttonText == "Exit Favorite Mods")
                return;
            for (let index = 0; index < buttons[11].length; index++) {
                const mod = buttons[11][index];
                if (mod.buttonText == info.buttonText)
                {
                    buttons[11].splice(index, 1);
                    break;
                }
            }
        } else {
            if (info.buttonText == "Exit Favorite Mods")
                return;
            buttons[11].push(info);
        }
    }
    function loadEnabled() {
        buttons[12].splice(1);
        const seen = new Set<ButtonInfo>();
        buttons.forEach((buttonList, index) => {
            if (index != 12 && index != 11) {
                buttonList.forEach(button => {
                    if (button.enabled && !seen.has(button)) {
                        seen.add(button);
                        buttons[12].push(button);
                    }
                });
            }
        });
    }

    let gunLocked = false;
    let lockTarget = null;
    let GunPointer = null;
    let GunLine = null;
    function renderGun(overrideLayerMask = null) {
        const StartPosition = rightHandTransform.method("get_position").invoke();
        const Direction = rightHandTransform.method("get_forward").invoke();

        const DirectionDivided = Vector3.method("op_Division").invoke(Direction, 4);
        const rayStartPosition = Vector3.method("op_Addition").invoke(StartPosition, DirectionDivided);

        const layerMask = overrideLayerMask || -3180559;

        const hits = Physics.method("RaycastAll", 4).invoke(
            rayStartPosition,
            Direction,
            512.0,
            layerMask
        );

        let finalDistance = Infinity;
        let finalRay = null;
        for (const hit of hits) {
            const distance = Vector3.method("Distance").invoke(hit.method("get_point").invoke(), StartPosition);
            if (distance < finalDistance) {
                finalRay = hit;
                finalDistance = distance;
            }
        }

        let EndPosition;
        if (gunLocked) {
            EndPosition = getTransform(lockTarget).method("get_position").invoke();
        } else {
            EndPosition = finalRay.method("get_point").invoke();
        }

        if (Vector3.method("op_Equality").invoke(EndPosition, zeroVector)) {
            const farDirection = Vector3.method("op_Multiply").invoke(Direction, 512);
            EndPosition = Vector3.method("op_Addition").invoke(StartPosition, farDirection);
        }

        if (GunPointer == null) {
            GunPointer = createObject(EndPosition, identityQuaternion, [0.1, 0.1, 0.1], 0, [1, 1, 1, 1]);
        }

        GunPointer.method("SetActive").invoke(true);
        const pointerTransform = getTransform(GunPointer);
        pointerTransform.method("set_position").invoke(EndPosition);

        const PointerRenderer = getComponent(GunPointer, Renderer);
        const material = PointerRenderer.method("get_material").invoke();

        material.method("set_shader").invoke(TextShader);

        const pointerColor = (gunLocked || rightTrigger) ? buttonPressedColor : buttonColor;
        material.method("set_color").invoke(pointerColor);

        const collider = getComponent(GunPointer, Collider);
        if (collider != null) {
            Destroy(collider);
        }

        if (GunLine == null) {
            const lineObj = createObject(zeroVector, identityQuaternion, oneVector, 0, [0, 0, 0, 0]);
            GunLine = addComponent(lineObj, LineRenderer);
        } else {
            GunLine.method("get_gameObject").invoke().method("SetActive").invoke(true);
        }

        const lineMaterial = GunLine.method("get_material").invoke();
        lineMaterial.method("set_shader").invoke(TextShader);

        GunLine.method("set_startColor").invoke(bgColor);
        GunLine.method("set_endColor").invoke(bgColor);

        const lineWidth = 0.025;
        GunLine.method("set_startWidth").invoke(lineWidth);
        GunLine.method("set_endWidth").invoke(lineWidth);

        GunLine.method("set_positionCount").invoke(2);
        GunLine.method("set_useWorldSpace").invoke(true);

        GunLine.method("set_numCapVertices").invoke(10);

        GunLine.method("SetPosition").invoke(0, StartPosition);
        GunLine.method("SetPosition").invoke(1, EndPosition);

        if (rightTrigger || gunLocked) {
            const Step = 10;
            GunLine.method("set_positionCount").invoke(Step);
            GunLine.method("SetPosition").invoke(0, StartPosition);

            for (let i = 1; i < (Step - 1); i++) {
                const t = i / (Step - 1);
                const Position = Vector3.method("Lerp").invoke(StartPosition, EndPosition, t);

                const randomValue = Math.random();
                let offset = zeroVector;

                if (randomValue > 0.75) {
                    offset = [
                        (Math.random() * 0.2) - 0.1,
                        (Math.random() * 0.2) - 0.1,
                        (Math.random() * 0.2) - 0.1
                    ];
                }

                const finalPosition = Vector3.method("op_Addition").invoke(Position, offset);
                GunLine.method("SetPosition").invoke(i, finalPosition);
            }

            GunLine.method("SetPosition").invoke(Step - 1, EndPosition);
        }

        return { ray: finalRay, gunPointer: GunPointer };
    }

    function recenterMenu() {
        const menuTransform = getTransform(menu);
        let targetPos, targetRot;

        if (righthand) {
            targetPos = rightHandTransform.method("get_position").invoke();
            targetRot = rightHandTransform.method("get_rotation").invoke();
            targetRot = Quaternion.method("op_Multiply").invoke(targetRot, Quaternion.method("Euler").invoke(0, 0, 180));
        } else {
            targetPos = leftHandTransform.method("get_position").invoke();
            targetRot = leftHandTransform.method("get_rotation").invoke();
            targetRot = Quaternion.method("op_Multiply").invoke(targetRot, Quaternion.method("Euler").invoke(0, 0, 0));
        }

        if (LerpMenu) {
            const menuPos = menuTransform.method("get_position").invoke();
            const distance = Vector3.method("Distance").invoke(menuPos, zeroVector);
            if (distance < 1) {
                menuTransform.method("set_position").invoke(targetPos);
                menuTransform.method("set_rotation").invoke(targetRot);
            } else {
                const newPos = Vector3.method("Lerp").invoke(menuPos, targetPos, deltaTime * 15);
                menuTransform.method("set_position").invoke(newPos);
                const newRot = Quaternion.method("Slerp").invoke(menuTransform.method("get_rotation").invoke(), targetRot, deltaTime * 15);
                menuTransform.method("set_rotation").invoke(newRot);
            }
        } else {
            menuTransform.method("set_position").invoke(targetPos);
            menuTransform.method("set_rotation").invoke(targetRot);
        }
    }

    function reloadMenu() {
        if (menu != null) {
            Object.method("Destroy", 1).invoke(menu);
            menu = null;
        }
    }

    function updateButtonColor(button, buttonData) {
        const RendererClass = Il2Cpp.domain
            .assembly("UnityEngine.CoreModule")
            .image
            .class("UnityEngine.Renderer");

        const renderer = getComponent(button, RendererClass);
        if (!renderer) {
            return;
        }

        const material = renderer.method("get_material").invoke();
        material.method("set_color").invoke(buttonData.enabled ? buttonPressedColor : buttonColor);
    }

    function playButtonSound() {
        LocalRig.method("PlayHandTapLocal").invoke(buttonSound, false, 0.3);
        if (righthand) {
            GorillaTagger.method("StartVibration").invoke(true, 0.5, 0.075);
        }
        else {
            GorillaTagger.method("StartVibration").invoke(false, 0.5, 0.075);
        }
    }

    function toggleColliders(enabled) {
        const meshColliders = Object.method("FindObjectsOfType").inflate(MeshCollider).invoke();

        for (let i = 0; i < meshColliders.length; i++) {
            const meshCollider = meshColliders.get(i);
            meshCollider.method("set_enabled").invoke(enabled);
        }
    }

    function toJsString(value: any): string {
        try {
            if (value == null) return "";
            if (typeof value.isNull === "function" && value.isNull()) return "";
            if (typeof value.content === "string") return value.content;
            let text = String(value);
            if (text == "null") return "";
            if (text.length >= 2 && text.charAt(0) == '"' && text.charAt(text.length - 1) == '"')
                text = text.substring(1, text.length - 1);
            return text;
        } catch { return ""; }
    }

    function isMenuObject(gameObject) {
        try {
            if (menu == null) return false;
            return getTransform(gameObject).method("IsChildOf").invoke(getTransform(menu));
        } catch { return false; }
    }

    function getComponentsInChildrenSafe(obj, type) {
        try {
            let zeroArgMethod = null;
            for (const method of obj.class.methods) {
                if (method.name != "GetComponentsInChildren" || method.isStatic || !method.isGeneric || method.generics.length != 1) continue;
                if (method.parameterCount == 1) {
                    try {
                        const result = method.bind(obj).inflate(type).invoke(true);
                        if (result && !result.handle.isNull()) return result;
                    } catch { }
                } else if (method.parameterCount == 0) {
                    zeroArgMethod = method;
                }
            }
            if (zeroArgMethod) {
                const result = zeroArgMethod.bind(obj).inflate(type).invoke();
                if (result && !result.handle.isNull()) return result;
            }
        } catch { }
        return null;
    }

    function findDeleteTarget(collider) {
        if (collider == null || collider.handle.isNull()) return null;
        const hitObject = collider.method("get_gameObject").invoke();
        if (hitObject == null || hitObject.handle.isNull()) return null;
        if (isMenuObject(hitObject)) return null;
        const hitRig = getComponentInParent(collider, VRRig);
        if (hitRig && !hitRig.handle.isNull()) return null;

        // If the collider sits on a child object, climb to the parent that holds the mesh.
        let target = hitObject;
        for (let depth = 0; depth < 4; depth++) {
            const renderers = getComponentsInChildrenSafe(target, Renderer);
            if (renderers != null && renderers.length > 0) break;
            try {
                const targetTransform = getTransform(target);
                const parentTransform = targetTransform.method("get_parent").invoke();
                if (!parentTransform || parentTransform.handle.isNull()) break;
                const grandParent = parentTransform.method("get_parent").invoke();
                if (!grandParent || grandParent.handle.isNull()) break;
                if (parentTransform.method("get_childCount").invoke() > 8) break;
                const parentObject = parentTransform.method("get_gameObject").invoke();
                if (!parentObject || parentObject.handle.isNull()) break;
                if (isMenuObject(parentObject)) break;
                const parentName = toJsString(parentObject.method("get_name").invoke());
                if (parentName.indexOf("Environment") >= 0 || parentName.indexOf("LocalObjects") >= 0 || parentName.indexOf("TreeRoom") >= 0) break;
                target = parentObject;
            } catch { break; }
        }
        return target;
    }

    function collectComponents(target, type) {
        const list = [];
        const components = getComponentsInChildrenSafe(target, type);
        if (components != null) {
            for (let i = 0; i < components.length; i++) {
                try {
                    const component = components.get(i);
                    if (component && !component.handle.isNull()) list.push(component);
                } catch { }
            }
        }
        return list;
    }

    function removeWorldObject(collider) {
        try {
            if (collider == null || collider.handle.isNull()) return;
            const target = findDeleteTarget(collider);
            if (!target) return;
            for (const existing of removedWorldObjects) {
                if (existing && existing.target && !existing.target.handle.isNull() && existing.target.handle.equals(target.handle)) return;
            }
            let objectName = "object";
            try {
                const nameValue = toJsString(target.method("get_name").invoke());
                if (nameValue) objectName = nameValue;
            } catch { }
            const renderers = collectComponents(target, Renderer);
            const colliders = collectComponents(target, Collider);
            const rendererStates = [];
            for (const renderer of renderers) {
                try {
                    let wasEnabled = true;
                    try { wasEnabled = !!renderer.method("get_enabled").invoke(); } catch { }
                    renderer.method("set_enabled").invoke(false);
                    rendererStates.push({ component: renderer, wasEnabled: wasEnabled });
                } catch { }
            }
            const colliderStates = [];
            for (const worldCollider of colliders) {
                try {
                    let wasEnabled = true;
                    try { wasEnabled = !!worldCollider.method("get_enabled").invoke(); } catch { }
                    worldCollider.method("set_enabled").invoke(false);
                    colliderStates.push({ component: worldCollider, wasEnabled: wasEnabled });
                } catch { }
            }
            if (rendererStates.length == 0 && colliderStates.length == 0) {
                sendNotification("Could not remove " + objectName);
                return;
            }
            removedWorldObjects.push({ target: target, renderers: rendererStates, colliders: colliderStates });
            sendNotification("Removed " + objectName);
        } catch (error) {
            console.error("Delete Gun error:", error);
        }
    }

    function restoreWorld() {
        let restored = 0;
        for (let i = removedWorldObjects.length - 1; i >= 0; i--) {
            const entry = removedWorldObjects[i];
            if (!entry) continue;
            let didRestore = false;
            for (const state of entry.renderers || []) {
                try {
                    if (state.component && !state.component.handle.isNull()) {
                        state.component.method("set_enabled").invoke(state.wasEnabled !== false);
                        didRestore = true;
                    }
                } catch { }
            }
            for (const state of entry.colliders || []) {
                try {
                    if (state.component && !state.component.handle.isNull()) {
                        state.component.method("set_enabled").invoke(state.wasEnabled !== false);
                        didRestore = true;
                    }
                } catch { }
            }
            if (didRestore) restored++;
        }
        removedWorldObjects.length = 0;
        sendNotification("Restored " + restored + " objects");
    }

    function getCosmeticsList(controller) {
        try {
            const list = controller.method("get_allCosmetics").invoke();
            if (list && !list.handle.isNull()) return list;
        } catch { }
        try {
            const list = controller.field("_allCosmetics").value;
            if (list && !list.handle.isNull()) return list;
        } catch { }
        try {
            const list = controller.field("allCosmetics").value;
            if (list && !list.handle.isNull()) return list;
        } catch { }
        return null;
    }

    function setCosmeticsConcat(localValue: string, controllerValue: string) {
        try {
            LocalRig.field("concatStringOfCosmeticsAllowed").value = Il2Cpp.string(localValue);
        } catch { }
        try {
            const controller = AssemblyCSharp.class("GorillaNetworking.CosmeticsController").field("instance").value;
            if (controller && !controller.handle.isNull()) {
                controller.field("concatStringCosmeticsAllowed").value = Il2Cpp.string(controllerValue);
            }
        } catch { }
    }

    function unlockAllCosmetics() {
        lastCosmeticsTry = time;
        if (allCosmeticsApplied) {
            sendNotification("All Cosmetics active");
            return;
        }
        try {
            const controller = AssemblyCSharp.class("GorillaNetworking.CosmeticsController").field("instance").value;
            if (!controller || controller.handle.isNull()) {
                sendNotification("Cosmetics not loaded yet");
                return;
            }
            const list = getCosmeticsList(controller);
            if (!list) {
                sendNotification("Cosmetics not loaded yet");
                return;
            }
            const count = list.method("get_Count").invoke();
            if (count <= 0) {
                sendNotification("Cosmetics not loaded yet");
                return;
            }
            originalCosmeticsConcat = "";
            try { originalCosmeticsConcat = toJsString(LocalRig.field("concatStringOfCosmeticsAllowed").value); } catch { }
            originalControllerCosmeticsConcat = "";
            try { originalControllerCosmeticsConcat = toJsString(controller.field("concatStringCosmeticsAllowed").value); } catch { }

            let unlockTwo = null;
            let unlockOne = null;
            try { unlockTwo = controller.method("UnlockItem", 2); } catch { }
            if (!unlockTwo) {
                try { unlockOne = controller.method("UnlockItem", 1); } catch { }
            }
            let isOwnedFn = null;
            try { isOwnedFn = controller.method("IsOwnedByPlayFabID", 1); } catch { }
            let ownedSet = null;
            try {
                const setValue = LocalRig.field("_playerOwnedCosmetics").value;
                if (setValue && !setValue.handle.isNull()) ownedSet = setValue;
            } catch { }

            let concat = originalControllerCosmeticsConcat || originalCosmeticsConcat || "";
            let unlocked = 0;
            const addedNames = [];
            for (let i = 0; i < count; i++) {
                try {
                    const item = list.method("get_Item").invoke(i);
                    if (!item) continue;
                    const itemName = toJsString(item.field("itemName").value);
                    if (!itemName) continue;
                    if (concat.indexOf(itemName) < 0) concat += itemName;
                    let alreadyOwned = false;
                    if (isOwnedFn) {
                        try { alreadyOwned = !!isOwnedFn.invoke(Il2Cpp.string(itemName)); } catch { }
                    } else if (ownedSet) {
                        try { alreadyOwned = !!ownedSet.method("Contains", 1).invoke(Il2Cpp.string(itemName)); } catch { }
                    }
                    if (!alreadyOwned) {
                        if (unlockTwo) {
                            try { unlockTwo.invoke(Il2Cpp.string(itemName), false); } catch { }
                        } else if (unlockOne) {
                            try { unlockOne.invoke(Il2Cpp.string(itemName)); } catch { }
                        }
                        addedNames.push(itemName);
                        unlocked++;
                    }
                    if (ownedSet) {
                        try { ownedSet.method("Add", 1).invoke(Il2Cpp.string(itemName)); } catch { }
                    }
                } catch { }
            }
            addedCosmeticNames = addedNames;
            setCosmeticsConcat(concat, concat);
            try { controller.method("UpdateWardrobeModelsAndButtons").invoke(); } catch { }
            allCosmeticsApplied = true;
            sendNotification("Unlocked " + unlocked + " cosmetics");
        } catch (error) {
            console.error("All Cosmetics error:", error);
            sendNotification("All Cosmetics failed");
        }
    }

    function resetAllCosmetics() {
        if (!allCosmeticsApplied) return;
        allCosmeticsApplied = false;
        try {
            const controller = AssemblyCSharp.class("GorillaNetworking.CosmeticsController").field("instance").value;
            if (controller && !controller.handle.isNull()) {
                let unlockTwo = null;
                try { unlockTwo = controller.method("UnlockItem", 2); } catch { }
                if (unlockTwo) {
                    for (const name of addedCosmeticNames) {
                        try { unlockTwo.invoke(Il2Cpp.string(name), true); } catch { }
                    }
                }
                try { controller.method("UpdateWardrobeModelsAndButtons").invoke(); } catch { }
            }
        } catch { }
        try {
            const setValue = LocalRig.field("_playerOwnedCosmetics").value;
            if (setValue && !setValue.handle.isNull()) {
                for (const name of addedCosmeticNames) {
                    try { setValue.method("Remove", 1).invoke(Il2Cpp.string(name)); } catch { }
                }
            }
        } catch { }
        addedCosmeticNames = [];
        setCosmeticsConcat(originalCosmeticsConcat, originalControllerCosmeticsConcat || originalCosmeticsConcat);
        sendNotification("Cosmetics reset");
    }

    const presetLoadouts: [string, string[]][] = [
        ["Stealth", ["Speed: Low", "Legit Long Arms", "Predictions"]],
        ["Casual", ["Speed: Medium", "Long Arms", "Platforms", "Slide Control", "No Tag Freeze"]],
        ["Movement", ["Speed: High", "Fly", "Noclip", "Wall Walk", "Dash", "Platforms", "Long Arms"]],
        ["Blatant", ["Speed: Insane", "Fly", "Noclip", "Long Arms", "Wall Walk", "Platforms", "Iron Man", "Tag Gun"]],
        ["Full Chaos", ["Speed: Insane", "Fly", "Noclip", "Long Arms", "Wall Walk", "Trigger Platforms", "Iron Man", "Dash", "Zero Gravity", "Ghost", "Invisible", "Spaz Rig", "Tag Gun", "Lag Gun"]]
    ];

    function saveDefaultSpeed() {
        if (defaultMaxJumpSpeed == null) {
            try { defaultMaxJumpSpeed = GTPlayer.field("maxJumpSpeed").value; } catch { defaultMaxJumpSpeed = 6.5; }
            try { defaultJumpMultiplier = GTPlayer.method("get_jumpMultiplier").invoke(); } catch { defaultJumpMultiplier = 1.1; }
        }
    }

    function writeSpeed(maxJumpSpeed: number, jumpMultiplier: number) {
        try { GTPlayer.field("maxJumpSpeed").value = maxJumpSpeed; } catch { }
        try { GTPlayer.method("set_jumpMultiplier").invoke(jumpMultiplier); } catch { }
    }

    function applySpeed(name: string, maxJumpSpeed: number, jumpMultiplier: number) {
        saveDefaultSpeed();
        activeSpeedName = name;
        activeSpeedMaxJumpSpeed = maxJumpSpeed;
        activeSpeedJumpMultiplier = jumpMultiplier;
        writeSpeed(maxJumpSpeed, jumpMultiplier);
        sendNotification(name + " enabled");
    }

    function enforceSpeed(name: string) {
        if (activeSpeedName != name) return;
        writeSpeed(activeSpeedMaxJumpSpeed, activeSpeedJumpMultiplier);
    }

    function resetSpeed(name: string) {
        if (activeSpeedName != name) return;
        activeSpeedName = "";
        writeSpeed(defaultMaxJumpSpeed ?? 6.5, defaultJumpMultiplier ?? 1.1);
    }

    function enforceActiveSpeed() {
        if (!activeSpeedName) return;
        try { writeSpeed(activeSpeedMaxJumpSpeed, activeSpeedJumpMultiplier); } catch { }
    }

    function getTagSoundClips() {
        try {
            const clips = LocalRig.field("clipToPlay").value;
            if (clips && !clips.handle.isNull() && clips.length > 0) return clips;
        } catch { }
        return null;
    }

    function getTagSoundCount(): number {
        const clips = getTagSoundClips();
        return clips ? clips.length : 0;
    }

    function getTagSoundName(index: number): string {
        try {
            const clips = getTagSoundClips();
            if (clips && index >= 0 && index < clips.length) {
                const clip = clips.get(index);
                if (clip && !clip.handle.isNull()) {
                    const clipName = toJsString(clip.method("get_name").invoke());
                    if (clipName) return clipName;
                }
            }
        } catch { }
        return "sound " + (index + 1);
    }

    function applyPreset(index: number) {
        const preset = presetLoadouts[index];
        if (!preset) return;
        const targetNames = preset[1];
        const uniqueButtons: ButtonInfo[] = [];
        const seenButtons = new Set<ButtonInfo>();
        for (let categoryIndex = 0; categoryIndex < 11; categoryIndex++) {
            for (const button of buttons[categoryIndex]) {
                if (!seenButtons.has(button)) {
                    seenButtons.add(button);
                    uniqueButtons.push(button);
                }
            }
        }
        for (const button of uniqueButtons) {
            if (!button.isTogglable) continue;
            if (button.enabled && targetNames.indexOf(button.buttonText) < 0) {
                button.enabled = false;
                try { button.disableMethod?.(); } catch (error) { console.error("Preset disable error:", button.buttonText, error); }
            }
        }
        let enabledCount = 0;
        for (const name of targetNames) {
            const button = getIndex(name);
            if (!button || !button.isTogglable) continue;
            if (!button.enabled) {
                button.enabled = true;
                try { button.enableMethod?.(); } catch (error) { console.error("Preset enable error:", name, error); }
            }
            enabledCount++;
        }
        try { loadEnabled(); } catch { }
        sendNotification("Loaded " + preset[0] + " (" + enabledCount + " mods)");
    }

    function getRigInfo(rig) {
        try {
            const creator = rig.method("get_Creator").invoke();
            if (!creator || creator.handle.isNull()) return { id: "", name: "" };
            return {
                id: toJsString(creator.method("get_UserId").invoke()),
                name: toJsString(creator.method("get_NickName").invoke())
            };
        } catch { return { id: "", name: "" }; }
    }

    function samplePlayers() {
        try {
            const vrrigs = GorillaParent.field("vrrigs").value;
            if (!vrrigs || vrrigs.handle.isNull()) return;
            const count = vrrigs.method("get_Count").invoke();
            for (let i = 0; i < count; i++) {
                try {
                    const rig = vrrigs.method("get_Item").invoke(i);
                    if (!rig || rig.handle.isNull() || playerIsLocal(rig)) continue;
                    const info = getRigInfo(rig);
                    if (!info.id) continue;
                    const pos = getTransform(rig).method("get_position").invoke();
                    detectorSamples.set(info.id, {
                        x: pos.field("x").value,
                        y: pos.field("y").value,
                        z: pos.field("z").value,
                        time: time
                    });
                } catch { }
            }
        } catch { }
    }

    const rareCosmeticSigns: [string, string][] = [
        ["LBAAD.", "admin cosmetic"],
        ["LBAAK.", "stick cosmetic"],
        ["LMAPY.", "forest guide cosmetic"],
        ["LBAGS.", "illustrator cosmetic"],
        ["LBADE.", "finger painter cosmetic"],
        ["LBANI.", "AA creator cosmetic"]
    ];

    function rigHasCosmetic(rig, itemName: string): boolean {
        try {
            const concat = toJsString(rig.field("concatStringOfCosmeticsAllowed").value);
            if (concat.indexOf(itemName) >= 0) return true;
        } catch { }
        try {
            const owned = rig.field("_playerOwnedCosmetics").value;
            if (owned && !owned.handle.isNull() && owned.method("Contains", 1).invoke(Il2Cpp.string(itemName))) return true;
        } catch { }
        try {
            if (rig.method("IsItemAllowed", 1).invoke(Il2Cpp.string(itemName))) return true;
        } catch { }
        return false;
    }

    function detectPlayerSigns(rig) {
        const signs = [];
        const info = getRigInfo(rig);
        for (const rare of rareCosmeticSigns) {
            if (rigHasCosmetic(rig, rare[0]) && signs.indexOf(rare[1]) < 0) signs.push(rare[1]);
        }
        try {
            const pos = getTransform(rig).method("get_position").invoke();
            const px = pos.field("x").value;
            const py = pos.field("y").value;
            const pz = pos.field("z").value;
            const sample = detectorSamples.get(info.id);
            if (sample && time > sample.time) {
                const dx = px - sample.x;
                const dy = py - sample.y;
                const dz = pz - sample.z;
                const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
                const speed = distance / Math.max(0.001, time - sample.time);
                if (speed > 12) signs.push("fast movement (" + speed.toFixed(1) + " m/s)");
            }
            try {
                const myPos = getTransform(headCollider).method("get_position").invoke();
                const height = py - myPos.field("y").value;
                if (Math.abs(height) > 12) signs.push("far in the air (fly or teleport)");
            } catch { }
            try {
                const rightTransform = rig.field("rightHandTransform").value;
                const leftTransform = rig.field("leftHandTransform").value;
                let handDistance = 0;
                if (rightTransform && !rightTransform.handle.isNull()) {
                    const rightHand = rightTransform.method("get_position").invoke();
                    handDistance = Math.max(handDistance, Math.sqrt(Math.pow(rightHand.field("x").value - px, 2) + Math.pow(rightHand.field("y").value - py, 2) + Math.pow(rightHand.field("z").value - pz, 2)));
                }
                if (leftTransform && !leftTransform.handle.isNull()) {
                    const leftHand = leftTransform.method("get_position").invoke();
                    handDistance = Math.max(handDistance, Math.sqrt(Math.pow(leftHand.field("x").value - px, 2) + Math.pow(leftHand.field("y").value - py, 2) + Math.pow(leftHand.field("z").value - pz, 2)));
                }
                if (handDistance > 1.5) signs.push("long arms");
            } catch { }
        } catch { }
        return { info: info, signs: signs };
    }

    function getTmpFont() {
        try {
            const localText = LocalRig.field("playerText1").value;
            if (localText && !localText.handle.isNull()) {
                const font = localText.method("get_font").invoke();
                if (font && !font.handle.isNull()) return font;
            }
        } catch { }
        try {
            const motdObject = getObject("Environment Objects/LocalObjects_Prefab/TreeRoom/motdHeadingText");
            if (motdObject && !motdObject.handle.isNull()) {
                const motdTitle = getComponent(motdObject, TextMeshPro);
                if (motdTitle && !motdTitle.handle.isNull()) {
                    const font = motdTitle.method("get_font").invoke();
                    if (font && !font.handle.isNull()) return font;
                }
            }
        } catch { }
        return null;
    }

    function getRigFromCollider(collider) {
        try {
            if (!collider || collider.handle.isNull()) return null;
            const rig = getComponentInParent(collider, VRRig);
            if (!rig || rig.handle.isNull()) return null;
            return rig;
        } catch { return null; }
    }

    function boxInt32(value: number) {
        try {
            const data = Memory.alloc(4);
            data.writeS32(value);
            return new Il2Cpp.ValueType(data, Il2Cpp.corlib.class("System.Int32").type).box();
        } catch { return null; }
    }

    function isLocalMasterClient(): boolean {
        try { return !!PhotonNetwork.method("get_IsMasterClient").invoke(); } catch { return false; }
    }

    function kickPlayerDirect(rig): boolean {
        try {
            const creator = rig.method("get_Creator").invoke();
            if (!creator || creator.handle.isNull()) return false;
            const targetPlayer = creator.method("GetPlayerRef").invoke();
            if (!targetPlayer || targetPlayer.handle.isNull()) return false;
            try { PhotonNetwork.field("EnableCloseConnection").value = true; } catch { }
            return !!PhotonNetwork.method("CloseConnection", 1).invoke(targetPlayer);
        } catch { return false; }
    }

    function boxBool(value: boolean) {
        try {
            const data = Memory.alloc(1);
            data.writeU8(value ? 1 : 0);
            return new Il2Cpp.ValueType(data, Il2Cpp.corlib.class("System.Boolean").type).box();
        } catch { return null; }
    }

    function findNearestCrittersActor(manager, target) {
        try {
            const actors = manager.field("crittersActors").value;
            if (!actors || actors.handle.isNull()) return null;
            const targetPos = getTransform(target).method("get_position").invoke();
            const count = actors.method("get_Count").invoke();
            let bestActor = null;
            let bestDistance = 2147483647;
            for (let i = 0; i < count; i++) {
                try {
                    const actor = actors.method("get_Item").invoke(i);
                    if (!actor || actor.handle.isNull()) continue;
                    if (actor.field("parentActorId").value != -1) continue;
                    const actorType = actor.field("crittersActorType").value;
                    let typeNumber = actorType;
                    if (actorType && actorType.field) typeNumber = actorType.field("value__").value;
                    if (typeNumber == 9) continue;
                    const actorPos = getTransform(actor).method("get_position").invoke();
                    const distance = Vector3.method("Distance", 2).invoke(actorPos, targetPos);
                    if (distance < bestDistance) {
                        bestDistance = distance;
                        bestActor = actor;
                    }
                } catch { }
            }
            return bestActor;
        } catch { return null; }
    }

    function crashPlayerWithCritters(target): boolean {
        try {
            const manager = CrittersManagerClass.field("instance").value;
            if (!manager || manager.handle.isNull()) return false;
            const guard = manager.field("guard").value;
            if (!guard || guard.handle.isNull()) return false;
            const netPlayer = target.method("get_Creator").invoke();
            if (!netPlayer || netPlayer.handle.isNull()) return false;
            const targetPlayer = netPlayer.method("GetPlayerRef").invoke();
            if (!targetPlayer || targetPlayer.handle.isNull()) return false;
            const actor = findNearestCrittersActor(manager, target);
            if (!actor || actor.handle.isNull()) return false;
            const actorId = actor.field("actorId").value;
            let view = null;
            try { view = PhotonViewClass.method("Get", 1).overload("UnityEngine.Component").invoke(manager); } catch { view = null; }
            if (!view || view.handle.isNull()) {
                try { view = guard.method("get_photonView").invoke(); } catch { view = null; }
            }
            if (!view || view.handle.isNull()) return false;
            const rpc = view.method("RPC", 3).overload("System.String", "Photon.Realtime.Player", "System.Object[]");
            const zeroObj = zeroVector.box();
            const identityObj = identityQuaternion.box();
            const grabbedId = boxInt32(actorId);
            const grabberId = boxInt32(actorId);
            const grabFlag = boxBool(false);
            const releaseFlag = boxBool(false);
            if (!zeroObj || !identityObj || !grabbedId || !grabberId || !grabFlag || !releaseFlag) return false;
            guard.method("TransferOwnership", 2).invoke(netPlayer, Il2Cpp.string(""));
            const grabArray = Il2Cpp.array(SystemObject, [grabbedId, grabberId, identityObj, zeroObj, grabFlag]);
            rpc.invoke(Il2Cpp.string("RemoteCrittersActorGrabbedby"), targetPlayer, grabArray);
            const releaseArray = Il2Cpp.array(SystemObject, [grabbedId, releaseFlag, identityObj, zeroObj, zeroObj, zeroObj]);
            rpc.invoke(Il2Cpp.string("RemoteCritterActorReleased"), targetPlayer, releaseArray);
            sendAllOutgoing();
            return true;
        } catch (error) {
            console.error("Crash Gun error:", error);
            return false;
        }
    }

    function destroyNameTag(entry) {
        try {
            if (entry && entry.tag && !entry.tag.handle.isNull()) {
                Destroy(entry.tag.method("get_gameObject").invoke());
            }
        } catch { }
    }

    function clearPlayerNameTags() {
        playerNameTags.forEach(entry => destroyNameTag(entry));
        playerNameTags.clear();
    }

    function updatePlayerNameTags() {
        try {
            const vrrigs = GorillaParent.field("vrrigs").value;
            if (!vrrigs || vrrigs.handle.isNull()) return;
            const count = vrrigs.method("get_Count").invoke();
            const font = getTmpFont();
            const wanted = new Set<string>();
            for (let i = 0; i < count; i++) {
                try {
                    const rig = vrrigs.method("get_Item").invoke(i);
                    if (!rig || rig.handle.isNull() || playerIsLocal(rig)) continue;
                    const info = getRigInfo(rig);
                    if (!info.name) continue;
                    const key = info.id || info.name;
                    wanted.add(key);
                    let entry = playerNameTags.get(key);
                    let valid = false;
                    if (entry && entry.tag && !entry.tag.handle.isNull()) {
                        try {
                            const checkObject = entry.tag.method("get_gameObject").invoke();
                            if (checkObject && !checkObject.handle.isNull()) {
                                const checkTransform = getTransform(checkObject);
                                if (checkTransform && !checkTransform.handle.isNull()) valid = true;
                            }
                        } catch { valid = false; }
                    }
                    if (!valid) {
                        destroyNameTag(entry);
                        const tagObject = GameObject.new("HogNameTag");
                        const tag = addComponent(tagObject, TextMeshPro);
                        if (font) {
                            try { tag.method("set_font").invoke(font); } catch { }
                        }
                        try { tag.method("set_fontSize").invoke(4.8); } catch { }
                        try { tag.method("set_alignment").invoke(514); } catch { }
                        try { tag.method("set_color").invoke(textColor); } catch { }
                        try { tag.method("set_richText").invoke(false); } catch { }
                        getTransform(tagObject).method("set_localScale").invoke([0.25, 0.25, 0.25]);
                        entry = { tag: tag, text: "" };
                        playerNameTags.set(key, entry);
                    }
                    if (entry.text != info.name) {
                        entry.tag.method("set_text").invoke(Il2Cpp.string(info.name));
                        entry.text = info.name;
                    }
                    let anchorPos = getTransform(rig).method("get_position").invoke();
                    try {
                        const headMesh = rig.field("headMesh").value;
                        if (headMesh && !headMesh.handle.isNull()) {
                            anchorPos = getTransform(headMesh).method("get_position").invoke();
                        }
                    } catch { }
                    let scaleFactor = 1.0;
                    try {
                        let value = null;
                        try { value = rig.method("get_scaleFactor").invoke(); } catch { value = rig.field("scaleFactor").value; }
                        if (typeof value == "number" && value > 0.05 && value < 20) scaleFactor = value;
                    } catch { }
                    const tagPosition = Vector3.method("op_Addition", 2).invoke(anchorPos, [0, 0.35 * scaleFactor, 0]);
                    const tagTransform = getTransform(entry.tag.method("get_gameObject").invoke());
                    tagTransform.method("set_position").invoke(tagPosition);
                    tagTransform.method("set_localScale").invoke([0.25 * scaleFactor, 0.25 * scaleFactor, 0.25 * scaleFactor]);
                    try {
                        const localHead = getTransform(headCollider).method("get_position").invoke();
                        const direction = Vector3.method("op_Subtraction", 2).invoke(localHead, tagPosition);
                        const rotation = Quaternion.method("LookRotation", 1).invoke(direction);
                        tagTransform.method("set_rotation").invoke(Quaternion.method("op_Multiply", 2).invoke(rotation, Quaternion.method("Euler").invoke(0, 180, 0)));
                    } catch { }
                } catch (error) {
                    console.error("Player Names error:", error);
                }
            }
            playerNameTags.forEach((entry, key) => {
                if (!wanted.has(key)) {
                    destroyNameTag(entry);
                    playerNameTags.delete(key);
                }
            });
        } catch (error) {
            console.error("Player Names error:", error);
        }
    }

    interface ButtonInfoConfig {
        buttonText: string;
        method?: () => void;
        enableMethod?: () => void;
        disableMethod?: () => void;
        isTogglable?: boolean;
        toolTip?: string;
        enabled?: boolean;
    }

    class ButtonInfo {
        buttonText: string;
        method?: () => void;
        enableMethod?: () => void;
        disableMethod?: () => void;
        isTogglable: boolean;
        toolTip?: string;
        enabled: boolean;

        constructor(config: ButtonInfoConfig) {
            this.buttonText = config.buttonText;
            this.method = config.method;
            this.enableMethod = config.enableMethod;
            this.disableMethod = config.disableMethod;
            this.isTogglable = config.isTogglable ?? true;
            this.toolTip = config.toolTip ?? null;
            this.enabled = config.enabled ?? false;
        }
    }

    const categoryTitles: string[] = [
        "Main", "Hidden", "Settings", "Movement", "Fun", "Advantage", "Rig", "Misc", "Visual", "Overpowered", "Safety", "Favorites", "Enabled", "Detector", "Loadouts", "Common Mods"
    ];
    let currentCategory = 0;
    let currentPage = 0;

    const buttons: ButtonInfo[][] = [
        [ // Main [0]
            new ButtonInfo({
                buttonText: "Common Mods",
                method: () => { currentCategory = 15; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the most used mods category."
            }),
            new ButtonInfo({
                buttonText: "Movement Mods",
                method: () => { currentCategory = 3; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the movement category."
            }),
            new ButtonInfo({
                buttonText: "Fun Mods",
                method: () => { currentCategory = 4; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the fun category."
            }),
            new ButtonInfo({
                buttonText: "Advantage Mods",
                method: () => { currentCategory = 5; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the advantage category."
            }),
            new ButtonInfo({
                buttonText: "Rig Mods",
                method: () => { currentCategory = 6; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the rig category."
            }),
            new ButtonInfo({
                buttonText: "Misc Mods",
                method: () => { currentCategory = 7; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the misc category."
            }),
            new ButtonInfo({
                buttonText: "Visual Mods",
                method: () => { currentCategory = 8; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the visual category."
            }),
            new ButtonInfo({
                buttonText: "Overpowered Mods",
                method: () => { currentCategory = 9; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the op category."
            }),
            new ButtonInfo({
                buttonText: "Safety Mods",
                method: () => { currentCategory = 10; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the safety category."
            }),
            new ButtonInfo({
                buttonText: "Favorite Mods",
                method: () => { currentCategory = 11; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens your favorite mods."
            }),
            new ButtonInfo({
                buttonText: "Enabled Mods",
                method: () => { currentCategory = 12; currentPage = 0; loadEnabled() },
                isTogglable: false,
                toolTip: "Opens your enabled mods."
            }),
            new ButtonInfo({
                buttonText: "Loadouts",
                method: () => { currentCategory = 14; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the preset loadouts category."
            }),
            new ButtonInfo({
                buttonText: "Mod Detector",
                method: () => { currentCategory = 13; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the mod detector category."
            }),
            new ButtonInfo({
                buttonText: "Settings",
                method: () => { currentCategory = 2; currentPage = 0 },
                isTogglable: false,
                toolTip: "Opens the settings category."
            }),
        ],

        [ // Hidden [1]
            new ButtonInfo({
                buttonText: "Disconnect",
                method: () => NetworkSystem.method("ReturnToSinglePlayer").invoke(),
                isTogglable: false,
                toolTip: "Disconnects you from the room."
            }),
            new ButtonInfo({
                buttonText: "PreviousPage",
                method: () => {
                    const lastPage = Math.ceil(buttons[currentCategory].length / 8) - 1;

                    currentPage--;
                    if (currentPage < 0)
                        currentPage = lastPage;
                },
                isTogglable: false
            }),
            new ButtonInfo({
                buttonText: "NextPage",
                method: () => {
                    const lastPage = Math.ceil(buttons[currentCategory].length / 8) - 1;

                    currentPage++;
                    currentPage %= lastPage + 1;
                },
                isTogglable: false
            }),
            new ButtonInfo({
                buttonText: "GlobalReturn",
                method: () => {
                    currentCategory = 0;
                    currentPage = 0;
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            })
        ],

        [ // Settings [2]
            new ButtonInfo({
                buttonText: "Exit Settings",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Change Menu Theme",
                method: () => {
                    themeIndex++;
                    themeIndex %= 11;

                    switch (themeIndex) {
                        case 0:
                            bgColor = [1.0, 0.4, 0.65, 1.0];
                            textColor = [1.0, 0.96, 0.98, 1.0];

                            buttonColor = [0.82, 0.22, 0.52, 1.0];
                            buttonPressedColor = [0.5, 0.08, 0.32, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 1:
                            bgColor = [1.0, 0.0, 0.0, 1.0];
                            textColor = [1.0, 1.0, 1.0, 1.0];

                            buttonColor = [0.0, 0.0, 0.0, 1.0];
                            buttonPressedColor = [1.0, 0.0, 0.0, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 2:
                            bgColor = [0.0, 1.0, 0.0, 1.0];
                            textColor = [1.0, 1.0, 1.0, 1.0];

                            buttonColor = [0.0, 0.0, 0.0, 1.0];
                            buttonPressedColor = [0.0, 1.0, 0.0, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 3:
                            bgColor = [0.0, 0.0, 1.0, 1.0];
                            textColor = [1.0, 1.0, 1.0, 1.0];

                            buttonColor = [0.0, 0.0, 0.0, 1.0];
                            buttonPressedColor = [0.0, 0.0, 1.0, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 4:
                            bgColor = [0.5, 0.0, 0.5, 1.0];
                            textColor = [1.0, 0.9, 1.0, 1.0];

                            buttonColor = [0.25, 0.0, 0.25, 1.0];
                            buttonPressedColor = [0.7, 0.0, 0.7, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 5:
                            bgColor = [0.0, 0.7, 0.7, 1.0];
                            textColor = [1.0, 0.2, 0.8, 1.0];

                            buttonColor = [0.0, 0.3, 0.3, 1.0];
                            buttonPressedColor = [1.0, 0.0, 0.7, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 6:
                            bgColor = [0.9, 0.7, 0.1, 1.0];
                            textColor = [0.0, 0.0, 0.0, 1.0];

                            buttonColor = [0.2, 0.2, 0.2, 1.0];
                            buttonPressedColor = [1.0, 0.84, 0.0, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 7:
                            bgColor = [0.7, 0.9, 1.0, 1.0];
                            textColor = [0.1, 0.2, 0.4, 1.0];

                            buttonColor = [0.5, 0.7, 0.9, 1.0];
                            buttonPressedColor = [0.2, 0.4, 0.8, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 8:
                            bgColor = [0.6, 0.0, 0.0, 1.0];
                            textColor = [1.0, 0.7, 0.2, 1.0];

                            buttonColor = [0.2, 0.0, 0.0, 1.0];
                            buttonPressedColor = [1.0, 0.3, 0.0, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 9:
                            bgColor = [0.05, 0.05, 0.1, 1.0];
                            textColor = [0.6, 0.8, 1.0, 1.0];

                            buttonColor = [0.1, 0.1, 0.2, 1.0];
                            buttonPressedColor = [0.4, 0.6, 1.0, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                        case 10:
                            bgColor = [0.125, 0.125, 0.125, 1.0];
                            textColor = [1.0, 1.0, 0.9, 1.0];

                            buttonColor = [0.111, 0.111, 0.222, 1.0];
                            buttonPressedColor = [0.111, 0.111, 0.67, 1.0];
                            boardMaterial.method("set_color").invoke(bgColor);
                            break;
                    }
                },
                isTogglable: false,
                toolTip: "Changes the theme of the menu."
            }),
            new ButtonInfo({
                buttonText: "Change Button Sound",
                method: () => {
                    buttonIndex++;
                    buttonIndex %= 5;

                    switch (buttonIndex) {
                        case 0:
                            buttonSound = 8;
                            break;
                        case 1:
                            buttonSound = 66;
                            break;
                        case 2:
                            buttonSound = 67;
                            break;
                        case 3:
                            buttonSound = 84;
                            break;
                        case 4:
                            buttonSound = 106;
                            break;
                        case 5:
                            buttonSound = 189;
                            break;
                    }
                },
                isTogglable: false,
                toolTip: "Changes the button sound."
            }),
            new ButtonInfo({
                buttonText: "Change Favorite Color",
                method: () => {
                    favoriteColor++;
                    favoriteColor %= 4;
                },
                isTogglable: false,
                toolTip: "Changes the text color of favorite mods."
            }),
            new ButtonInfo({
                buttonText: "Change Menu Scale",
                method: () => {
                    menuscale += 0.1;
                    if (menuscale > 1.5) {
                        menuscale = 0.3;
                    }
                },
                isTogglable: false,
                toolTip: "Changes the button sound."
            }),
            new ButtonInfo({
                buttonText: "Freeze Player in Menu",
                enabled: true,
                method: () => {
                    if (menu != null) {
                        if (closePosition == null) {
                            closePosition = getTransform(rigidbody).method("get_position").invoke();
                        }
                        else {
                            getTransform(rigidbody).method("set_position").invoke(closePosition);
                            rigidbody.method("set_velocity").invoke(zeroVector);
                        }
                    } else {
                        closePosition = null;
                    }
                },
                toolTip: "Freezes your character while in the menu."
            }),
            new ButtonInfo({
                buttonText: "Button Notifications",
                enabled: true,
                method: () => buttonNotifications = true,
                disableMethod: () => buttonNotifications = false,
                toolTip: "Shows notifications when clicking menu buttons, may cause lag."
            }),
            new ButtonInfo({
                buttonText: "Enabled Recent",
                method: () => enabledRecent = true,
                disableMethod: () => enabledRecent = false,
                toolTip: "Shows recently disabled mods in enabled mods."
            }),
            new ButtonInfo({
                buttonText: "Right Hand",
                method: () => righthand = true,
                disableMethod: () => righthand = false,
                toolTip: "Lets you switch menu hand."
            }),
            new ButtonInfo({
                buttonText: "Lerp Menu",
                method: () => LerpMenu = true,
                disableMethod: () => LerpMenu = false,
                toolTip: "Makes the menu Lerped."
            }),
            new ButtonInfo({
                buttonText: "High Punch Power",
                enableMethod: () => highPunchPower = true,
                disableMethod: () => highPunchPower = false,
                toolTip: "Makes punch mod more powerful."
            }),
            new ButtonInfo({
                buttonText: "ESP Collisions",
                enableMethod: () => {
                    for (let line of linePool) {
                        Destroy(line.method("get_gameObject").invoke());
                    }
                    linePool = [];
                    espCollide = true
                },
                disableMethod: () => {
                    for (let line of linePool) {
                        Destroy(line.method("get_gameObject").invoke());
                    }
                    linePool = [];
                    espCollide = false
                },
                toolTip: "Makes ESP have collisions."
            }),
        ],

        [ // Movement Mods [3]
            new ButtonInfo({
                buttonText: "Exit Movement Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),

            new ButtonInfo({
                buttonText: "Platforms",
                method: () => {
                    if (leftGrab) {
                        if (leftPlatform == null) {
                            const handTransform = leftHandTransform;
                            leftPlatform = createObject(handTransform.method("get_position").invoke(), handTransform.method("get_rotation").invoke(), [0.025, 0.15, 0.2], 3, bgColor);
                        }
                    } else {
                        if (leftPlatform != null) {
                            Destroy(leftPlatform);
                            leftPlatform = null;
                        }
                    }

                    if (rightGrab) {
                        if (rightPlatform == null) {
                            const handTransform = rightHandTransform;
                            rightPlatform = createObject(handTransform.method("get_position").invoke(), handTransform.method("get_rotation").invoke(), [0.025, 0.15, 0.2], 3, bgColor);
                        }
                    } else {
                        if (rightPlatform != null) {
                            Destroy(rightPlatform);
                            rightPlatform = null;
                        }
                    }
                },
                toolTip: "Spawns platforms when pressing grip."
            }),

            new ButtonInfo({
                buttonText: "Trigger Platforms",
                method: () => {
                    if (leftTrigger) {
                        if (leftPlatform == null) {
                            const handTransform = leftHandTransform;
                            leftPlatform = createObject(handTransform.method("get_position").invoke(), handTransform.method("get_rotation").invoke(), [0.025, 0.15, 0.2], 3, bgColor);
                        }
                    } else {
                        if (leftPlatform != null) {
                            Destroy(leftPlatform);
                            leftPlatform = null;
                        }
                    }

                    if (rightTrigger) {
                        if (rightPlatform == null) {
                            const handTransform = rightHandTransform;
                            rightPlatform = createObject(handTransform.method("get_position").invoke(), handTransform.method("get_rotation").invoke(), [0.025, 0.15, 0.2], 3, bgColor);
                        }
                    } else {
                        if (rightPlatform != null) {
                            Destroy(rightPlatform);
                            rightPlatform = null;
                        }
                    }
                },
                toolTip: "Spawns platforms when pressing trigger."
            }),

            new ButtonInfo({
                buttonText: "Frozone",
                method: () => {
                    if (leftGrab) {
                        if (leftPlatform == null) {
                            const handTransform = leftHandTransform;
                            leftPlatform = createObject(handTransform.method("get_position").invoke(), handTransform.method("get_rotation").invoke(), [0.025, 0.15, 0.2], 3, bgColor);
                            addComponent(leftPlatform, GorillaSurfaceOverride).field("overrideIndex").value = 61;
                        }
                    } else {
                        if (leftPlatform != null) {
                            Destroy(leftPlatform);
                            leftPlatform = null;
                        }
                    }

                    if (rightGrab) {
                        if (rightPlatform == null) {
                            const handTransform = rightHandTransform;
                            rightPlatform = createObject(handTransform.method("get_position").invoke(), handTransform.method("get_rotation").invoke(), [0.025, 0.15, 0.2], 3, bgColor);
                            addComponent(rightPlatform, GorillaSurfaceOverride).field("overrideIndex").value = 61;
                        }
                    } else {
                        if (rightPlatform != null) {
                            Destroy(rightPlatform);
                            rightPlatform = null;
                        }
                    }
                },
                toolTip: "Spawns slippy platforms when pressing grip."
            }),

            new ButtonInfo({
                buttonText: "Fly",
                method: () => {
                    if (rightPrimary) {
                        rigidbody.method("set_velocity").invoke(Vector3.field("zeroVector").value);

                        const transform = getTransform(GorillaTagger);
                        let forward = getTransform(headCollider).method("get_forward").invoke();

                        let position = transform.method("get_position").invoke();
                        forward = Vector3.method("op_Multiply", 2).invoke(forward, 25.0 * deltaTime);

                        position = Vector3.method("op_Addition", 2).invoke(position, forward);

                        transform.method("set_position").invoke(position);
                    }
                },
                toolTip: "Lets you fly around while holding A."
            }),

            new ButtonInfo({
                buttonText: "Trigger Fly",
                method: () => {
                    if (rightTrigger) {
                        rigidbody.method("set_velocity").invoke(Vector3.field("zeroVector").value);

                        const transform = getTransform(GorillaTagger);
                        let forward = getTransform(headCollider).method("get_forward").invoke();

                        let position = transform.method("get_position").invoke();
                        forward = Vector3.method("op_Multiply", 2).invoke(forward, 25.0 * deltaTime);

                        position = Vector3.method("op_Addition", 2).invoke(position, forward);

                        transform.method("set_position").invoke(position);
                    }
                },
                toolTip: "Lets you fly around while holding trigger."
            }),

            new ButtonInfo({
                buttonText: "Hand Fly",
                method: () => {
                    if (rightPrimary) {
                        const mulQV = Quaternion.methods.find(m =>
                            m.name === "op_Multiply" &&
                            m.parameterCount === 2 &&
                            m.parameters[1].type.name.endsWith("Vector3")
                        ); // chatgpt no orhweer way to find this

                        rigidbody.method("set_velocity").invoke(Vector3.field("zeroVector").value);

                        const transform = getTransform(GorillaTagger);
                        const vrot = Quaternion.method("op_Multiply", 2).invoke(rightHandTransform.method("get_rotation").invoke(), GTPlayer.field("rightHand").field("handRotOffset").value);
                        const vfor = Vector3.method("get_forward").invoke();
                        let forward = mulQV.invoke(vrot, vfor);

                        let position = transform.method("get_position").invoke();
                        forward = Vector3.method("op_Multiply", 2).invoke(forward, 25.0 * deltaTime);

                        position = Vector3.method("op_Addition", 2).invoke(position, forward);

                        transform.method("set_position").invoke(position);
                    }
                },
                toolTip: "Lets you fly around with your hand while holding A."
            }),

            new ButtonInfo({
                buttonText: "Slow Time",
                method: () => {
                    const speed = -0.15;
                    let disp = Vector3.method("op_Addition", 2).invoke(rigidbody.method("get_linearVelocity").invoke(), Physics.method("get_gravity").invoke());
                    disp = Vector3.method("op_Multiply", 2).invoke(disp, Time.method("get_fixedDeltaTime").invoke() * speed);
                    rigidbody.method("MovePosition").invoke(Vector3.method("op_Addition", 2).invoke(rigidbody.method("get_position").invoke(), disp))
                },
                toolTip: "Slows down physics."
            }),

            new ButtonInfo({
                buttonText: "Quick Time",
                method: () => {
                    const speed = 0.15;
                    let disp = Vector3.method("op_Addition", 2).invoke(rigidbody.method("get_linearVelocity").invoke(), Physics.method("get_gravity").invoke());
                    disp = Vector3.method("op_Multiply", 2).invoke(disp, Time.method("get_fixedDeltaTime").invoke() * speed);
                    rigidbody.method("MovePosition").invoke(Vector3.method("op_Addition", 2).invoke(rigidbody.method("get_position").invoke(), disp))
                },
                toolTip: "Speeds up physics."
            }),

            new ButtonInfo({
                buttonText: "Up And Down",
                method: () => {
                    if (rightTrigger && rightGrab) {
                        rigidbody.method("set_velocity").invoke(Vector3.field("zeroVector").value);
                    }
                    if (rightTrigger && !rightGrab) {
                        rigidbody.method("AddForce").invoke(Vector3.field("upVector").value, 175 * deltaTime);
                    }
                    if (!rightTrigger && rightGrab) {
                        rigidbody.method("AddForce").invoke(Vector3.field("downVector").value, 175 * deltaTime);
                    }
                },
                toolTip: "Makes you go up when holding trigger, and down when holding grip."
            }),

            new ButtonInfo({
                buttonText: "Size Changer",
                disableMethod: () => {
                    GTPlayer.field("nativeScale").value = 1;
                    getTransform(LocalRig).method("set_localScale").invoke(Vector3.field("one").value.method("op_Multiply").invoke(LocalRig.field("NativeScale").value));
                },
                method: () => {
                    if (rightTrigger) {
                        GTPlayer.field("nativeScale").value += 0.01;
                        getTransform(LocalRig).method("set_localScale").invoke(Vector3.field("one").value.method("op_Multiply").invoke(LocalRig.field("NativeScale").value));
                    }
                    if (leftTrigger) {
                        GTPlayer.field("nativeScale").value -= 0.01;
                        getTransform(LocalRig).method("set_localScale").invoke(Vector3.field("one").value.method("op_Multiply").invoke(LocalRig.field("NativeScale").value));
                    }
                },
                toolTip: "Makes you able to change size with triggers."
            }),

            new ButtonInfo({
                buttonText: "Checkpoint",
                disableMethod: () => {
                    if (checkpoint != null) {
                        Destroy(checkpoint);
                        checkpoint = null;
                    }
                },
                method: () => {
                    if (rightGrab && !rightPrimary) {
                        if (checkpoint == null) {
                            const handTransform = rightHandTransform;
                            checkpoint = createObject(handTransform.method("get_position").invoke(), identityQuaternion, [0.2, 0.2, 0.2], 3, bgColor);
                            Destroy(getComponent(checkpoint, BoxCollider));
                        } else {
                            const handTransform = rightHandTransform;
                            checkpoint.method("get_transform").invoke().method("set_position").invoke(handTransform.method("get_position").invoke())
                        }
                    }
                    if (rightPrimary) {
                        if (checkpoint != null) {
                            teleportPlayer(checkpoint.method("get_transform").invoke().method("get_position").invoke())
                            rigidbody.method("set_velocity").invoke(zeroVector);
                        }
                    }
                },
                toolTip: "Place a checkpoint with grip and teleport to it with A."
            }),

            new ButtonInfo({
                buttonText: "Rewind",
                disableMethod: () => {
                    positions = [];
                },
                method: () => {
                    if (rightTrigger) {
                        const pos = positions[positions.length - 1];

                        teleportPlayer(pos[0]);
                        leftHandTransform.method("set_position").invoke(pos[1]);
                        rightHandTransform.method("set_position").invoke(pos[2]);
                        leftHandTransform.method("set_rotation").invoke(pos[3]);
                        rightHandTransform.method("set_rotation").invoke(pos[4]);
                        rigidbody.method("set_linearVelocity").invoke(pos[5]);

                        positions.pop();
                    } else {
                        positions.push([
                            bodyCollider.method("get_transform").invoke().method("get_position").invoke(),

                            leftHandTransform.method("get_position").invoke(),
                            rightHandTransform.method("get_position").invoke(),
                            
                            leftHandTransform.method("get_rotation").invoke(),
                            rightHandTransform.method("get_rotation").invoke(),

                            rigidbody.method("get_linearVelocity").invoke()
                        ]);
                        if (positions.length > 8640) {
                            positions.shift();
                        }
                    }
                },
                toolTip: "Brings you back in time when holding trigger."
            }),

            new ButtonInfo({
                buttonText: "No Tag Freeze",
                method: () => GTPlayer.field("disableMovement").value = false,
                toolTip: "Disables tag freeze on your character.",
            }),

            new ButtonInfo({
                buttonText: "Low Gravity",
                method: () => {
                    const force = Vector3.method("op_Multiply", 2).invoke(Vector3.field("upVector").value, (deltaTime * (6.66 / deltaTime)));
                    rigidbody.method("AddForce", 2).invoke(force, 5);
                },
                toolTip: "Makes gravity lower on your character."
            }),

            new ButtonInfo({
                buttonText: "Zero Gravity",
                method: () => {
                    const force = Vector3.method("op_Multiply", 2).invoke(Vector3.field("upVector").value, (deltaTime * (9.81 / deltaTime)));
                    rigidbody.method("AddForce", 2).invoke(force, 5);
                },
                toolTip: "Makes gravity lower on your character."
            }),

            new ButtonInfo({
                buttonText: "High Gravity",
                method: () => {
                    const force = Vector3.method("op_Multiply", 2).invoke(Vector3.field("downVector").value, (deltaTime * (7.77 / deltaTime)));
                    rigidbody.method("AddForce", 2).invoke(force, 5);
                },
                toolTip: "Makes gravity higher on your character."
            }),

            new ButtonInfo({
                buttonText: "Weak Wall Walk",
                method: () => {
                    if (GTPlayer.method("IsHandTouching").invoke(true) || GTPlayer.method("IsHandTouching").invoke(false)) {
                        const ray = GTPlayer.field("lastHitInfoHand").value;
                        walkPos = ray.method("get_point").invoke();
                        walkNormal = ray.method("get_normal").invoke();
                    }
                    if (walkPos != Vector3.field("zeroVector").value && rightGrab) {
                        const force = Vector3.method("op_Multiply", 2).invoke(walkNormal, -5);
                        rigidbody.method("AddForce").invoke(force, 5);
                        const zeroForce = Vector3.method("op_Multiply", 2).invoke(Vector3.field("upVector").value, (deltaTime * (9.81 / deltaTime)));
                        rigidbody.method("AddForce", 2).invoke(zeroForce, 5);
                    }
                },
                toolTip: "Makes you get brought towards any wall you touch when holding grip, but weaker."
            }),

            new ButtonInfo({
                buttonText: "Wall Walk",
                method: () => {
                    if (GTPlayer.method("IsHandTouching").invoke(true) || GTPlayer.method("IsHandTouching").invoke(false)) {
                        const ray = GTPlayer.field("lastHitInfoHand").value;
                        walkPos = ray.method("get_point").invoke();
                        walkNormal = ray.method("get_normal").invoke();
                    }
                    if (walkPos != Vector3.field("zeroVector").value && rightGrab) {
                        const force = Vector3.method("op_Multiply", 2).invoke(walkNormal, -9.81);
                        rigidbody.method("AddForce").invoke(force, 5);
                        const zeroForce = Vector3.method("op_Multiply", 2).invoke(Vector3.field("upVector").value, (deltaTime * (9.81 / deltaTime)));
                        rigidbody.method("AddForce", 2).invoke(zeroForce, 5);
                    }
                },
                toolTip: "Makes you get brought towards any wall you touch when holding grip."
            }),

            new ButtonInfo({
                buttonText: "Teleport Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const gunPointer = gunData.gunPointer;

                        if (rightTrigger && !perviousTeleportKey) {
                            teleportPlayer(getTransform(gunPointer).method("get_position").invoke())
                            rigidbody.method("set_velocity").invoke(zeroVector);
                        }

                        perviousTeleportKey = rightTrigger;
                    }
                },
                toolTip: "Teleports you to wherever your hand desires."
            }),

            new ButtonInfo({
                buttonText: "Airstrike Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const gunPointer = gunData.gunPointer;

                        if (rightTrigger && !perviousTeleportKey) {
                            teleportPlayer(Vector3.method("op_Addition", 2).invoke([0, 30, 0], getTransform(gunPointer).method("get_position").invoke()))
                            rigidbody.method("set_velocity").invoke(zeroVector);
                        }

                        perviousTeleportKey = rightTrigger;
                    }
                },
                toolTip: "Teleports you to wherever your hand desires, except farther up, then launches you back down."
            }),

            new ButtonInfo({
                buttonText: "Airstrike Random",
                method: () => {
                    const vrrigs = GorillaParent.field("vrrigs").value;
                    const vrrigtotal = vrrigs.method("get_Count").invoke();
                    const playerRig = vrrigs.method("get_Item").invoke(Math.floor(Math.random() * vrrigtotal));
                    teleportPlayer(Vector3.method("op_Addition", 2).invoke([0, 30, 0], getTransform(playerRig).method("get_position").invoke()));
                    rigidbody.method("set_velocity").invoke(zeroVector);
                },
                isTogglable: false,
                toolTip: "Teleports you to a random player, except farther up, then launches you back down."
            }),

            new ButtonInfo({
                buttonText: "Teleport To Random",
                method: () => {
                    const vrrigs = GorillaParent.field("vrrigs").value;
                    const vrrigtotal = vrrigs.method("get_Count").invoke();
                    const playerRig = vrrigs.method("get_Item").invoke(Math.floor(Math.random() * vrrigtotal));
                    teleportPlayer(getTransform(playerRig).method("get_position").invoke());
                    rigidbody.method("set_velocity").invoke(zeroVector);
                },
                isTogglable: false,
                toolTip: "Teleports you to a random player."
            }),

            new ButtonInfo({
                buttonText: "Dash",
                method: () => {
                    if (rightPrimary && !previousDash) {
                        const leftRightVector = getTransform(headCollider).method("get_forward").invoke();
                        const leftForce = Vector3.method("op_Multiply", 2).invoke(leftRightVector, 10.0);
                        rigidbody.method("AddForce", 2).invoke(leftForce, 2);
                    }
                    previousDash = rightPrimary;
                },
                toolTip: "Flings your character forwards when pressing A."
            }),

            new ButtonInfo({
                buttonText: "Iron Man",
                method: () => {
                    if (leftPrimary) {
                        const leftRightVector = leftHandTransform.method("get_right").invoke();
                        const leftForce = Vector3.method("op_Multiply", 2).invoke(leftRightVector, -15.0 * deltaTime);
                        rigidbody.method("AddForce", 2).invoke(leftForce, 2);
                    }
                    if (rightPrimary) {
                        const leftRightVector = rightHandTransform.method("get_right").invoke();
                        const leftForce = Vector3.method("op_Multiply", 2).invoke(leftRightVector, 15.0 * deltaTime);
                        rigidbody.method("AddForce", 2).invoke(leftForce, 2);
                    }
                },
                toolTip: "Turns you into iron man. Use A and X to fly."
            }),

            new ButtonInfo({
                buttonText: "Noclip",
                method: () => {
                    if (rightTrigger && !previousNoclipKey) {
                        toggleColliders(false);
                    }

                    if (!rightTrigger && previousNoclipKey) {
                        toggleColliders(true);
                    }

                    previousNoclipKey = rightTrigger;
                },
                toolTip: "Lets you clip through objects while holding right trigger."
            }),

            new ButtonInfo({
                buttonText: "Legit Long Arms",
                method: () => {
                    getTransform(GorillaTagger).method("set_localScale").invoke([1.08, 1.08, 1.08]);
                },
                disableMethod: () => {
                    getTransform(GorillaTagger).method("set_localScale").invoke(oneVector);
                },
                toolTip: "Gives you Slightly longer arms."
            }),

            new ButtonInfo({
                buttonText: "Long Arms",
                method: () => {
                    getTransform(GorillaTagger).method("set_localScale").invoke([1.25, 1.25, 1.25]);
                },
                disableMethod: () => {
                    getTransform(GorillaTagger).method("set_localScale").invoke(oneVector);
                },
                toolTip: "Gives you longer arms."
            }),

            new ButtonInfo({
                buttonText: "Long Arms 5'10\"",
                method: () => {
                    getTransform(GorillaTagger).method("set_localScale").invoke([1.18, 1.18, 1.18]);
                },
                disableMethod: () => {
                    getTransform(GorillaTagger).method("set_localScale").invoke(oneVector);
                },
                toolTip: "Long arms fitted to 5'9 to 5'10. Arms fully stretch without floating."
            }),

            new ButtonInfo({
                buttonText: "Speed: Low",
                enableMethod: () => applySpeed("Speed: Low", 7.5, 1.15),
                method: () => enforceSpeed("Speed: Low"),
                disableMethod: () => resetSpeed("Speed: Low"),
                toolTip: "Slight speed boost."
            }),
            new ButtonInfo({
                buttonText: "Speed: Medium",
                enableMethod: () => applySpeed("Speed: Medium", 9.0, 1.5),
                method: () => enforceSpeed("Speed: Medium"),
                disableMethod: () => resetSpeed("Speed: Medium"),
                toolTip: "Medium speed boost."
            }),
            new ButtonInfo({
                buttonText: "Speed: High",
                enableMethod: () => applySpeed("Speed: High", 11.0, 1.85),
                method: () => enforceSpeed("Speed: High"),
                disableMethod: () => resetSpeed("Speed: High"),
                toolTip: "Fast speed boost."
            }),
            new ButtonInfo({
                buttonText: "Speed: Insane",
                enableMethod: () => applySpeed("Speed: Insane", 14.0, 2.2),
                method: () => enforceSpeed("Speed: Insane"),
                disableMethod: () => resetSpeed("Speed: Insane"),
                toolTip: "Very fast speed boost. Very blatant."
            }),

            new ButtonInfo({
                buttonText: "Slide Control",
                enableMethod: () => {
                    oldSlide = GTPlayer.field("slideControl").value;
                    GTPlayer.field("slideControl").value = 1;
                },
                disableMethod: () => GTPlayer.field("slideControl").value = oldSlide,
                toolTip: "Lets you control yourself on ice perfectly."
            }),

            new ButtonInfo({
                buttonText: "Predictions",
                enableMethod: () => {
                    lvT = createObject(zeroVector, identityQuaternion, zeroVector, 0, [0.0, 0.0, 0.0, 0.0]);
                    Destroy(getComponent(lvT, BoxCollider))
                    addComponent(lvT, GorillaVelocityTracker);

                    rvT = createObject(zeroVector, identityQuaternion, zeroVector, 0, [0.0, 0.0, 0.0, 0.0]);
                    Destroy(getComponent(rvT, BoxCollider))
                    addComponent(rvT, GorillaVelocityTracker);
                },
                method: () => {
                    let predCount = 0.02;

                    getTransform(lvT).method("set_position").invoke(Vector3.method("op_Subtraction", 2).invoke(getTransform(headCollider).method("get_position").invoke(), leftHandTransform.method("get_position").invoke()));
                    getTransform(rvT).method("set_position").invoke(Vector3.method("op_Subtraction", 2).invoke(getTransform(headCollider).method("get_position").invoke(), rightHandTransform.method("get_position").invoke()));

                    let leftHandPosition = leftHandTransform.method("get_position").invoke();
                    let rightHandPosition = rightHandTransform.method("get_position").invoke();

                    let leftHandVelocity = getComponent(lvT, GorillaVelocityTracker).method("GetAverageVelocity").invoke(true, 0.0, false);
                    let rightHandVelocity = getComponent(rvT, GorillaVelocityTracker).method("GetAverageVelocity").invoke(true, 0.0, false);

                    leftHandVelocity = Vector3.method("op_Multiply", 2).invoke(leftHandVelocity, predCount);
                    rightHandVelocity = Vector3.method("op_Multiply", 2).invoke(rightHandVelocity, predCount);

                    leftHandPosition = Vector3.method("op_Subtraction", 2).invoke(leftHandPosition, leftHandVelocity);
                    rightHandPosition = Vector3.method("op_Subtraction", 2).invoke(rightHandPosition, rightHandVelocity);

                    leftHandTransform.method("set_position").invoke(leftHandPosition);
                    rightHandTransform.method("set_position").invoke(rightHandPosition);
                },
                disableMethod: () => {
                    Destroy(lvT);
                    Destroy(rvT);
                },
                toolTip: "Gives your controllers higher predictions."
            }),
        ],

        [ // Fun Mods [4]
            new ButtonInfo({
                buttonText: "Exit Fun Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Spawn Hoverboard",
                method: () => {
                    GTPlayer.method("SetHoverAllowed").invoke(true, true)
                    FreeHoverboardManager.method("SendDropBoardRPC").invoke(rightHandTransform.method("get_position").invoke(), identityQuaternion, zeroVector, zeroVector, bgColor);
                },
                isTogglable: false,
                toolTip: "Spawns you in a hoverboard."
            }),
            new ButtonInfo({
                buttonText: "Become Goldentrophy",
                method: () => {
                    setPlayerName("goldentrophy");
                    setPlayerColor([1.0, 0.5, 0.0]);
                },
                isTogglable: false,
                toolTip: "Turns you into goldentrophy."
            }),
            new ButtonInfo({
                buttonText: "Water Splash Hands",
                method: () => {
                    if (leftGrab && time > splashDelay) {
                        splashDelay = time + 0.1;
                        const objectArray = Il2Cpp.array(SystemObject, [leftHandTransform.method("get_position").invoke(), leftHandTransform.method("get_rotation").invoke(), 1.0, 0.5, true, false]);

                        const method = GorillaTagger.method("get_myVRRig").invoke().method("SendRPC", 3).overload(
                            "System.String",
                            "Photon.Pun.RpcTarget",
                            "System.Object[]");

                        method.invoke(Il2Cpp.string("RPC_PlaySplashEffect"), 0, objectArray);
                    }
                    if (rightGrab && time > splashDelay) {
                        splashDelay = time + 0.1;
                        const objectArray = Il2Cpp.array(SystemObject, [rightHandTransform.method("get_position").invoke(), rightHandTransform.method("get_rotation").invoke(), 1.0, 0.5, true, false]);

                        const method = GorillaTagger.method("get_myVRRig").invoke().method("SendRPC", 3).overload(
                            "System.String",
                            "Photon.Pun.RpcTarget",
                            "System.Object[]");

                        method.invoke(Il2Cpp.string("RPC_PlaySplashEffect"), 0, objectArray);
                    }
                },
                toolTip: "Splashes water on your hands when pressing your grips."
            }),
            new ButtonInfo({
                buttonText: "Get ID Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), VRRig);
                            if (gunTarget && !gunTarget.handle.isNull() && time > idGunDelay) {
                                if (!playerIsLocal(gunTarget)) {
                                    idGunDelay = time + 0.5;
                                    const id = gunTarget.method("get_Creator").invoke().method("get_UserId").invoke();
                                    sendNotification("ID: " + String(id));
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Logs the ID of whoever your hand desires."
            }),
            new ButtonInfo({
                buttonText: "Get Platform Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), VRRig);
                            if (gunTarget && !gunTarget.handle.isNull() && time > idGunDelay) {
                                if (!playerIsLocal(gunTarget)) {
                                    idGunDelay = time + 0.5;
                                    const player = gunTarget.method("get_Creator").invoke();
                                    const concat = String(gunTarget.field("concatStringOfCosmeticsAllowed").value);
                                    const isSteam = (concat.includes("S. FIRST LOGIN") || concat.includes("FIRST LOGIN")) && !concat.includes("LMAKT.");
                                    sendNotification(isSteam ? "PLATFORM: Steam" : "PLATFORM: Meta");
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Logs the platform of whoever your hand desires."
            }),
            new ButtonInfo({
                buttonText: "Punch Mod",
                method: () => {
                    // This is MORE optimized (BY A LOT) than the one in the steam menu.
                    const vrrigs = GorillaParent.field("vrrigs").value;
                    const vrrigtotal = vrrigs.method("get_Count").invoke();
                    let index = 0;
                    for (let i = 0; i < vrrigtotal; i++) {
                        const vrrig = vrrigs.method("get_Item").invoke(i);
                        index++;
                        let they = vrrig.field("rightHandTransform").value.method("get_position").invoke();
                        const notthem = getTransform(headCollider).method("get_position").invoke();
                        let distance = Vector3.method("Distance").invoke(they, notthem);
                        if (distance < 0.25) {
                            const vel = Vector3.method("op_Addition", 2).invoke(Vector3.method("op_Multiply").invoke(Vector3.method("Normalize").invoke(Vector3.method("op_Subtraction", 2).invoke(they, punchLastRight[index])), highPunchPower ? 10 : 5), rigidbody.method("get_velocity").invoke());
                            rigidbody.method("set_velocity").invoke(vel);
                        }
                        punchLastRight[index] = they;
                        they = vrrig.field("leftHandTransform").value.method("get_position").invoke();
                        distance = Vector3.method("Distance").invoke(they, notthem);
                        if (distance < 0.25) {
                            const vel = Vector3.method("op_Addition", 2).invoke(Vector3.method("op_Multiply").invoke(Vector3.method("Normalize").invoke(Vector3.method("op_Subtraction", 2).invoke(they, punchLastLeft[index])), highPunchPower ? 10 : 5), rigidbody.method("get_velocity").invoke());
                            rigidbody.method("set_velocity").invoke(vel);
                        }
                        punchLastLeft[index] = they;
                    }
                },
                toolTip: "Lets people punch you across the map."
            }),
            new ButtonInfo({
                buttonText: "Max Quest Score",
                method: () => {
                    LocalRig.method("SetQuestScore")?.invoke(999999)
                },
                isTogglable: false,
                toolTip: "Sets Your Quest Score To Max"
            }),
            new ButtonInfo({
                buttonText: "Max Ranked Level",
                method: () => {
                    LocalRig.method("SetRankedInfo", 4)?.invoke(4000.0, 7, 7, true);
                },
                isTogglable: false,
                toolTip: "Sets Your Ranked Level To Max"
            }),
            new ButtonInfo({
                buttonText: "Delete Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (ray && rightTrigger && time > deleteGunDelay) {
                            deleteGunDelay = time + 0.15;
                            removeWorldObject(ray.method("get_collider").invoke());
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Removes whatever you point at. Use Restore World to bring it back."
            }),
            new ButtonInfo({
                buttonText: "Restore World",
                method: () => restoreWorld(),
                isTogglable: false,
                toolTip: "Brings back every object removed by the Delete Gun."
            }),
            new ButtonInfo({
                buttonText: "All Cosmetics",
                enableMethod: () => unlockAllCosmetics(),
                method: () => { if (!allCosmeticsApplied && time > lastCosmeticsTry + 2) unlockAllCosmetics(); },
                disableMethod: () => resetAllCosmetics(),
                isTogglable: true,
                toolTip: "Unlocks all cosmetics on your client."
            }),
            new ButtonInfo({
                buttonText: "Teleport To Player",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;
                        if (ray && rightTrigger && time > teleportGunDelay) {
                            const gunTarget = getRigFromCollider(ray.method("get_collider").invoke());
                            if (gunTarget && !playerIsLocal(gunTarget)) {
                                teleportGunDelay = time + 0.5;
                                teleportPlayer(getTransform(gunTarget).method("get_position").invoke());
                                rigidbody.method("set_velocity").invoke(zeroVector);
                                sendNotification("Teleported to " + getRigInfo(gunTarget).name);
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Teleports you to whoever you shoot."
            }),
            new ButtonInfo({
                buttonText: "Copy Player",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;
                        if (ray && rightTrigger && time > copyPlayerDelay) {
                            const gunTarget = getRigFromCollider(ray.method("get_collider").invoke());
                            if (gunTarget && !playerIsLocal(gunTarget)) {
                                copyPlayerDelay = time + 0.5;
                                const info = getRigInfo(gunTarget);
                                if (info.name) setPlayerName(info.name);
                                try {
                                    const targetColor = gunTarget.field("playerColor").value;
                                    setPlayerColor([targetColor.field("r").value, targetColor.field("g").value, targetColor.field("b").value]);
                                } catch { }
                                sendNotification("Copied " + (info.name || "player"));
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Copies the name and color of whoever you shoot."
            }),
            new ButtonInfo({
                buttonText: "Tag Sound Spam",
                method: () => {
                    if (time > tagSpamDelay) {
                        tagSpamDelay = time + 0.15;
                        const count = getTagSoundCount();
                        if (count <= 0) return;
                        const soundIndex = tagSpamSoundIndex % count;
                        try {
                            LocalRig.method("PlayTagSoundLocal", 3).invoke(soundIndex, 0.5, false);
                        } catch { }
                    }
                },
                isTogglable: true,
                toolTip: "Spams the selected tag sound. Use Change Spam Sound to pick one."
            }),
            new ButtonInfo({
                buttonText: "Change Spam Sound",
                method: () => {
                    const count = getTagSoundCount();
                    if (count <= 0) {
                        sendNotification("Tag sounds not loaded yet");
                        return;
                    }
                    tagSpamSoundIndex = (tagSpamSoundIndex + 1) % count;
                    sendNotification("Spam sound: " + getTagSoundName(tagSpamSoundIndex) + " (" + (tagSpamSoundIndex + 1) + "/" + count + ")");
                },
                isTogglable: false,
                toolTip: "Cycles the Tag Sound Spam sound."
            }),
        ],

        [ // Advantage Mods [5]
            new ButtonInfo({
                buttonText: "Exit Advantage Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),

            new ButtonInfo({
                buttonText: "Hand Noclip",
                method: () => {
                    GTPlayer.field("leftHandHolding").value = true;
                    GTPlayer.field("rightHandHolding").value = true;
                },
                disableMethod: () => {
                    GTPlayer.field("leftHandHolding").value = false;
                    GTPlayer.field("rightHandHolding").value = false;
                },
                toolTip: "Disables hand collisions."
            }),

            new ButtonInfo({
                buttonText: "Tag Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), VRRig);
                            if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                                if (!playerIsLocal(gunTarget)) {
                                    tagGunDelay = time + 0.5;
                                    LocalRig.method("set_enabled").invoke(false);
                                    getTransform(LocalRig).method("set_position").invoke(getTransform(gunTarget).method("get_position").invoke());
                                    serialize();
                                    GameMode.method("ReportTag").invoke(gunTarget.method("get_Creator").invoke());
                                    LocalRig.method("set_enabled").invoke(true);
                                    sendAllOutgoing();
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Tags whoever your hand desires."
            }),

            new ButtonInfo({
                buttonText: "Tag All",
                isTogglable: false,
                method: () => {
                    const vrrigs = GorillaParent.field("vrrigs").value;
                    const vrrigtotal = vrrigs.method("get_Count").invoke();
                    for (let i = 0; i < vrrigtotal; i++) {
                        const playerRig = vrrigs.method("get_Item").invoke(i);
                        if (!playerIsLocal(playerRig)) {
                            LocalRig.method("set_enabled").invoke(false);
                            getTransform(LocalRig).method("set_position").invoke(getTransform(playerRig).method("get_position").invoke());
                            serialize();
                            GameMode.method("ReportTag").invoke(playerRig.method("get_Creator").invoke());
                            LocalRig.method("set_enabled").invoke(true);
                            sendAllOutgoing();
                        }
                    }
                },
                toolTip: "Tags everyone"
            }),

            new ButtonInfo({
                buttonText: "72 FPS",
                method: () => {
                    const targetDelta = 1 / 72;
                    const elapsed = Time.method("get_realtimeSinceStartup").invoke() - lastTime;
                    if (elapsed < targetDelta) {
                        const sleepMs = Math.floor((targetDelta - elapsed) * 1000);
                        if (sleepMs > 0)
                            Thread.method("Sleep").invoke(sleepMs);
                    }
                    lastTime = Time.method("get_realtimeSinceStartup").invoke();
                },
                isTogglable: true,
                toolTip: "Caps your FPS at 72 frames per second."
            }),

            new ButtonInfo({
                buttonText: "60 FPS",
                method: () => {
                    const targetDelta = 1 / 60;
                    const elapsed = Time.method("get_realtimeSinceStartup").invoke() - lastTime;
                    if (elapsed < targetDelta) {
                        const sleepMs = Math.floor((targetDelta - elapsed) * 1000);
                        if (sleepMs > 0)
                            Thread.method("Sleep").invoke(sleepMs);
                    }
                    lastTime = Time.method("get_realtimeSinceStartup").invoke();
                },
                isTogglable: true,
                toolTip: "Caps your FPS at 60 frames per second."
            }),

            new ButtonInfo({
                buttonText: "45 FPS",
                method: () => {
                    const targetDelta = 1 / 45;
                    const elapsed = Time.method("get_realtimeSinceStartup").invoke() - lastTime;
                    if (elapsed < targetDelta) {
                        const sleepMs = Math.floor((targetDelta - elapsed) * 1000);
                        if (sleepMs > 0)
                            Thread.method("Sleep").invoke(sleepMs);
                    }
                    lastTime = Time.method("get_realtimeSinceStartup").invoke();
                },
                isTogglable: true,
                toolTip: "Caps your FPS at 45 frames per second."
            }),
        ],
        [ // Rig Mods [6]
            new ButtonInfo({
                buttonText: "Exit Rig Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            
            new ButtonInfo({
                buttonText: "Disable Wind",
                enableMethod: () => { // yes, this is the placement of the mod in the steam menu. correct category and all.
                    getObject("Environment Objects/LocalObjects_Prefab/Forest/Environment/Forest_ForceVolumes/").method("SetActive").invoke(false);
                },
                disableMethod: () => {
                    getObject("Environment Objects/LocalObjects_Prefab/Forest/Environment/Forest_ForceVolumes/").method("SetActive").invoke(true);
                },
                toolTip: "Freezes your rig when pressing A."
            }),

            new ButtonInfo({
                buttonText: "Ghost",
                method: () => {
                    if (rightPrimary && !previousGhostKey) {
                        LocalRig.method("set_enabled").invoke(!LocalRig.method("get_enabled").invoke());
                    }
                    previousGhostKey = rightPrimary;
                },
                toolTip: "Freezes your rig when pressing A."
            }),

            new ButtonInfo({
                buttonText: "Invisible",
                method: () => {
                    if (rightSecondary && !previousInvisKey) {
                        LocalRig.method("set_enabled").invoke(!LocalRig.method("get_enabled").invoke());
                    }
                    if (!LocalRig.method("get_enabled").invoke()) {
                        getTransform(LocalRig).method("set_position").invoke([0, -99999, 0]);
                    }
                    previousInvisKey = rightSecondary;

                },
                toolTip: "Turns you invisible when pressing B."
            }),
            new ButtonInfo({
                buttonText: "Rig Gun",
                disableMethod: () => {
                    LocalRig.method("set_enabled").invoke(true);
                },
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const gunPointer = gunData.gunPointer;

                        if (rightTrigger) {
                            LocalRig.method("set_enabled").invoke(false);
                            const position = Vector3.method("op_Addition", 2).invoke([0, 1, 0], getTransform(gunPointer).method("get_position").invoke());
                            getTransform(LocalRig).method("set_position").invoke(position);
                        } else {
                            LocalRig.method("set_enabled").invoke(true);
                        }
                    }
                },
                toolTip: "Moves your rig to wherever your hand desires."
            }),
            new ButtonInfo({
                buttonText: "Grab Rig",
                disableMethod: () => { LocalRig.method("set_enabled").invoke(true); },
                method: () => {
                    if (rightGrab) {
                        LocalRig.method("set_enabled").invoke(false);
                        getTransform(LocalRig).method("set_position").invoke(rightHandTransform.method("get_position").invoke());
                        getTransform(LocalRig).method("set_rotation").invoke(rightHandTransform.method("get_rotation").invoke());
                    }
                    else {
                        LocalRig.method("set_enabled").invoke(true);
                    }
                    if (leftGrab) {
                        LocalRig.method("set_enabled").invoke(false);
                        getTransform(LocalRig).method("set_position").invoke(leftHandTransform.method("get_position").invoke());
                        getTransform(LocalRig).method("set_rotation").invoke(leftHandTransform.method("get_rotation").invoke());
                    }
                    else {
                        LocalRig.method("set_enabled").invoke(true);
                    }
                },
                isTogglable: true,
                toolTip: "Lets you grab your rig"
            }),
            new ButtonInfo({
                buttonText: "Spaz Rig",
                method: () => {
                    const trackingRotationOffset = LocalRig.field("head").value.field("trackingRotationOffset").value;
                    trackingRotationOffset.field("x").value = Math.random() * 360.0;
                    trackingRotationOffset.field("y").value = Math.random() * 360.0;
                    trackingRotationOffset.field("z").value = Math.random() * 360.0;
                },
                disableMethod: () => {
                    const trackingRotationOffset = LocalRig.field("head").value.field("trackingRotationOffset").value;
                    trackingRotationOffset.field("x").value = 0.0;
                    trackingRotationOffset.field("y").value = 0.0;
                    trackingRotationOffset.field("z").value = 0.0;
                },
                toolTip: "Spazzes your rig out."
            }),
            new ButtonInfo({
                buttonText: "Spin Head X",
                method: () => {
                    const trackingRotationOffset = LocalRig.field("head").value.field("trackingRotationOffset").value;
                    trackingRotationOffset.field("x").value += 15.0;
                },
                disableMethod: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("x").value = 0.0;
                },
                toolTip: "Rotate head around the X axis."
            }),

            new ButtonInfo({
                buttonText: "Spin Head Y",
                method: () => {
                    const trackingRotationOffset = LocalRig.field("head").value.field("trackingRotationOffset").value;
                    trackingRotationOffset.field("y").value += 15.0;
                },
                disableMethod: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 0.0;
                },
                toolTip: "Rotate head around the Y axis."
            }),

            new ButtonInfo({
                buttonText: "Spin Head Z",
                method: () => {
                    const trackingRotationOffset = LocalRig.field("head").value.field("trackingRotationOffset").value;
                    trackingRotationOffset.field("z").value += 15.0;
                },
                disableMethod: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 0.0;
                },
                toolTip: "Rotate head around the Z axis."
            }),
            new ButtonInfo({
                buttonText: "Upside Down Head",
                method: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 180.0;
                },
                disableMethod: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 0.0;
                },
                toolTip: "Flip your head upside down."
            }),

            new ButtonInfo({
                buttonText: "Broken Neck",
                method: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 90.0;
                },
                disableMethod: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("z").value = 0.0;
                },
                toolTip: "Tilt your head sideways."
            }),

            new ButtonInfo({
                buttonText: "Backwards Head",
                method: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 180.0;
                },
                disableMethod: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 0.0;
                },
                toolTip: "Turn your head backwards."
            }),

            new ButtonInfo({
                buttonText: "Sideways Head",
                method: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 90.0;
                },
                disableMethod: () => {
                    LocalRig.field("head").value.field("trackingRotationOffset").value.field("y").value = 0.0;
                },
                toolTip: "Rotate your head sideways."
            }),
        ],
        [ // Misc Mods [7]
            new ButtonInfo({
                buttonText: "Exit Misc Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Connect to US",
                method: () => {
                    PhotonNetwork.method("ConnectToRegion").invoke(Il2Cpp.string("us"));
                },
                isTogglable: false,
                toolTip: "Connects you to the US region."
            }),

            new ButtonInfo({
                buttonText: "Connect to US West",
                method: () => {
                    PhotonNetwork.method("ConnectToRegion").invoke(Il2Cpp.string("usw"));
                },
                isTogglable: false,
                toolTip: "Connects you to the USW rwgion."
            }),

            new ButtonInfo({
                buttonText: "Connect to EU",
                method: () => {
                    PhotonNetwork.method("ConnectToRegion").invoke(Il2Cpp.string("eu"));
                },
                isTogglable: false,
                toolTip: "Connects you to the EU region."
            }),
        ],
        [ // Visual Mods [8]
            new ButtonInfo({
                buttonText: "Exit Visual Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Cosmetic Tracers",
                disableMethod: () => {
                    for (let line of linePool) {
                        line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                    }
                },
                method: () => {
                    if (frameCount % 5 != 0) {
                        for (let line of linePool) {
                            line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                        }
                        const vrrigs = GorillaParent.field("vrrigs").value;
                        const vrrigtotal = vrrigs.method("get_Count").invoke();
                        const rigs = [];
                        const cosmeticRigs = [];
                        for (let i = 0; i < vrrigtotal; i++) {
                            const playerRig = vrrigs.method("get_Item").invoke(i);
                            rigs.push(playerRig);
                            if (playerIsLocal(playerRig)) continue;
                            const concat = String(playerRig.field("concatStringOfCosmeticsAllowed").value);
                            if (concat.includes("LBAAD.")) { cosmeticRigs.push(i); continue; }; // Admin
                            if (concat.includes("LBAAK.")) { cosmeticRigs.push(i); continue; }; // Stick
                            if (concat.includes("LMAPY.")) { cosmeticRigs.push(i); continue; }; // Forest Guide
                            if (concat.includes("LBAGS.")) { cosmeticRigs.push(i); continue; }; // Illustrator
                            if (concat.includes("LBADE.")) { cosmeticRigs.push(i); continue; }; // Finger Painter
                            if (concat.includes("LBANI.")) { cosmeticRigs.push(i); continue; }; // AA Creator
                        }
                        for (let i = 0; i < vrrigtotal; i++) {
                            if (cosmeticRigs.includes(i) == false) continue;
                            const playerRig = rigs[i];
                            if (!playerIsLocal(playerRig)) {
                                const color = playerRig.field("playerColor").value;
                                if (lineRenderHolder == null) {
                                    lineRenderHolder = GameObject.new("LineRender_Holder");
                                }
                                let finalRender = null;
                                let nl = false;
                                for (let line of linePool) {
                                    if (finalRender != null) continue;
                                    if (line.method("get_gameObject").invoke().method("get_activeInHierarchy").invoke() == false) {
                                        line.method("get_gameObject").invoke().method("SetActive").invoke(true);
                                        finalRender = line;
                                        break;
                                    }
                                }
                                if (finalRender == null) {
                                    nl = true;
                                    const lineHolder = GameObject.new("LineObject");
                                    getTransform(lineHolder).method("set_parent").invoke(getTransform(lineRenderHolder));
                                    const newLine = addComponent(lineHolder, LineRenderer);
                                    const shader = Shader.method("Find").overload("System.String").invoke(Il2Cpp.string("GUI/Text Shader"));
                                    newLine.method("get_material").invoke().method("set_shader").invoke(shader);
                                    newLine.method("set_startWidth").invoke(0.025);
                                    newLine.method("set_endWidth").invoke(0.025);
                                    newLine.method("get_gameObject").invoke().method("SetActive").invoke(true);
                                    newLine.method("set_useWorldSpace").invoke(true);
                                    newLine.method("get_gameObject").invoke().method("set_layer").invoke(lineRenderHolder.method("get_layer").invoke());
                                    linePool.push(newLine);
                                    finalRender = newLine;
                                }
                                finalRender.method("set_startColor").invoke(color);
                                finalRender.method("set_endColor").invoke(color);
                                finalRender.method("SetPosition").invoke(1, getTransform(playerRig).method("get_position").invoke());
                                finalRender.method("SetPosition").invoke(0, rightHandTransform.method("get_position").invoke());
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Puts tracers on your right hand. Only shows players with rare cosmetics."
            }),
            new ButtonInfo({
                buttonText: "Casual Tracers",
                disableMethod: () => {
                    for (let line of linePool) {
                        line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                    }
                },
                method: () => {
                    if (frameCount % 3 == 0) {
                        for (let line of linePool) {
                            line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                        }
                        const rhp = rightHandTransform.method("get_position").invoke();
                        const vrrigs = GorillaParent.field("vrrigs").value;
                        const vrrigtotal = vrrigs.method("get_Count").invoke();
                        for (let i = 0; i < vrrigtotal; i++) {
                            const playerRig = vrrigs.method("get_Item").invoke(i);
                            if (!playerIsLocal(playerRig)) {
                                const color = playerRig.field("playerColor").value;
                                if (lineRenderHolder == null) {
                                    lineRenderHolder = GameObject.new("LineRender_Holder");
                                }
                                let finalRender = null;
                                let nl = false;
                                for (let line of linePool) {
                                    if (finalRender != null) continue;
                                    const lineObj = line.method("get_gameObject").invoke();
                                    if (lineObj.method("get_activeInHierarchy").invoke() == false) {
                                        lineObj.method("SetActive").invoke(true);
                                        finalRender = line;
                                        break;
                                    }
                                }
                                if (finalRender == null) {
                                    nl = true;
                                    const lineHolder = GameObject.new("LineObject");
                                    getTransform(lineHolder).method("set_parent").invoke(getTransform(lineRenderHolder));
                                    const newLine = addComponent(lineHolder, LineRenderer);
                                    const shader = Shader.method("Find").overload("System.String").invoke(Il2Cpp.string("GUI/Text Shader"));
                                    newLine.method("get_material").invoke().method("set_shader").invoke(shader);
                                    newLine.method("set_startWidth").invoke(0.025);
                                    newLine.method("set_endWidth").invoke(0.025);
                                    newLine.method("get_gameObject").invoke().method("SetActive").invoke(true);
                                    newLine.method("set_useWorldSpace").invoke(true);
                                    newLine.method("get_gameObject").invoke().method("set_layer").invoke(lineRenderHolder.method("get_layer").invoke());
                                    linePool.push(newLine);
                                    finalRender = newLine;
                                }
                                finalRender.method("set_startColor").invoke(color);
                                finalRender.method("set_endColor").invoke(color);
                                finalRender.method("SetPosition").invoke(0, rhp);
                                if (frameCount % 6 == 0)
                                    finalRender.method("SetPosition").invoke(1, getTransform(playerRig).method("get_position").invoke());
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Puts tracers on your right hand. Shows everyone."
            }),
            new ButtonInfo({
                buttonText: "Nearest Tracer",
                disableMethod: () => {
                    for (let line of linePool) {
                        line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                    }
                },
                method: () => {
                    if (frameCount % 5 != 0) {
                        let lowestDistance = Number.MAX_SAFE_INTEGER;
                        let closest = 0;
                        for (let line of linePool) {
                            line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                        }
                        const vrrigs = GorillaParent.field("vrrigs").value;
                        const vrrigtotal = vrrigs.method("get_Count").invoke();
                        const rigs = [];
                        for (let i = 0; i < vrrigtotal; i++) {
                            const playerRig = vrrigs.method("get_Item").invoke(i);
                            rigs.push(playerRig);
                            if (playerIsLocal(playerRig)) continue;
                            const dist = Vector3.method("Distance").invoke(getTransform(headCollider).method("get_position").invoke(), getTransform(playerRig).method("get_position").invoke());
                            if (lowestDistance > dist) {
                                lowestDistance = dist;
                                closest = i;
                            }
                        }
                        for (let i = 0; i < vrrigtotal; i++) {
                            if (i != closest) continue;
                            const playerRig = rigs[i];
                            if (!playerIsLocal(playerRig)) {
                                const color = playerRig.field("playerColor").value;
                                if (lineRenderHolder == null) {
                                    lineRenderHolder = GameObject.new("LineRender_Holder");
                                }
                                let finalRender = null;
                                let nl = false;
                                for (let line of linePool) {
                                    if (finalRender != null) continue;
                                    if (line.method("get_gameObject").invoke().method("get_activeInHierarchy").invoke() == false) {
                                        line.method("get_gameObject").invoke().method("SetActive").invoke(true);
                                        finalRender = line;
                                        break;
                                    }
                                }
                                if (finalRender == null) {
                                    nl = true;
                                    const lineHolder = GameObject.new("LineObject");
                                    getTransform(lineHolder).method("set_parent").invoke(getTransform(lineRenderHolder));
                                    const newLine = addComponent(lineHolder, LineRenderer);
                                    const shader = Shader.method("Find").overload("System.String").invoke(Il2Cpp.string("GUI/Text Shader"));
                                    newLine.method("get_material").invoke().method("set_shader").invoke(shader);
                                    newLine.method("set_startWidth").invoke(0.025);
                                    newLine.method("set_endWidth").invoke(0.025);
                                    newLine.method("get_gameObject").invoke().method("SetActive").invoke(true);
                                    newLine.method("set_useWorldSpace").invoke(true);
                                    newLine.method("get_gameObject").invoke().method("set_layer").invoke(lineRenderHolder.method("get_layer").invoke());
                                    linePool.push(newLine);
                                    finalRender = newLine;
                                }
                                finalRender.method("set_startColor").invoke(color);
                                finalRender.method("set_endColor").invoke(color);
                                finalRender.method("SetPosition").invoke(1, getTransform(playerRig).method("get_position").invoke());
                                finalRender.method("SetPosition").invoke(0, rightHandTransform.method("get_position").invoke());
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Puts tracers on your right hand. Shows only the nearest player to reduce lag."
            }),
            
            new ButtonInfo({
                buttonText: "Casual Cube ESP",
                disableMethod: () => {
                    for (let line of linePool) {
                        Destroy(line.method("get_gameObject").invoke());
                    }
                    linePool = [];
                },
                method: () => {
                    if (frameCount % 3 == 0) {
                        for (let line of linePool) {
                            line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                        }
                        const rhp = rightHandTransform.method("get_position").invoke();
                        const vrrigs = GorillaParent.field("vrrigs").value;
                        const vrrigtotal = vrrigs.method("get_Count").invoke();
                        for (let i = 0; i < vrrigtotal; i++) {
                            const playerRig = vrrigs.method("get_Item").invoke(i);
                            if (!playerIsLocal(playerRig)) {
                                const color = playerRig.field("playerColor").value;
                                if (lineRenderHolder == null) {
                                    lineRenderHolder = GameObject.new("LineRender_Holder");
                                }
                                let finalRender = null;
                                let nl = false;
                                for (let line of linePool) {
                                    if (finalRender != null) continue;
                                    const lineObj = line;
                                    if (lineObj.method("get_activeInHierarchy").invoke() == false) {
                                        lineObj.method("SetActive").invoke(true);
                                        finalRender = line;
                                        break;
                                    }
                                }
                                if (finalRender == null) {
                                    nl = true;
                                    const lineHolder = GameObject.method("CreatePrimitive").invoke(3);
                                    getTransform(lineHolder).method("set_parent").invoke(getTransform(lineRenderHolder));
                                    Destroy(getComponent(lineHolder, BoxCollider));
                                    getTransform(lineHolder).method("set_localScale").invoke([0.2, 0.2, 0.2]);
                                    const shader = Shader.method("Find").overload("System.String").invoke(Il2Cpp.string("GUI/Text Shader"));
                                    getComponent(lineHolder, Renderer).method("get_material").invoke().method("set_shader").invoke(shader);
                                    if (!espCollide)
                                        Destroy(getComponent(lineHolder, BoxCollider));
                                    linePool.push(lineHolder);
                                    finalRender = lineHolder;
                                }
                                getComponent(finalRender, Renderer).method("get_material").invoke().method("set_color").invoke(color);
                                getTransform(finalRender).method("set_position").invoke(getTransform(playerRig).method("get_position").invoke());
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Puts cubes on everyone."
            }),
            
            new ButtonInfo({
                buttonText: "Casual Cuboid ESP",
                disableMethod: () => {
                    for (let line of linePool) {
                        Destroy(line.method("get_gameObject").invoke());
                    }
                    linePool = [];
                },
                method: () => {
                    if (frameCount % 3 == 0) {
                        for (let line of linePool) {
                            line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                        }
                        const rhp = rightHandTransform.method("get_position").invoke();
                        const vrrigs = GorillaParent.field("vrrigs").value;
                        const vrrigtotal = vrrigs.method("get_Count").invoke();
                        for (let i = 0; i < vrrigtotal; i++) {
                            const playerRig = vrrigs.method("get_Item").invoke(i);
                            if (!playerIsLocal(playerRig)) {
                                const color = playerRig.field("playerColor").value;
                                if (lineRenderHolder == null) {
                                    lineRenderHolder = GameObject.new("LineRender_Holder");
                                }
                                let finalRender = null;
                                let nl = false;
                                for (let line of linePool) {
                                    if (finalRender != null) continue;
                                    const lineObj = line;
                                    if (lineObj.method("get_activeInHierarchy").invoke() == false) {
                                        lineObj.method("SetActive").invoke(true);
                                        finalRender = line;
                                        break;
                                    }
                                }
                                if (finalRender == null) {
                                    nl = true;
                                    const lineHolder = GameObject.method("CreatePrimitive").invoke(3);
                                    getTransform(lineHolder).method("set_parent").invoke(getTransform(lineRenderHolder));
                                    Destroy(getComponent(lineHolder, BoxCollider));
                                    getTransform(lineHolder).method("set_localScale").invoke([0.2, 0.4, 0.2]);
                                    const shader = Shader.method("Find").overload("System.String").invoke(Il2Cpp.string("GUI/Text Shader"));
                                    getComponent(lineHolder, Renderer).method("get_material").invoke().method("set_shader").invoke(shader);
                                    if (!espCollide)
                                        Destroy(getComponent(lineHolder, BoxCollider));
                                    linePool.push(lineHolder);
                                    finalRender = lineHolder;
                                }
                                getComponent(finalRender, Renderer).method("get_material").invoke().method("set_color").invoke(color);
                                getTransform(finalRender).method("set_position").invoke(getTransform(playerRig).method("get_position").invoke());
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Puts cuboids on everyone."
            }),
            
            new ButtonInfo({
                buttonText: "Casual Sphere ESP",
                disableMethod: () => {
                    for (let line of linePool) {
                        Destroy(line.method("get_gameObject").invoke());
                    }
                    linePool = [];
                },
                method: () => {
                    if (frameCount % 3 == 0) {
                        for (let line of linePool) {
                            line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                        }
                        const rhp = rightHandTransform.method("get_position").invoke();
                        const vrrigs = GorillaParent.field("vrrigs").value;
                        const vrrigtotal = vrrigs.method("get_Count").invoke();
                        for (let i = 0; i < vrrigtotal; i++) {
                            const playerRig = vrrigs.method("get_Item").invoke(i);
                            if (!playerIsLocal(playerRig)) {
                                const color = playerRig.field("playerColor").value;
                                if (lineRenderHolder == null) {
                                    lineRenderHolder = GameObject.new("LineRender_Holder");
                                }
                                let finalRender = null;
                                let nl = false;
                                for (let line of linePool) {
                                    if (finalRender != null) continue;
                                    const lineObj = line;
                                    if (lineObj.method("get_activeInHierarchy").invoke() == false) {
                                        lineObj.method("SetActive").invoke(true);
                                        finalRender = line;
                                        break;
                                    }
                                }
                                if (finalRender == null) {
                                    nl = true;
                                    const lineHolder = GameObject.method("CreatePrimitive").invoke(0);
                                    getTransform(lineHolder).method("set_parent").invoke(getTransform(lineRenderHolder));
                                    Destroy(getComponent(lineHolder, BoxCollider));
                                    getTransform(lineHolder).method("set_localScale").invoke([0.2, 0.2, 0.2]);
                                    const shader = Shader.method("Find").overload("System.String").invoke(Il2Cpp.string("GUI/Text Shader"));
                                    getComponent(lineHolder, Renderer).method("get_material").invoke().method("set_shader").invoke(shader);
                                    if (!espCollide)
                                        Destroy(getComponent(lineHolder, SphereCollider));
                                    linePool.push(lineHolder);
                                    finalRender = lineHolder;
                                }
                                getComponent(finalRender, Renderer).method("get_material").invoke().method("set_color").invoke(color);
                                getTransform(finalRender).method("set_position").invoke(getTransform(playerRig).method("get_position").invoke());
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Puts spheres on everyone."
            }),
            
            new ButtonInfo({
                buttonText: "Casual Capsule ESP",
                disableMethod: () => {
                    for (let line of linePool) {
                        Destroy(line.method("get_gameObject").invoke());
                    }
                    linePool = [];
                },
                method: () => {
                    if (frameCount % 3 == 0) {
                        for (let line of linePool) {
                            line.method("get_gameObject").invoke().method("SetActive").invoke(false);
                        }
                        const rhp = rightHandTransform.method("get_position").invoke();
                        const vrrigs = GorillaParent.field("vrrigs").value;
                        const vrrigtotal = vrrigs.method("get_Count").invoke();
                        for (let i = 0; i < vrrigtotal; i++) {
                            const playerRig = vrrigs.method("get_Item").invoke(i);
                            if (!playerIsLocal(playerRig)) {
                                const color = playerRig.field("playerColor").value;
                                if (lineRenderHolder == null) {
                                    lineRenderHolder = GameObject.new("LineRender_Holder");
                                }
                                let finalRender = null;
                                let nl = false;
                                for (let line of linePool) {
                                    if (finalRender != null) continue;
                                    const lineObj = line;
                                    if (lineObj.method("get_activeInHierarchy").invoke() == false) {
                                        lineObj.method("SetActive").invoke(true);
                                        finalRender = line;
                                        break;
                                    }
                                }
                                if (finalRender == null) {
                                    nl = true;
                                    const lineHolder = GameObject.method("CreatePrimitive").invoke(1);
                                    getTransform(lineHolder).method("set_parent").invoke(getTransform(lineRenderHolder));
                                    Destroy(getComponent(lineHolder, BoxCollider));
                                    getTransform(lineHolder).method("set_localScale").invoke([0.27, 0.4, 0.27]);
                                    const shader = Shader.method("Find").overload("System.String").invoke(Il2Cpp.string("GUI/Text Shader"));
                                    getComponent(lineHolder, Renderer).method("get_material").invoke().method("set_shader").invoke(shader);
                                    if (!espCollide)
                                        Destroy(getComponent(lineHolder, CapsuleCollider));
                                    linePool.push(lineHolder);
                                    finalRender = lineHolder;
                                }
                                getComponent(finalRender, Renderer).method("get_material").invoke().method("set_color").invoke(color);
                                getTransform(finalRender).method("set_position").invoke(getTransform(playerRig).method("get_position").invoke());
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Puts capsules on everyone."
            }),
            new ButtonInfo({
                buttonText: "Player Names",
                method: () => updatePlayerNameTags(),
                disableMethod: () => clearPlayerNameTags(),
                isTogglable: true,
                toolTip: "Shows player names above their heads."
            }),
        ],
        [ // Overpowered Mods [9]
            new ButtonInfo({
                buttonText: "Exit Overpowered Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),

            new ButtonInfo({
                buttonText: "Lag Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;

                        if (rightTrigger) {
                            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), VRRig);
                            if (gunTarget && !gunTarget.handle.isNull() && time > lagGunDelay) {
                                if (!playerIsLocal(gunTarget)) {
                                    lagGunDelay = time + 2;

                                    const plRef = gunTarget.method("get_Creator").invoke().method("get_ActorNumber"/*GetPlayerRef"*/).invoke();
                                    const arr = Il2Cpp.array(SystemObject, 0);
                                    const rpc = FriendshipGroupDetection.field("photonView").value.method("RPC");
                                    for (let i = 0; i < 425; i++) {
                                        rpc.invoke(Il2Cpp.string("NotifyPartyMerging"), plRef, arr);
                                    }
                                    sendAllOutgoing();
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Lags whoever your hand desires. May be broken."
            }),

            new ButtonInfo({
                buttonText: "Kick Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;
                        if (ray && rightTrigger && time > kickGunDelay) {
                            kickGunDelay = time + 1.0;
                            const gunTarget = getRigFromCollider(ray.method("get_collider").invoke());
                            if (gunTarget && !playerIsLocal(gunTarget)) {
                                const info = getRigInfo(gunTarget);
                                const displayName = info.name || "player";
                                if (!isLocalMasterClient()) {
                                    sendNotification("You must be room host to use Kick Gun");
                                } else if (kickPlayerDirect(gunTarget)) {
                                    sendNotification("Kicked " + displayName);
                                } else {
                                    sendNotification("Kick failed");
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Kicks whoever you shoot. Only works when you are room host."
            }),

            new ButtonInfo({
                buttonText: "Crash Gun",
                method: () => {
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;
                        if (ray && rightTrigger && time > crashGunDelay) {
                            crashGunDelay = time + 1.0;
                            const gunTarget = getRigFromCollider(ray.method("get_collider").invoke());
                            if (gunTarget && !playerIsLocal(gunTarget)) {
                                const info = getRigInfo(gunTarget);
                                const displayName = info.name || "player";
                                if (!isLocalMasterClient()) {
                                    sendNotification("You must be room host to use Crash Gun");
                                } else if (crashPlayerWithCritters(gunTarget)) {
                                    sendNotification("Crash sent to " + displayName);
                                } else {
                                    sendNotification("Crash failed");
                                }
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Crashes whoever you shoot. Only works when you are room host."
            }),
        ],
        [ // Safety Mods [10]
            new ButtonInfo({
                buttonText: "Exit Safety Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),

            new ButtonInfo({
                buttonText: "Anti Moderator",
                isTogglable: true,
                method: () => {
                    if (frameCount % 5 != 0) {
                        const vrrigs = GorillaParent.field("vrrigs").value;
                        const vrrigtotal = vrrigs.method("get_Count").invoke();
                        let shouldLeave = false;
                        for (let i = 0; i < vrrigtotal; i++) {
                            const playerRig = vrrigs.method("get_Item").invoke(i);
                            if (playerIsLocal(playerRig)) continue;
                            const concat = String(playerRig.field("concatStringOfCosmeticsAllowed").value);
                            if (concat.includes("LBAAD.")) { shouldLeave = true; break; }; // Admin
                            if (concat.includes("LBAAK.")) { shouldLeave = true; break; }; // Stick
                            if (concat.includes("LMAPY.")) { shouldLeave = true; break; }; // Forest Guide
                        }
                        if (shouldLeave == true) {
                            let room = "";
                            try {
                                room = String(PhotonNetwork.method("get_CurrentRoom").invoke().method("get_Name").invoke());
                            } finally {
                                NetworkSystem.method("ReturnToSinglePlayer").invoke();
                            }
                            for (let i = 0; i < 10; i++) {
                                console.log("Moderator in code " + room);
                            }
                            sendNotification("Moderator in code " + room, true, 20);
                        }
                    }
                },
                toolTip: "When someone with the stick joins, you get disconnected.",
            }),

            new ButtonInfo({
                buttonText: "Flush RPCs",
                isTogglable: false,
                method: () => {
                    sendAllOutgoing();
                    sendNotification("Flushed RPCs");
                },
                toolTip: "Sends queued network calls now and raises RPC limits."
            }),
        ],

        [ // Favorite Mods [11]
            new ButtonInfo({
                buttonText: "Exit Favorite Mods",
                method: () => {
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
        ],
        
        [ // Enabled Mods [12]
            new ButtonInfo({
                buttonText: "Exit Enabled Mods",
                method: () => {                    
                    currentCategory = 0; currentPage = 0
                },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
        ],

        [ // Mod Detector [13]
            new ButtonInfo({
                buttonText: "Exit Mod Detector",
                method: () => { currentCategory = 0; currentPage = 0 },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Detector Gun",
                method: () => {
                    if (frameCount % 10 == 0) samplePlayers();
                    if (rightGrab) {
                        const gunData = renderGun();
                        const ray = gunData.ray;
                        if (ray && rightTrigger && time > detectorGunDelay) {
                            const gunTarget = getRigFromCollider(ray.method("get_collider").invoke());
                            if (gunTarget && !playerIsLocal(gunTarget)) {
                                detectorGunDelay = time + 0.5;
                                const result = detectPlayerSigns(gunTarget);
                                const summary = result.signs.length > 0 ? "Signs: " + result.signs.join(", ") : "No visible signs";
                                sendNotification(result.info.name + " - " + summary);
                                console.log("[Hog Detector] " + result.info.name + " (" + result.info.id + "): " + summary);
                            }
                        }
                    }
                },
                isTogglable: true,
                toolTip: "Point at a player and pull trigger to see signs of mods."
            }),
        ],

        [ // Loadouts [14]
            new ButtonInfo({
                buttonText: "Exit Loadouts",
                method: () => { currentCategory = 0; currentPage = 0 },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Loadout: Stealth",
                method: () => applyPreset(0),
                isTogglable: false,
                toolTip: "Subtle preset: slight speed, legit long arms, predictions."
            }),
            new ButtonInfo({
                buttonText: "Loadout: Casual",
                method: () => applyPreset(1),
                isTogglable: false,
                toolTip: "Light preset: medium speed, long arms, platforms, slide control, no tag freeze."
            }),
            new ButtonInfo({
                buttonText: "Loadout: Movement",
                method: () => applyPreset(2),
                isTogglable: false,
                toolTip: "Movement preset: high speed, fly, noclip, wall walk, dash, platforms, long arms."
            }),
            new ButtonInfo({
                buttonText: "Loadout: Blatant",
                method: () => applyPreset(3),
                isTogglable: false,
                toolTip: "Blatant preset: insane speed, fly, noclip, long arms, wall walk, platforms, iron man, tag gun."
            }),
            new ButtonInfo({
                buttonText: "Loadout: Full Chaos",
                method: () => applyPreset(4),
                isTogglable: false,
                toolTip: "Max preset: strong mods together. Very high ban risk."
            }),
        ]
    ];

    // Common Mods [15]: shortcuts that share the same buttons as the original categories.
    {
        const commonModButtons: ButtonInfo[] = [
            new ButtonInfo({
                buttonText: "Exit Common Mods",
                method: () => { currentCategory = 0; currentPage = 0 },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            })
        ];
        const commonModNames = [
            "Platforms", "Fly", "Speed: Medium", "Long Arms", "Noclip", "Iron Man",
            "Wall Walk", "Teleport Gun", "Checkpoint", "Predictions", "Slide Control",
            "Tag Gun", "Delete Gun", "Player Names", "Tag Sound Spam"
        ];
        for (const commonName of commonModNames) {
            for (const category of buttons) {
                for (const button of category) {
                    if (button.buttonText == commonName && commonModButtons.indexOf(button) < 0) {
                        commonModButtons.push(button);
                    }
                }
            }
        }
        buttons.push(commonModButtons);
    }

    let buttonMap: Map<string, ButtonInfo> = new Map();
    buttons.flat().forEach(button => {
        buttonMap.set(button.buttonText, button);
    });

    function getIndex(buttonText: string): ButtonInfo {
        return buttonMap.get(buttonText);
    }
    function getCategoryIndex(button: ButtonInfo): number {
        let ret = null;
        buttons.forEach((category, categoryIndex) => {
            category.forEach(categoryButton => {
                if (button == categoryButton) {
                    ret = categoryIndex;
                }
            });
        });
        return ret;
    }

    const ButtonActivation = GorillaReportButton.method("OnTriggerEnter");
    ButtonActivation.implementation = function (collider) {
        const rawName = this.method("get_name").invoke().toString();

        if (rawName.length > 1 && rawName[1] == "@") {
            if (collider.handle.equals(referenceCollider.handle)) {
                const goName = rawName.substring(2, rawName.length - 1);
                const _time = Time.method("get_time").invoke();

                if (_time > buttonClickDelay) {
                    buttonClickDelay = _time + 0.2;

                    const button = getIndex(goName)
                    playButtonSound();
                    if (button) {
                        if (leftGrab) {
                            toggleFavorite(button);
                            reloadMenu();
                        } else {
                            if (button.isTogglable) {
                                button.enabled = !button.enabled;

                                reloadMenu();
                                if (button?.enabled) {
                                    if (button.toolTip && buttonNotifications)
                                        sendNotification("<color=grey>[</color><color=green>ENABLE</color><color=grey>]</color> " + button.toolTip, false);
                                    button.enableMethod?.();
                                } else {
                                    if (button.toolTip && buttonNotifications)
                                        sendNotification("<color=grey>[</color><color=red>DISABLE</color><color=grey>]</color> " + button.toolTip, false);
                                    button?.disableMethod?.();
                                }

                            } else {
                                reloadMenu();
                                if (button.toolTip && buttonNotifications)
                                    sendNotification("<color=grey>[</color><color=green>ENABLE</color><color=grey>]</color> " + button.toolTip, false);
                                button?.method?.();
                            }
                            if (currentCategory == 12 && !enabledRecent)
                                loadEnabled();
                        }
                    }
                }
            }

            return;
        }

        return this.method("OnTriggerEnter").invoke(collider);
    };

    const VRRigOnDisable = VRRig.method("OnDisable");
    VRRigOnDisable.implementation = function () {
        if (this.handle.equals(LocalRig.handle)) {
            return;
        }

        return this.method("OnDisable").invoke();
    };

    const SendReport = MonkeAgent.method("SendReport");
    SendReport.implementation = function () {
        return;
    }

    // Custom boards
    {
        let boardIndex = 0;
        const forest = getTransform(getObject("Environment Objects/LocalObjects_Prefab/TreeRoom"));
        const childCount = forest.method("get_childCount").invoke();

        for (let i = 0; i < childCount; i++) {
            const child = forest.method("GetChild").invoke(i);
            const gameObject = child.method("get_gameObject").invoke();
            if (gameObject.method("get_name").invoke().toString().includes("UnityTempFile")) {
                boardIndex++;
                if (boardIndex == 6) {
                    boardMaterial = Material.new();
                    Material.method("CreateWithShader").invoke(boardMaterial, UberShader);

                    getComponent(gameObject, Renderer).method("set_material").invoke(boardMaterial);
                    boardMaterial.method("set_color").invoke(bgColor);
                    break;
                }
            }
        }

        let modCount = 0;
        buttons.forEach((category, categoryIndex) => {
            if (categoryIndex < 11) {
                modCount += category.length;
            }
        }); 

        const motdTitle = getComponent(getObject("Environment Objects/LocalObjects_Prefab/TreeRoom/motdHeadingText"), TextMeshPro);
        motdTitle.method("set_text").invoke(Il2Cpp.string("Thanks for using Hog Menu!"));

        const motdText = getComponent(getObject("Environment Objects/LocalObjects_Prefab/TreeRoom/motdBodyText"), TextMeshPro);
        motdText.method("set_fontSize").invoke(100);
        motdText.method("set_text").invoke(Il2Cpp.string(
`You are currently using build ${version}. There are a total of <b>${modCount}</b> mods on this menu. This menu runs completely standalone. <color=red>I am not responsible for any bans using this menu.</color> If you get banned while using this, it's your responsibility.`
));
    }

    const LateUpdate = GTPlayer.method("LateUpdate");

    LateUpdate.implementation = function () {
        leftPrimary = ControllerInputPoller.field("leftControllerPrimaryButton").value;
        leftSecondary = ControllerInputPoller.field("leftControllerSecondaryButton").value;

        rightPrimary = ControllerInputPoller.field("rightControllerPrimaryButton").value;
        rightSecondary = ControllerInputPoller.field("rightControllerSecondaryButton").value;

        leftGrab = ControllerInputPoller.field("leftGrab").value;
        rightGrab = ControllerInputPoller.field("rightGrab").value;

        leftTrigger = ControllerInputPoller.field("leftControllerIndexFloat").value > 0.5;
        rightTrigger = ControllerInputPoller.field("rightControllerIndexFloat").value > 0.5;

        deltaTime = Time.method("get_deltaTime").invoke();
        time = Time.method("get_time").invoke();
        frameCount++;

        if (time >= nextRpcFlushTime) {
            nextRpcFlushTime = time + 180;
            try { sendAllOutgoing(); } catch { }
        }

        if ((righthand && rightSecondary) || (!righthand && leftSecondary)) {
            if (currentNotification != "" && time > notifactionResetTime)
                reloadMenu();

            if (menu == null) {
                renderMenu();
            } else {
                recenterMenu();
            }
        } else {
            if (menu != null) {
                Destroy(menu);
                menu = null;
            }
        }

        if (menu == null) {
            if (reference != null) {
                Destroy(reference);
                reference = null;
            }
        } else {
            if (reference == null) {
                renderReference();
            }
        }

        try {
            if (GunPointer != null) {
                if (!(GunPointer.method("get_activeSelf").invoke())) {
                    Destroy(GunPointer);
                    GunPointer = null;
                }
                else
                    GunPointer.method("SetActive").invoke(false);
            }

            let lineObj = GunLine.method("get_gameObject").invoke();
            if (lineObj != null) {
                if (!(lineObj.method("get_activeSelf").invoke())) {
                    Destroy(lineObj);
                    GunLine = null;
                }
                else
                    lineObj.method("SetActive").invoke(false);
            }
        } catch { }

        const seenEnabledButtons = new Set();
        buttons.flat().forEach(button => {
            if (!button.enabled || seenEnabledButtons.has(button)) return;
            seenEnabledButtons.add(button);
            if (button.method) {
                try {
                    button.method();
                } catch (error) {
                    console.error(`Error executing method for button '${button.buttonText || 'unnamed'}':`, error);
                    console.error('Error stack:', error.stack);
                    console.error('Button object:', button);

                    if (error.stack) {
                        const stackLines = error.stack.split('\n');
                        if (stackLines.length > 1) {
                            console.error('Error occurred at:', stackLines[1].trim());
                        }
                    }
                }
            }
        });

        // Apply the active speed right before the game movement code runs, so the
        // game reset in VRRig.PostTick cannot remove it before it is used.
        enforceActiveSpeed();
        const lateUpdateResult = LateUpdate.invoke();
        enforceActiveSpeed();
        return lateUpdateResult;
    };

    console.log(`

     ••╹   ┏┓     • ┓  ┳┳┓      
     ┓┓ ┏  ┗┓╋┓┏┏┓┓┏┫  ┃┃┃┏┓┏┓┓┏
     ┗┗ ┛  ┗┛┗┗┻┣┛┗┗┻  ┛ ┗┗ ┛┗┗┻
                ┛               
    Hog Menu Quest ${version}
    Compiled ${new Date().toISOString()}
`);
});