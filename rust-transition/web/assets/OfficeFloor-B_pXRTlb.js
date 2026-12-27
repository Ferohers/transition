import { socialFloor, reportAnimation, toastPair, followSpeaker, laughDelay, laughLift } from "../src/office-social.js";
import { floorPace, floorClock, deskSignal, attentionAlpha, travelPose, seatEase, stepSpeed, segmentDirection, advanceFeet, BUSY_IDLE_HOLD_S, settleDeskActivity, BUBBLE_HOLD_S, smoothFloorMode, smoothDeskActivity, smoothThought, clearThoughtHold } from "../src/office-motion.js";
import { thoughtPlacement, bubbleText, floorResolution, watchFloorSize, floorDisposer, fitBubbleText, sharedFrames, installCanvasDamage, floorPackLoader } from "../src/office-render.js";
import { deskReviews, drawReview } from "../src/office-review.js";
import { updateGestures, paintMonitor, layerCup, deskActivity } from "../src/office-gestures.js";
import { taskNoteTrips, paintTaskNote, paintSheet } from "../src/office-task-notes.js";
import { inspectDemoBoard, inspectLiveBoard, pickDemoResident } from "../src/office-demo-boards.js";
import { deskVisits, floorLabel, meetingAgenda, raiseVisit } from "../src/office-scenes.js";
import { floorRoutes, floorSpots, floorTraffic } from "../src/office-traffic.js";
import { bindFloorEvents, deskSamples, floorDemoEnabled, floorMotion, previewCrowd } from "../src/office-events.js";
import { briskWalkRate, cafeSeats, seatFacing, holdMeetingPair, inviteGroup, MEETING_LEAD, SEAT_LEG_CROP, chairLegCrop, chairPath, coffeeCapacity, coffeeStation, loneMeetingAction, errandRotation, conversationPair, floorCharacter, floorMode, meetingSeats, nextDeparture, restPace, restSeat, restSeconds, socialSeats } from "../src/office-life.js";
import { floorActivityLabel } from "../src/office-agent-policy.js";
import { t as useTranslation, n as reactExports, l as jsxRuntimeExports } from "./index-ChdtDDPz.js";
import { g as colors, b as OFFICE_FLOOR, v as readThemeOverlay, z as savedThemeName, r as openFloorDataFeed, j as fitRect, m as floorPowerPreference, w as recordFloorRenderer, H as watchWindowOfficeAsleep, E as waitsOnHuman, G as watchTaskLedger, u as readTaskLedger } from "./index--nBMM_aP.js";
import { Q as Sprite, X as Texture, a0 as Ticker, a3 as UPDATE_PRIORITY, k as Container, R as Rectangle, H as Graphics, W as Text, aG as toolIcon, U as StationFloor, an as floorPaused, a8 as applyFloorPause, a as Application, aB as planInitFailure, D as DEFAULT_MAX_INIT_RETRIES, r as FloorEdge, ay as installContextLossRecovery, F as FLOOR_MAX_FPS, a7 as announceWhenWhole, ak as drawSettledWhilePaused, aj as drawOnceWhilePaused, I as MessageEnvelope } from "./StationFloor-C8oG0qID.js";
import { cc as isTempAgentId, dd as recipeKey, u as DEFAULT_CHARACTER, f as CAST_BY_NAME, cF as officeThemeBaseOf, df as recolorPixels, eb as useStore, dO as subscribeAvatars, b$ as isCustomAvatarId, dP as subscribeSeason, bl as castMemberFor, bQ as hexToNumber, by as currentSeason, bI as floorActionWord, bE as exitWordKey } from "./ui-CyUfM8WT.js";
import { resolveRecipe, costumeOf, sceneFrameBufs, SCENE_W, SCENE_H } from "./portraitArt-B3eZ2mvW.js";
import { a as applyLayoutToOfficeMap, o as officeSeatsFor, k as isStationPack, n as loadStationPack } from "./themeCatalog-CVKmJPh3.js";
import "./global-DYy7uepk.js";
import "./glyph-CD_xZXfA.js";
import "./lookArt-BobBg7Xf.js";
class AnimatedSprite extends Sprite {
  constructor(...args) {
    let options = args[0];
    if (Array.isArray(args[0])) {
      options = {
        textures: args[0],
        autoUpdate: args[1]
      };
    }
    const {
      animationSpeed = 1,
      autoPlay = false,
      autoUpdate = true,
      loop = true,
      onComplete = null,
      onFrameChange = null,
      onLoop = null,
      textures,
      updateAnchor = false,
      ...rest
    } = options;
    const [firstFrame] = textures;
    super({
      ...rest,
      texture: firstFrame instanceof Texture ? firstFrame : firstFrame.texture
    });
    this._textures = null;
    this._durations = null;
    this._autoUpdate = autoUpdate;
    this._isConnectedToTicker = false;
    this.animationSpeed = animationSpeed;
    this.loop = loop;
    this.updateAnchor = updateAnchor;
    this.onComplete = onComplete;
    this.onFrameChange = onFrameChange;
    this.onLoop = onLoop;
    this._currentTime = 0;
    this._playing = false;
    this._previousFrame = null;
    this.textures = textures;
    if (autoPlay) {
      this.play();
    }
  }
  /**
   * Stops the animation playback and freezes the current frame.
   * Does not reset the current frame or animation progress.
   * @example
   * ```ts
   * // Create an animated sprite
   * const sprite = new AnimatedSprite({
   *     textures: [
   *         Texture.from('walk1.png'),
   *         Texture.from('walk2.png'),
   *         Texture.from('walk3.png')
   *     ],
   *     autoPlay: true
   * });
   *
   * // Stop at current frame
   * sprite.stop();
   *
   * // Stop at specific frame
   * sprite.gotoAndStop(1); // Stops at second frame
   *
   * // Stop and reset
   * sprite.stop();
   * sprite.currentFrame = 0;
   *
   * // Stop with completion check
   * if (sprite.playing) {
   *     sprite.stop();
   *     sprite.onComplete?.();
   * }
   * ```
   * @see {@link AnimatedSprite#play} For starting playback
   * @see {@link AnimatedSprite#gotoAndStop} For stopping at a specific frame
   * @see {@link AnimatedSprite#playing} For checking play state
   */
  stop() {
    if (!this._playing) {
      return;
    }
    this._playing = false;
    if (this._autoUpdate && this._isConnectedToTicker) {
      Ticker.shared.remove(this.update, this);
      this._isConnectedToTicker = false;
    }
  }
  /**
   * Starts or resumes the animation playback.
   * If the animation was previously stopped, it will continue from where it left off.
   * @example
   * ```ts
   * // Basic playback
   * const sprite = new AnimatedSprite({
   *     textures: [
   *         Texture.from('walk1.png'),
   *         Texture.from('walk2.png'),
   *     ],
   *     autoPlay: false
   * });
   * sprite.play();
   *
   * // Play after stopping
   * sprite.stop();
   * sprite.currentFrame = 0; // Reset to start
   * sprite.play(); // Play from beginning
   *
   * // Play with auto-update disabled
   * sprite.autoUpdate = false;
   * sprite.play();
   * app.ticker.add(() => {
   *     sprite.update(app.ticker); // Manual updates
   * });
   * ```
   * @see {@link AnimatedSprite#stop} For stopping playback
   * @see {@link AnimatedSprite#gotoAndPlay} For playing from a specific frame
   * @see {@link AnimatedSprite#playing} For checking play state
   */
  play() {
    if (this._playing) {
      return;
    }
    this._playing = true;
    if (this._autoUpdate && !this._isConnectedToTicker) {
      Ticker.shared.add(this.update, this, UPDATE_PRIORITY.HIGH);
      this._isConnectedToTicker = true;
    }
  }
  /**
   * Stops the AnimatedSprite and sets it to a specific frame.
   * @example
   * ```ts
   * // Create an animated sprite
   * const sprite = new AnimatedSprite({
   *     textures: [
   *         Texture.from('walk1.png'),
   *         Texture.from('walk2.png'),
   *         Texture.from('walk3.png'),
   *     ]
   * });
   *
   * // Go to specific frames
   * sprite.gotoAndStop(0);  // First frame
   * sprite.gotoAndStop(2);  // Third frame
   *
   * // Jump to last frame
   * sprite.gotoAndStop(sprite.totalFrames - 1);
   * ```
   * @param frameNumber - Frame index to stop at (0-based)
   * @throws {Error} If frameNumber is out of bounds
   * @see {@link AnimatedSprite#gotoAndPlay} For going to a frame and playing
   * @see {@link AnimatedSprite#currentFrame} For getting/setting current frame
   * @see {@link AnimatedSprite#totalFrames} For total number of frames
   */
  gotoAndStop(frameNumber) {
    this.stop();
    this.currentFrame = frameNumber;
  }
  /**
   * Goes to a specific frame and begins playing the AnimatedSprite from that point.
   * Combines frame navigation and playback start in one operation.
   * @example
   * ```ts
   * // Start from specific frame
   * sprite.gotoAndPlay(1); // Starts playing from second frame
   * ```
   * @param frameNumber - Frame index to start playing from (0-based)
   * @throws {Error} If frameNumber is out of bounds
   * @see {@link AnimatedSprite#gotoAndStop} For going to a frame without playing
   * @see {@link AnimatedSprite#play} For playing from current frame
   * @see {@link AnimatedSprite#currentFrame} For getting/setting current frame
   */
  gotoAndPlay(frameNumber) {
    this.currentFrame = frameNumber;
    this.play();
  }
  /**
   * Updates the object transform for rendering. This method handles animation timing, frame updates,
   * and manages looping behavior.
   * @example
   * ```ts
   * // Create an animated sprite with manual updates
   * const sprite = new AnimatedSprite({
   *     textures: [
   *         Texture.from('frame1.png'),
   *         Texture.from('frame2.png'),
   *         Texture.from('frame3.png')
   *     ],
   *     autoUpdate: false // Disable automatic updates
   * });
   *
   * // Manual update with app ticker
   * app.ticker.add((ticker) => {
   *     sprite.update(ticker);
   * });
   * ```
   * @param ticker - The ticker to use for updating the animation timing
   * @see {@link AnimatedSprite#autoUpdate} For controlling automatic updates
   * @see {@link AnimatedSprite#animationSpeed} For controlling animation speed
   * @see {@link Ticker} For timing system details
   */
  update(ticker) {
    if (!this._playing) {
      return;
    }
    const deltaTime = ticker.deltaTime;
    const elapsed = this.animationSpeed * deltaTime;
    const previousFrame = this.currentFrame;
    if (this._durations !== null) {
      let lag = this._currentTime % 1 * this._durations[this.currentFrame];
      lag += elapsed / 60 * 1e3;
      while (lag < 0) {
        this._currentTime--;
        lag += this._durations[this.currentFrame];
      }
      const sign = Math.sign(this.animationSpeed * deltaTime);
      this._currentTime = Math.floor(this._currentTime);
      while (lag >= this._durations[this.currentFrame]) {
        lag -= this._durations[this.currentFrame] * sign;
        this._currentTime += sign;
      }
      this._currentTime += lag / this._durations[this.currentFrame];
    } else {
      this._currentTime += elapsed;
    }
    if (this._currentTime < 0 && !this.loop) {
      this.gotoAndStop(0);
      if (this.onComplete) {
        this.onComplete();
      }
    } else if (this._currentTime >= this._textures.length && !this.loop) {
      this.gotoAndStop(this._textures.length - 1);
      if (this.onComplete) {
        this.onComplete();
      }
    } else if (previousFrame !== this.currentFrame) {
      if (this.loop && this.onLoop) {
        if (this.animationSpeed > 0 && this.currentFrame < previousFrame || this.animationSpeed < 0 && this.currentFrame > previousFrame) {
          this.onLoop();
        }
      }
      this._updateTexture();
    }
  }
  /** Updates the displayed texture to match the current frame index. */
  _updateTexture() {
    const currentFrame = this.currentFrame;
    if (this._previousFrame === currentFrame) {
      return;
    }
    this._previousFrame = currentFrame;
    this.texture = this._textures[currentFrame];
    if (this.updateAnchor && this.texture.defaultAnchor) {
      this.anchor.copyFrom(this.texture.defaultAnchor);
    }
    if (this.onFrameChange) {
      this.onFrameChange(this.currentFrame);
    }
  }
  /**
   * Stops the AnimatedSprite and destroys it.
   * This method stops the animation playback, removes it from the ticker,
   * and cleans up any resources associated with the sprite.
   * @param options - Options for destroying the sprite, such as whether to remove from parent
   * @example
   * ```ts
   * // Destroy the sprite when done
   * sprite.destroy();
   * // Or with options
   * sprite.destroy({ children: true, texture: true, textureSource: true });
   * ```
   */
  destroy(options = false) {
    const destroyTexture = typeof options === "boolean" ? options : options?.texture;
    if (destroyTexture) {
      const destroyTextureSource = typeof options === "boolean" ? options : options?.textureSource;
      this._textures.forEach((texture) => {
        if (this.texture !== texture) {
          texture.destroy(destroyTextureSource);
        }
      });
    }
    this._textures = [];
    this._durations = null;
    this.stop();
    super.destroy(options);
    this.onComplete = null;
    this.onFrameChange = null;
    this.onLoop = null;
  }
  /**
   * A short hand way of creating an AnimatedSprite from an array of frame ids.
   * Uses texture frames from the cache to create an animation sequence.
   * @example
   * ```ts
   * // Create from frame IDs
   * const frameIds = [
   *     'walk_001.png',
   *     'walk_002.png',
   *     'walk_003.png'
   * ];
   *
   * const walkingAnimation = AnimatedSprite.fromFrames(frameIds);
   * walkingAnimation.play();
   * ```
   * @param frames - The array of frame ids to use for the animation
   * @returns A new animated sprite using the frames
   * @see {@link Texture.from} For texture creation from frames
   * @see {@link Spritesheet} For loading spritesheets
   */
  static fromFrames(frames) {
    const textures = [];
    for (let i = 0; i < frames.length; ++i) {
      textures.push(Texture.from(frames[i]));
    }
    return new AnimatedSprite(textures);
  }
  /**
   * A short hand way of creating an AnimatedSprite from an array of image urls.
   * Each image will be used as a frame in the animation.
   * @example
   * ```ts
   * // Create from image URLs
   * const images = [
   *     'assets/walk1.png',
   *     'assets/walk2.png',
   *     'assets/walk3.png'
   * ];
   *
   * const walkingSprite = AnimatedSprite.fromImages(images);
   * walkingSprite.play();
   * ```
   * @param images - The array of image urls to use as frames
   * @returns A new animated sprite using the images as frames
   * @see {@link Assets} For asset loading and management
   * @see {@link Texture.from} For texture creation from images
   */
  static fromImages(images) {
    const textures = [];
    for (let i = 0; i < images.length; ++i) {
      textures.push(Texture.from(images[i]));
    }
    return new AnimatedSprite(textures);
  }
  /**
   * The total number of frames in the AnimatedSprite. This is the same as number of textures
   * assigned to the AnimatedSprite.
   * @example
   * ```ts
   * // Create an animated sprite
   * const sprite = new AnimatedSprite({
   *     textures: [
   *         Texture.from('frame1.png'),
   *         Texture.from('frame2.png'),
   *         Texture.from('frame3.png')
   *     ]
   * });
   *
   * // Get total frames
   * console.log(sprite.totalFrames); // Outputs: 3
   *
   * // Use with frame navigation
   * sprite.gotoAndStop(sprite.totalFrames - 1); // Go to last frame
   * ```
   * @readonly
   * @see {@link AnimatedSprite#currentFrame} For the current frame index
   * @see {@link AnimatedSprite#textures} For the array of textures
   * @returns {number} The total number of frames
   */
  get totalFrames() {
    return this._textures.length;
  }
  /**
   * The array of textures or frame objects used for the animation sequence.
   * Can be set to either an array of Textures or an array of FrameObjects with custom timing.
   * @example
   * ```ts
   * // Update textures at runtime
   * sprite.textures = [
   *     Texture.from('run1.png'),
   *     Texture.from('run2.png')
   * ];
   *
   * // Use custom frame timing
   * sprite.textures = [
   *     { texture: Texture.from('explosion1.png'), time: 100 },
   *     { texture: Texture.from('explosion2.png'), time: 200 },
   *     { texture: Texture.from('explosion3.png'), time: 300 }
   * ];
   *
   * // Use with spritesheet
   * const sheet = await Assets.load('animations.json');
   * sprite.textures = sheet.animations['walk'];
   * ```
   * @type {AnimatedSpriteFrames}
   * @see {@link FrameObject} For frame timing options
   * @see {@link Spritesheet} For loading from spritesheets
   */
  get textures() {
    return this._textures;
  }
  set textures(value) {
    if (value[0] instanceof Texture) {
      this._textures = value;
      this._durations = null;
    } else {
      this._textures = [];
      this._durations = [];
      for (let i = 0; i < value.length; i++) {
        this._textures.push(value[i].texture);
        this._durations.push(value[i].time);
      }
    }
    this._previousFrame = null;
    this.gotoAndStop(0);
    this._updateTexture();
  }
  /**
   * Gets or sets the current frame index of the animation.
   * When setting, the value will be clamped between 0 and totalFrames - 1.
   * @example
   * ```ts
   * // Create an animated sprite
   * const sprite = new AnimatedSprite({
   *     textures: [
   *         Texture.from('walk1.png'),
   *         Texture.from('walk2.png'),
   *         Texture.from('walk3.png')
   *     ]
   * });
   *
   * // Get current frame
   * console.log(sprite.currentFrame); // 0
   *
   * // Set specific frame
   * sprite.currentFrame = 1; // Show second frame
   *
   * // Use with frame callbacks
   * sprite.onFrameChange = (frame) => {
   *     console.log(`Now showing frame: ${frame}`);
   * };
   * sprite.currentFrame = 2;
   * ```
   * @throws {Error} If attempting to set a frame index out of bounds
   * @see {@link AnimatedSprite#totalFrames} For the total number of frames
   * @see {@link AnimatedSprite#gotoAndPlay} For playing from a specific frame
   * @see {@link AnimatedSprite#gotoAndStop} For stopping at a specific frame
   */
  get currentFrame() {
    let currentFrame = Math.floor(this._currentTime) % this._textures.length;
    if (currentFrame < 0) {
      currentFrame += this._textures.length;
    }
    return currentFrame;
  }
  set currentFrame(value) {
    if (value < 0 || value > this.totalFrames - 1) {
      throw new Error(`[AnimatedSprite]: Invalid frame index value ${value}, expected to be between 0 and totalFrames ${this.totalFrames}.`);
    }
    const previousFrame = this.currentFrame;
    this._currentTime = value;
    if (previousFrame !== this.currentFrame) {
      this._updateTexture();
    }
  }
  /**
   * Indicates if the AnimatedSprite is currently playing.
   * This is a read-only property that reflects the current playback state.
   * @example
   * ```ts
   * // Check if animation is playing
   * console.log('Playing:', sprite.playing); // true
   *
   * // Use with play control
   * if (!sprite.playing) {
   *     sprite.play();
   * }
   * ```
   * @readonly
   * @returns {boolean} True if the animation is currently playing
   * @see {@link AnimatedSprite#play} For starting playback
   * @see {@link AnimatedSprite#stop} For stopping playback
   * @see {@link AnimatedSprite#loop} For controlling looping behavior
   */
  get playing() {
    return this._playing;
  }
  /**
   * Controls whether the animation automatically updates using the shared ticker.
   * When enabled, the animation will update on each frame. When disabled, you must
   * manually call update() to advance the animation.
   * @example
   * ```ts
   * // Create sprite with auto-update disabled
   * const sprite = new AnimatedSprite({
   *     textures: [],
   *     autoUpdate: false
   * });
   *
   * // Manual update with app ticker
   * app.ticker.add((ticker) => {
   *     sprite.update(ticker);
   * });
   *
   * // Enable auto-update later
   * sprite.autoUpdate = true;
   * ```
   * @default true
   * @see {@link AnimatedSprite#update} For manual animation updates
   * @see {@link Ticker} For the timing system
   */
  get autoUpdate() {
    return this._autoUpdate;
  }
  set autoUpdate(value) {
    if (value !== this._autoUpdate) {
      this._autoUpdate = value;
      if (!this._autoUpdate && this._isConnectedToTicker) {
        Ticker.shared.remove(this.update, this);
        this._isConnectedToTicker = false;
      } else if (this._autoUpdate && !this._isConnectedToTicker && this._playing) {
        Ticker.shared.add(this.update, this);
        this._isConnectedToTicker = true;
      }
    }
  }
}
const FLIPPED_H_FLAG = 2147483648;
const FLIPPED_V_FLAG = 1073741824;
const FLIPPED_D_FLAG = 536870912;
const TILE_ID_MASK = 536870911;
const TILE_LAYERS = ["floor", "walls", "furniture-below", "furniture-above"];
const COLLISION_LAYER = "collision";
const SPAWN_POINTS_LAYER = "spawn-points";
const ZONES_LAYER = "zones";
class TiledMapRenderer {
  constructor(mapData, tilesetTextures) {
    this.mapData = mapData;
    this.tilesetTextures = tilesetTextures;
    this.width = mapData.width;
    this.height = mapData.height;
    this.tileSize = mapData.tilewidth;
    this.rootContainer = new Container();
    this.rootContainer.once("destroyed", () => {
      for (const frame of this.tileFrames.values()) frame.destroy(false);
      this.tileFrames.clear();
      for (const tex of this.tilesetTextures) tex?.destroy(true);
    });
    this.characterContainer = new Container();
    this.characterContainer.sortableChildren = true;
    this.parseCollisionLayer();
    this.parseSpawnPoints();
    this.markWalkableSpawnPoints();
    this.parseZones();
    this.buildTileLayers();
  }
  width;
  height;
  tileSize;
  tileCount = 0;
  walkabilityGrid = [];
  spawnPoints = /* @__PURE__ */ new Map();
  zones = /* @__PURE__ */ new Map();
  characterContainer;
  rootContainer;
  static WALKABLE_SPAWN_PREFIXES = ["desk-", "pc-", "warroom-", "entrance"];
  getContainer() {
    return this.rootContainer;
  }
  getCharacterContainer() {
    return this.characterContainer;
  }
  isWalkable(tx, ty) {
    if (tx < 0 || ty < 0 || tx >= this.width || ty >= this.height) return false;
    return this.walkabilityGrid[ty][tx];
  }
  tileToPixel(tx, ty) {
    return { x: tx * this.tileSize, y: ty * this.tileSize };
  }
  pixelToTile(px, py) {
    return { x: Math.floor(px / this.tileSize), y: Math.floor(py / this.tileSize) };
  }
  getSpawnPoint(name) {
    return this.spawnPoints.get(name);
  }
  getAllSpawnPoints() {
    return this.spawnPoints;
  }
  getZone(name) {
    return this.zones.get(name);
  }
  getAllZones() {
    return this.zones;
  }
  /** The (flip-stripped) gid painted at a tile of a layer, 0 when empty.
   *  Lets the scene locate furniture by art — e.g. each desk's monitor block. */
  gidAt(layerName, tx, ty) {
    const layer = this.findLayer(layerName, "tilelayer");
    if (!layer?.data || tx < 0 || ty < 0 || tx >= this.width || ty >= this.height) return 0;
    return (layer.data[ty * this.width + tx] ?? 0) & TILE_ID_MASK;
  }
  // The map owns one frame per tile ID. Each frame listens for source
  // resizes until destroyed, even after the last desk using it disappears.
  tileFrames = new Map();
  textureForGid(gid) {
    const tileId = gid & TILE_ID_MASK;
    if (tileId === 0) return void 0;
    const cached = this.tileFrames.get(tileId);
    if (cached) return cached;
    const resolved = this.resolveTileset(tileId);
    if (!resolved) return void 0;
    const { tileset, texture } = resolved;
    const cols = tileset.columns ?? 16;
    const tw = tileset.tilewidth ?? this.tileSize;
    const th = tileset.tileheight ?? this.tileSize;
    const localId = tileId - tileset.firstgid;
    const frame = new Rectangle(localId % cols * tw, Math.floor(localId / cols) * th, tw, th);
    const tile = new Texture({ source: texture.source, frame });
    this.tileFrames.set(tileId, tile);
    return tile;
  }
  parseCollisionLayer() {
    const layer = this.findLayer(COLLISION_LAYER, "tilelayer");
    this.walkabilityGrid = Array.from({ length: this.height }, () => Array(this.width).fill(true));
    if (!layer?.data) return;
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const rawId = layer.data[y * this.width + x];
        if ((rawId & TILE_ID_MASK) !== 0) this.walkabilityGrid[y][x] = false;
      }
    }
  }
  parseSpawnPoints() {
    const layer = this.findLayer(SPAWN_POINTS_LAYER, "objectgroup");
    if (!layer?.objects) return;
    for (const obj of layer.objects) {
      this.spawnPoints.set(obj.name, {
        x: Math.floor(obj.x / this.tileSize),
        y: Math.floor(obj.y / this.tileSize)
      });
    }
  }
  /** Force seat/desk tiles walkable so agents can path onto them even though
   *  the underlying chair/desk tile is non-walkable in the collision layer. */
  markWalkableSpawnPoints() {
    for (const [name, point] of this.spawnPoints) {
      if (!TiledMapRenderer.WALKABLE_SPAWN_PREFIXES.some((p) => name.startsWith(p))) continue;
      if (point.y >= 0 && point.y < this.height && point.x >= 0 && point.x < this.width) {
        this.walkabilityGrid[point.y][point.x] = true;
      }
    }
  }
  parseZones() {
    const layer = this.findLayer(ZONES_LAYER, "objectgroup");
    if (!layer?.objects) return;
    for (const obj of layer.objects) {
      this.zones.set(obj.name, {
        x: Math.floor(obj.x / this.tileSize),
        y: Math.floor(obj.y / this.tileSize),
        width: Math.floor((obj.width ?? 0) / this.tileSize),
        height: Math.floor((obj.height ?? 0) / this.tileSize)
      });
    }
  }
  resolveTileset(tileId) {
    for (let i = this.mapData.tilesets.length - 1; i >= 0; i--) {
      if (tileId >= this.mapData.tilesets[i].firstgid) {
        return { tileset: this.mapData.tilesets[i], texture: this.tilesetTextures[i] };
      }
    }
    return void 0;
  }
  buildTileLayers() {
    if (this.mapData.tilesets.length === 0) return;
    // Keep the static tiles separate from chairs that overlap the cast.
    const tiles = new Container({ isRenderGroup: true });
    this.tiles = tiles;
    this.rootContainer.addChild(tiles);
    for (const layerName of TILE_LAYERS) {
      const layer = this.findLayer(layerName, "tilelayer");
      const container = new Container();
      container.label = layerName;
      if (layer?.data) {
        for (let y = 0; y < this.height; y++) {
          for (let x = 0; x < this.width; x++) {
            const raw = layer.data[y * this.width + x];
            if (raw === 0) continue;
            const flippedH = (raw & FLIPPED_H_FLAG) !== 0;
            const flippedV = (raw & FLIPPED_V_FLAG) !== 0;
            const flippedD = (raw & FLIPPED_D_FLAG) !== 0;
            const tile = this.textureForGid(raw);
            if (!tile) continue;
            const sprite = new Sprite(tile);
            if (flippedH || flippedV || flippedD) {
              sprite.anchor.set(0.5, 0.5);
              sprite.x = x * this.tileSize + this.tileSize / 2;
              sprite.y = y * this.tileSize + this.tileSize / 2;
              if (flippedD) {
                if (flippedH && !flippedV) {
                  sprite.rotation = Math.PI / 2;
                } else if (!flippedH && flippedV) {
                  sprite.rotation = -Math.PI / 2;
                } else if (flippedH && flippedV) {
                  sprite.rotation = Math.PI / 2;
                  sprite.scale.y = -1;
                } else {
                  sprite.rotation = Math.PI / 2;
                  sprite.scale.x = -1;
                }
              } else {
                if (flippedH) sprite.scale.x = -1;
                if (flippedV) sprite.scale.y = -1;
              }
            } else {
              sprite.x = x * this.tileSize;
              sprite.y = y * this.tileSize;
            }
            // Centre the two halves on the blocked tile, in front of passing shoes.
            if (raw === 297 || raw === 281) {
              const base = raw === 281 ? y + 1 : y;
              if (this.isWalkable(x, base - 1)) sprite.y += 7;
              sprite.zIndex = (base + 1) * this.tileSize - 1;
              sprite.eventMode = "none";
              this.characterContainer.addChild(sprite);
            } else if (layerName === "furniture-above" && raw === 1650 && this.gidAt("furniture-below", x, y + 1) === 305) {
              sprite.y += 8;
              sprite.zIndex = (y + 1) * this.tileSize + 9;
              sprite.eventMode = "none";
              this.characterContainer.addChild(sprite);
            } else if (layerName === "furniture-above" && raw === 258 && this.gidAt("furniture-below", x, y + 1) === 274) {
              const th = tile.frame.height;
              sprite.height = th - 4;
              sprite.y += 4;
              sprite.zIndex = (y + 2) * th - 1;
              sprite.eventMode = "none";
              this.characterContainer.addChild(sprite);
            } else {
              container.addChild(sprite);
              this.tileCount++;
            }
          }
        }
      }
      tiles.addChild(container);
    }
    this.rootContainer.addChild(this.characterContainer);
  }
  findLayer(name, type) {
    return this.mapData.layers.find((l) => l.name === name && l.type === type);
  }
}
function timeScaledLerp(perFrame, dt, refHz = 60) {
  if (!(dt > 0)) return 0;
  return 1 - Math.pow(1 - perFrame, dt * refHz);
}
const LERP_SPEED = 0.08;
const REF_HZ = 60;
class Camera {
  container;
  currentX = 0;
  currentY = 0;
  currentZoom = 1;
  targetX = 0;
  targetY = 0;
  targetZoom = 1;
  viewWidth = 960;
  viewHeight = 800;
  mapWidth = 640;
  mapHeight = 480;
  // M30-261: the part of the map that holds art; fitted and centred. The whole map unless setArt says less.
  artX = 0;
  artY = 0;
  artW = 640;
  artH = 480;
  manualOverride = false;
  nudgeOffsetX = 0;
  nudgeOffsetY = 0;
  nudgeElapsed = 0;
  nudgeDuration = 0;
  nudgeStrength = 0.4;
  constructor(container) {
    this.container = container;
  }
  setMapSize(width, height) {
    this.mapWidth = width;
    this.mapHeight = height;
    this.artX = 0;
    this.artY = 0;
    this.artW = width;
    this.artH = height;
  }
  /** The art's box in map px (after setMapSize); clamped to the map. */
  setArt(x, y, w, h) {
    this.artX = Math.max(0, x);
    this.artY = Math.max(0, y);
    this.artW = Math.min(w, this.mapWidth - this.artX);
    this.artH = Math.min(h, this.mapHeight - this.artY);
  }
  setViewSize(width, height) {
    this.viewWidth = width;
    this.viewHeight = height;
    if (!this.manualOverride) this.fitToScreen();
  }
  getMinZoom() {
    if (this.viewWidth === 0 || this.viewHeight === 0) return 1;
    return Math.min(this.viewWidth / this.artW, this.viewHeight / this.artH);
  }
  /** Fit the whole art to the viewport, centered. */
  fitToScreen() {
    this.manualOverride = false;
    this.targetX = this.artX + this.artW / 2;
    this.targetY = this.artY + this.artH / 2;
    this.targetZoom = this.getMinZoom();
  }
  /** Pan/zoom toward a world point (used when an agent is selected). */
  focusOn(worldX, worldY, zoom) {
    this.manualOverride = true;
    this.targetX = worldX;
    this.targetY = worldY;
    this.targetZoom = Math.max(this.getMinZoom(), Math.min(4, zoom ?? this.currentZoom));
  }
  /** A gentle, decaying pan toward a world point without taking manual control. */
  nudgeToward(worldX, worldY, duration = 1200) {
    if (this.manualOverride) return;
    this.nudgeOffsetX = (worldX - this.targetX) * this.nudgeStrength;
    this.nudgeOffsetY = (worldY - this.targetY) * this.nudgeStrength;
    this.nudgeElapsed = 0;
    this.nudgeDuration = duration / 1e3;
  }
  /** Be where the camera is going, at once: a paused floor draws one frame, and the 1.6 s ease of a new fit
   *  would leave that frame half way, zoomed out on a dark field (Kevin, b6j). */
  snapToTarget() {
    this.currentX = this.targetX;
    this.currentY = this.targetY;
    this.currentZoom = this.targetZoom;
    this.nudgeDuration = 0;
    this.nudgeOffsetX = 0;
    this.nudgeOffsetY = 0;
  }
  update(dt) {
    const k = timeScaledLerp(LERP_SPEED, dt, REF_HZ);
    this.currentX += (this.targetX - this.currentX) * k;
    this.currentY += (this.targetY - this.currentY) * k;
    this.currentZoom += (this.targetZoom - this.currentZoom) * k;
    if (this.nudgeDuration > 0) {
      this.nudgeElapsed += dt;
      const t = Math.min(this.nudgeElapsed / this.nudgeDuration, 1);
      const ease = (1 - t) * dt * REF_HZ;
      this.currentX += this.nudgeOffsetX * ease;
      this.currentY += this.nudgeOffsetY * ease;
      if (t >= 1) {
        this.nudgeDuration = 0;
        this.nudgeOffsetX = 0;
        this.nudgeOffsetY = 0;
      }
    }
    // Writing a temporary pan invalidates the entire world even if the
    // final, clamped position is unchanged. Commit only the fitted values.
    const z = this.currentZoom;
    this.container.scale.set(z);
    const x = this.viewWidth / 2 - this.currentX * z;
    const y = this.viewHeight / 2 - this.currentY * z;
    const scaledW = this.artW * z;
    const scaledH = this.artH * z;
    if (scaledW <= this.viewWidth) {
      this.container.x = (this.viewWidth - scaledW) / 2 - this.artX * z;
    } else {
      this.container.x = Math.min(-this.artX * z, Math.max(this.viewWidth - (this.artX + this.artW) * z, x));
    }
    if (scaledH <= this.viewHeight) {
      this.container.y = (this.viewHeight - scaledH) / 2 - this.artY * z;
    } else {
      this.container.y = Math.min(-this.artY * z, Math.max(this.viewHeight - (this.artY + this.artH) * z, y));
    }
  }
}
const DIRECTION_ROW = {
  down: 0,
  up: 1,
  right: 2,
  left: 2
};
const ANIM_FRAMES = {
  walk: [0, 1, 0, 2],
  seated: [3],
  idle: [0]
};
const CHAR_SCALE = 1.08;
// These subtrees own their drawing contexts and text styles. Pixi needs
// explicit flags when destroying children. Atlas and cast textures are shared.
const FLOOR_DESTROY = { children: true, context: true, style: true };
class CharacterSprite {
  container;
  sprite;
  frames;
  currentDirection = "down";
  currentAnim = "idle";
  frameSpeed = 0.15;
  frameW;
  frameH;
  cropMask = null;
  constructor(frames, canvas) {
    this.canvas = canvas;
    this.frames = frames;
    this.container = new Container();
    const initialFrames = this.getFrames("down", "idle");
    this.sprite = new AnimatedSprite(initialFrames);
    this.sprite.anchor.set(0.5, 1);
    this.sprite.animationSpeed = this.frameSpeed;
    this.sprite.autoUpdate = false;
    this.sprite.play();
    this.frameW = this.sprite.texture.frame.width || this.sprite.width || 16;
    this.frameH = this.sprite.texture.frame.height || this.sprite.height || 32;
    this.container.addChild(this.sprite);
    this.container.scale.set(CHAR_SCALE);
    // A scene teardown destroys the container directly. Return the stencil
    // before Pixi destroys its mask, including when a seated guest leaves.
    this.container.once("destroyed", () => { this.sprite.mask = null; });
    this.sprite.once("destroyed", () => this.frames.release?.());
  }
  /**
   * Crop `cropPx` off the bottom of the sprite (the legs) so a seated agent
   * reads as tucked under the desk instead of standing on top of it. Pass 0 to
   * clear the crop (standing / walking). The mask only covers the sprite, so
   * status glyphs / bubbles parented elsewhere are unaffected.
   */
  setSeatedCrop(cropPx) {
    if (this.cropPx === cropPx) return;
    this.cropPx = cropPx;
    if (this.canvas) {
      // A Canvas avatar is a single upright quad. Trim its source and
      // destination together instead of rebuilding a stencil on every draw.
      this.sprite.floorCrop = cropPx;
      this.sprite.onViewUpdate();
      return;
    }
    if (cropPx <= 0) {
      if (this.cropMask) {
        this.sprite.mask = null;
        this.cropMask.visible = false;
      }
      return;
    }
    if (!this.cropMask) {
      this.cropMask = new Graphics();
      this.container.addChild(this.cropMask);
    }
    const w = this.frameW;
    const h = this.frameH;
    this.cropMask.clear();
    this.cropMask.rect(-w / 2 - 2, -h - 2, w + 4, h - cropPx + 2).fill(16777215);
    this.cropMask.visible = true;
    this.sprite.mask = this.cropMask;
  }
  /** Swap the whole frame grid (an edited custom avatar). Direction, animation
   *  and the seat crop are kept; the sprite keeps playing on the new textures. */
  replaceFrames(frames) {
    const previous = this.frames;
    this.frames = frames;
    this.sprite.textures = this.getFrames(this.currentDirection, this.currentAnim);
    previous.release?.();
    this.sprite.play();
  }
  /** Advance the walk/idle cycle by `dt` seconds.
   *
   *  AnimatedSprite.update() reads exactly one field off what it is handed —
   *  `deltaTime`, in 60 Hz frames — so a reused scratch object drives it without
   *  allocating per character per frame or owning a second Ticker. */
  advance(dt) {
    CharacterSprite.beat.deltaTime = dt * 60;
    this.sprite.update(CharacterSprite.beat);
  }
  static beat = { deltaTime: 0 };
  getFrames(direction, anim) {
    const row = DIRECTION_ROW[direction];
    return ANIM_FRAMES[anim].map((col) => this.frames[row][col]);
  }
  pose = "";
  nodding = false;
  setPose(pose, nod = false) {
    if (!this.frames.pose) return;
    const resting = !pose && !nod;
    if (pose === this.pose && nod === this.nodding && (resting || this.sprite.texture === this.poseTexture)) return;
    this.nodding = nod;
    this.pose = pose;
    const col = ANIM_FRAMES[this.currentAnim][this.sprite.currentFrame];
    const row = DIRECTION_ROW[this.currentDirection];
    if (resting) {
      this.sprite.texture = this.frames[row][col];
      return;
    }
    // Reuse one native-size texture, even as walk phases change underneath a wave.
    if (!this.poseTexture) {
      this.poseImage = new ImageData(SCENE_W, SCENE_H);
      this.poseTexture = bufToTexture(this.poseImage.data);
      this.poseCtx = this.poseTexture.source.resource.getContext("2d");
      this.sprite.once("destroyed", () => this.poseTexture.destroy(true));
    }
    this.frames.pose(col === 3 ? "seated" : col, row === 1, pose, this.poseImage.data, nod);
    this.poseCtx.putImageData(this.poseImage, 0, 0);
    this.poseTexture.source.update();
    if (this.sprite.texture === this.poseTexture) this.sprite.onViewUpdate();
    this.sprite.texture = this.poseTexture;
  }
  setAnimation(anim, direction) {
    if (anim === this.currentAnim && direction === this.currentDirection) return;
    this.currentAnim = anim;
    this.currentDirection = direction;
    this.sprite.textures = this.getFrames(direction, anim);
    this.sprite.scale.x = direction === "left" ? -1 : 1;
    this.sprite.animationSpeed = anim === "walk" ? 0.15 : anim === "idle" ? 0.08 : 0.06;
    this.sprite.play();
  }
  setPosition(x, y) {
    this.container.x = x;
    this.container.y = y;
  }
  setAlpha(alpha) {
    this.container.alpha = alpha;
  }
  destroy() {
    this.container.destroy(FLOOR_DESTROY);
  }
}
function advanceAlongPath(x, y, path, toPixel, budget) {
  let remaining = Math.max(0, budget);
  let consumed = 0;
  for (const waypoint of path) {
    const target = toPixel(waypoint);
    const dx = target.x - x;
    const dy = target.y - y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist <= remaining) {
      x = target.x;
      y = target.y;
      remaining -= dist;
      consumed++;
      continue;
    }
    x += dx / dist * remaining;
    y += dy / dist * remaining;
    remaining = 0;
    break;
  }
  return { x, y, consumed, leftover: remaining };
}
const PADDING_X = 6;
const PADDING_Y = 3;
const CORNER_RADIUS = 5;
const MAX_WIDTH = 150;
const FILL_COLOR = colors.cream[50];
const OUTLINE_COLOR = colors.ink[900];
const TEXT_COLOR = "#3d2e4a";
const FONT_SIZE = 12;
const RENDER_SCALE = 0.5;
const OFFSET_Y = -38;
const FADE_IN_DURATION = 0.15;
const FADE_OUT_DURATION = 0.3;
const LINGER_DURATION = 1.2;
const DOTS_CYCLE_SPEED = 0.45;
const WRAP_WIDTH = MAX_WIDTH / RENDER_SCALE - PADDING_X * 2;
const MAX_CHARS = 160;
class ThoughtBubble {
  container;
  inner;
  bg;
  tail;
  label;
  state = "hidden";
  fadeElapsed = 0;
  lingerElapsed = 0;
  bgW = 0;
  bgH = 0;
  isThinking = false;
  dotsElapsed = 0;
  dotsPhase = 0;
  lastKey = "";
  // Extra upward shift (px) applied on top of OFFSET_Y so two nearby bubbles can
  // stack instead of overlapping. Set each frame by the scene's overlap pass.
  extraLift = 0;
  // Current camera zoom. The bubble lives inside the zoomed world container, so
  // when the window shrinks (fit-to-screen zoom < 1) the text used to scale
  // down with the map and turn into ragged mush. Counter-scale so the bubble
  // never renders below its designed 1:1 screen size; at zoom ≥ 1 it keeps
  // scaling with the world as before.
  zoom = 1;
  // World bounds (map size in px). An avatar near the map edge — Michael's CEO
  // room sits in the top-left corner — would otherwise push its cloud out of
  // the visible world. setPosition clamps the rect back inside, tooltip-style.
  boundsW = 0;
  boundsH = 0;
  boundsX = 0;
  boundsY = 0;
  constructor() {
    this.container = new Container();
    this.container.zIndex = 1e5;
    this.container.eventMode = "none";
    this.container.alpha = 0;
    this.container.visible = false;
    this.inner = new Container();
    this.inner.scale.set(RENDER_SCALE);
    this.container.addChild(this.inner);
    this.tail = new Graphics();
    this.bg = new Graphics();
    this.label = new Text({
      text: "",
      style: {
        fontSize: FONT_SIZE,
        fontWeight: "bold",
        fill: TEXT_COLOR,
        fontFamily: "monospace",
        align: "left",
        wordWrap: true,
        wordWrapWidth: WRAP_WIDTH,
        breakWords: true
      }
    });
    this.label.x = PADDING_X;
    this.label.y = PADDING_Y;
    this.inner.addChild(this.tail, this.bg, this.label);
  }
  /** Show the current activity. Empty text → an animated "…" (model thinking).
   *  `tool` (an agent's `carrying`) prefixes a small glyph when present. */
  show(text, tool, speech = false) {
    const key = `${speech}|${tool ?? ""}|${text ?? ""}`;
    if (this.state !== "hidden" && this.lastKey === key) {
      this.reveal();
      return;
    }
    this.lastKey = key;
    this.speech = speech;
    this.container.scale.set(this.compensation());
    text = bubbleText(text);
    this.isThinking = !text;
    if (this.isThinking) {
      this.dotsElapsed = 0;
      this.dotsPhase = 0;
      fitBubbleText(this.label, ".", false);
    } else {
      const display = tool ? `${toolIcon(tool)} ${text}` : text;
      const caption = display.length > MAX_CHARS ? display.slice(0, MAX_CHARS - 1).trimEnd() + "…" : display;
      fitBubbleText(this.label, caption, speech);
    }
    this.redraw();
    this.reveal();
  }
  reveal() {
    if (this.state === "hidden" || this.state === "fading-out") {
      this.state = "fading-in";
      this.fadeElapsed = 0;
      this.container.visible = true;
    } else {
      this.state = "visible";
      this.container.alpha = 1;
    }
    this.lingerElapsed = 0;
  }
  /** Begin fading out (after a short linger) — call when the agent goes quiet. */
  startLinger() {
    if (this.state === "hidden") return;
    this.state = "lingering";
    this.lingerElapsed = 0;
  }
  /** Update for the camera zoom: keep the bubble's SCREEN size from dropping
   *  below 1:1 by counter-scaling while the world is zoomed out. */
  setZoom(z) {
    if (!(z > 0) || z === this.zoom) return;
    this.zoom = z;
    this.container.scale.set(this.compensation());
  }
  /** World-units multiplier that cancels a < 1 camera zoom (1 at zoom ≥ 1). */
  compensation() {
    return Math.max(1, (this.speech ? 1.75 : 1) / this.zoom);
  }
  /** The world rect the bubble must stay inside, in map px: the map, or the part shown inside the edge (M30-261). */
  setBounds(w, h, x = 0, y = 0) {
    this.boundsW = w;
    this.boundsH = h;
    this.boundsX = x;
    this.boundsY = y;
  }
  setPosition(px, py, rear) {
    const rect = this.getLayout(px, py, rear);
    if (!rect) return;
    const { x, y, w, beside } = rect;
    this.container.x = Math.round(x);
    this.container.y = Math.round(Math.max(this.boundsY + 1, y - this.extraLift));
    const scale = w / this.bgW;
    if (this.speech) {
      const tip = Math.max(8, Math.min(this.bgW - 8, (px - x - (rear ? 13 : 0)) / scale));
      this.tail.x = Math.round(tip - this.bgW / 2);
    } else {
      // The monitor is directly above the head. Wrap the dots around its
      // left bezel, keeping their distance to the speaker fixed under zoom.
      const tall = !!rear && !beside;
      if (this.tall !== tall) {
        this.tall = tall;
        this.drawDots();
      }
      this.tail.position.set((px - x - (beside ? 14 : rear ? 13 : 4)) / scale, this.bgH);
      this.tail.scale.set(RENDER_SCALE / scale);
    }
  }
  /** Extra upward shift (px), set by the scene's bubble-overlap pass. */
  setLift(px) {
    this.extraLift = px;
  }
  /** The bubble's base screen rect (ignoring any lift) for a given anchor, or
   *  null when hidden. Used by the scene to detect and resolve overlaps. */
  getLayout(px, py, rear) {
    if (this.state === "hidden") return null;
    const comp = this.compensation();
    const w = this.bgW * RENDER_SCALE * comp;
    const h = this.bgH * RENDER_SCALE * comp;
    // A 64px desk pitch leaves 42px between the two screen margins.
    const beside = (this.speech === "beside" || rear && !this.speech && w <= 42) && px - w - 11 > this.boundsX;
    let x = beside ? px - w - 11 : px - w / 2 - (rear ? 11 : 0);
    let y = this.speech === "below" ? py + 2 : py + (beside ? -30 : rear ? -48 : OFFSET_Y) - h;
    if (this.boundsW > 0) {
      const x0 = this.boundsX + 1, y0 = this.boundsY + 1;
      x = Math.min(Math.max(x, x0), Math.max(x0, this.boundsX + this.boundsW - w - 1));
      y = Math.min(Math.max(y, y0), Math.max(y0, this.boundsY + this.boundsH - h - 1));
    }
    const r = this.layout;
    if (r && r.x === x && r.y === y && r.w === w && r.h === h && r.beside === beside) return r;
    return this.layout = { x, y, w, h, beside };
  }
  hide() {
    // A hidden label otherwise keeps its last full text canvas per resident.
    if (this.state !== "hidden") this.label.unload();
    this.state = "hidden";
    this.lastKey = "";
    this.isThinking = false;
    this.container.alpha = 0;
    this.container.visible = false;
  }
  isHidden() {
    return this.state === "hidden";
  }
  update(dt) {
    if (this.isThinking && (this.state === "visible" || this.state === "fading-in")) {
      this.dotsElapsed += dt;
      const newPhase = Math.floor(this.dotsElapsed / DOTS_CYCLE_SPEED) % 3;
      if (newPhase !== this.dotsPhase) {
        this.dotsPhase = newPhase;
        this.label.text = [".", "..", "..."][this.dotsPhase];
        this.redraw();
      }
    }
    switch (this.state) {
      case "fading-in": {
        this.fadeElapsed += dt;
        const t = Math.min(this.fadeElapsed / FADE_IN_DURATION, 1);
        this.container.alpha = t;
        if (t >= 1) this.state = "visible";
        break;
      }
      case "lingering": {
        this.lingerElapsed += dt;
        if (this.lingerElapsed >= LINGER_DURATION) {
          this.state = "fading-out";
          this.fadeElapsed = 0;
        }
        break;
      }
      case "fading-out": {
        this.fadeElapsed += dt;
        const t = Math.min(this.fadeElapsed / FADE_OUT_DURATION, 1);
        this.container.alpha = 1 - t;
        if (t >= 1) this.hide();
        break;
      }
    }
  }
  destroy() {
    this.container.destroy(FLOOR_DESTROY);
  }
  redraw() {
    this.bgW = this.label.width + PADDING_X * 2;
    this.bgH = this.label.height + PADDING_Y * 2;
    this.bg.clear();
    this.bg.roundRect(0, 0, this.bgW, this.bgH, CORNER_RADIUS);
    this.bg.fill({ color: FILL_COLOR });
    this.bg.stroke({ color: OUTLINE_COLOR, width: 1 });
    if (!this.speech) return;
    this.tall = null;
    this.tail.clear();
    this.tail.position.set(0, 0);
    this.tail.scale.set(1);
    const x = Math.round(this.bgW / 2);
    this.tail.poly(this.speech === "below" ? [x - 5, 1, x, -6, x + 5, 1] :
      [x - 5, this.bgH - 1, x, this.bgH + 6, x + 5, this.bgH - 1])
      .fill(FILL_COLOR).stroke({ color: OUTLINE_COLOR, width: 1 });
  }
  drawDots() {
    this.tail.clear();
    const puff = (x, y, r) => {
      this.tail.circle(x, y, r).fill({ color: FILL_COLOR }).stroke({ color: OUTLINE_COLOR, width: 1 });
    };
    puff(-2, 6, 3.5);
    if (this.tall) {
      puff(0, 17, 3);
      puff(2, 27, 2.5);
      puff(7, 36, 2);
    } else puff(5, 13, 2);
  }
}
function paintCup(g, x, y, leftHandle = false) {
  g.rect(x, y - 4, 5, 4).fill(15920610);
  g.rect(x, y - 2, 5, 1).fill(15253837);
  g.rect(x + (leftHandle ? -1 : 5), y - 3, 1, 2).fill(14275268);
  g.rect(x, y - 4, 5, 1).fill(16777215);
}
const SPEED = 36;
const CHAIR_SPEED = 30;
const SIT_OFFSET = 5;
const SIT_OFFSET_DOWN = 12;
const SIT_OFFSET_UP = 5;
const SIT_OFFSET_SIDE = 4;
const SEAT_BACK_CROP = 6;
const NAME_TAG_FONT_SIZE = 6;
const NAME_TAG_STROKE_WIDTH = 1;
const NAME_TAG_OFFSET_Y = -4;
const NAME_TAG_PAD_X = 2;
const NAME_TAG_PAD_Y = 1;
const NAME_TAG_RADIUS = 2;
const NAME_TAG_PLATE_ALPHA = 0.82;
const NAME_TAG_Z = 5e4;
class Character {
  agentId;
  sprite;
  state = "idle";
  mapRenderer;
  deskTile;
  seatDirection;
  px;
  py;
  path = [];
  pendingSit = false;
  sitting = false;
  direction = "down";
  arrivalCallback = null;
  isVisible = false;
  fadeDirection = null;
  fadeDuration = 0;
  fadeElapsed = 0;
  fadeStart = 1;
  thoughtBubble;
  /** Persistent nameplate below the feet — unlike the thought bubble, never
   *  fades independently. World-positioned rather than parented to the sprite
   *  so it can sort above every avatar (see NAME_TAG_Z); `plate` is the opaque
   *  backing that keeps it readable over whatever it lands on. */
  nameTag;
  nameTagText;
  nameTagPlate;
  workGlow;
  workGlowElapsed = 0;
  glowOn = false;
  overlay;
  statusGlyph = "none";
  glyphElapsed = 0;
  onClick;
  // ── Office-life effects (cheer / coffee / watering) ────────────────────────
  /** Effect layer riding on the sprite: confetti, the carried cup, droplets. */
  fx;
  fxDirty = false;
  // fx drew last frame → needs a clear when idle
  carryingCup = false;
  /** The cup parked on this agent's desk (world-positioned, lives in the char
   *  layer so it survives the agent walking away). */
  deskCup;
  deskCupOn = false;
  cupSpot = null;
  waterT = -1;
  // -1 = not watering
  waterDur = 0;
  onWaterDone = null;
  smokeT = -1;
  // -1 = not smoking (the boss's cigar)
  smokeDur = 0;
  onSmokeDone = null;
  constructor(options) {
    this.agentId = options.agentId;
    this.route = options.route;
    this.traffic = options.traffic;
    this.motion = options.motion;
    this.standing = options.standing;
    this.mapRenderer = options.mapRenderer;
    this.sprite = new CharacterSprite(options.frames, options.canvas);
    this.deskTile = options.seatTile;
    this.seatDirection = options.seatDirection ?? "down";
    this.onClick = options.onClick;
    const start = options.spawnTile ?? this.deskTile;
    const pos = this.mapRenderer.tileToPixel(start.x, start.y);
    this.px = pos.x + this.mapRenderer.tileSize / 2;
    this.py = pos.y + this.mapRenderer.tileSize;
    this.sprite.setPosition(this.px, this.py);
    this.thoughtBubble = new ThoughtBubble();
    const area = options.bubbleArea;
    if (area) this.thoughtBubble.setBounds(area.w, area.h, area.x, area.y);
    else this.thoughtBubble.setBounds(
      this.mapRenderer.width * this.mapRenderer.tileSize,
      this.mapRenderer.height * this.mapRenderer.tileSize
    );
    // Home already draws the interactive HTML nameplate.
    if (!options.noNameTag) this.createNameTag(options.displayName);
    this.workGlow = new Graphics();
    this.workGlow.circle(0, 0, 14);
    this.workGlow.fill({ color: options.glowColor, alpha: 1 });
    this.workGlow.visible = false;
    this.workGlow.eventMode = "none";
    this.overlay = new Graphics();
    this.overlay.eventMode = "none";
    this.overlay.visible = false;
    this.fx = new Graphics();
    this.fx.eventMode = "none";
    this.fx.visible = false;
    this.deskCup = new Graphics();
    this.deskCup.eventMode = "none";
    this.deskCup.visible = false;
  }
  getAnimation() {
    return this.state;
  }
  getDeskTile() {
    return this.deskTile;
  }
  /** Repaint this figure from new frames without moving it: the sprite
   *  editor saved the custom avatar it is wearing. */
  setFrames(frames) {
    this.sprite.replaceFrames(frames);
  }
  getPixelPosition() {
    return { x: this.sprite.container.x, y: this.sprite.container.y };
  }
  /** The sprite's box on the canvas, in the page's pixels. */
  getScreenBox() {
    this.screenBounds = this.sprite.container.getBounds(false, this.screenBounds);
    const b = this.screenBounds;
    return { x: b.x, y: b.y, w: b.width, h: b.height * (1 - (this.sprite.cropPx ?? 0) / this.sprite.frameH) };
  }
  getTilePosition() {
    return this.mapRenderer.pixelToTile(this.px, this.py - 1);
  }
  seatAnim = "idle";
  chairSteps = [];
  chairRoute = null;
  leaveChair() {
    if (!this.sitting || !this.chairRoute) return;
    const exit = this.chairRoute.slice(0, this.chairRoute.length - this.chairSteps.length).reverse();
    this.chairSteps = this.motion.matches ? [] : exit;
    // Keep the original seat anchor until the reverse path reaches the aisle.
    if (!this.chairSteps.length) this.chairRoute = null;
  }
  stepChair(dt) {
    const sprite = this.sprite.container;
    const step = advanceAlongPath(sprite.x, sprite.y, this.chairSteps, p => p, CHAIR_SPEED * dt);
    const dx = step.x - sprite.x, dy = step.y - sprite.y;
    const moved = CHAIR_SPEED * dt - step.leftover;
    this.sprite.setPosition(step.x, step.y);
    if (step.consumed) this.chairSteps.splice(0, step.consumed);
    const seat = this.chairRoute.at(-1);
    const crop = chairLegCrop(this.direction, seat, step.x, step.y, this.chairRoute[0]);
    const atEndChair = this.seatAnim === "seated" && Math.hypot(step.x - seat.x, step.y - seat.y) <= 5;
    if (crop || atEndChair) {
      this.stride = 0;
      this.foot = 0;
      this.sprite.setAnimation(this.seatAnim, this.direction);
    } else {
      const dir = Math.abs(dx) > Math.abs(dy) ? dx > 0 ? "right" : "left" : dy > 0 ? "down" : "up";
      advanceFeet(this, moved);
      this.sprite.setAnimation("walk", dir);
      this.sprite.sprite.currentFrame = this.foot === 2 ? 3 : this.foot;
    }
    this.sprite.setSeatedCrop(crop);
    if (!this.chairSteps.length && !this.sitting) this.chairRoute = null;
  }
  walkRate = 1;
  curSpeed = 0;
  yieldGrace = 0;
  // The desk offset belongs to the sprite only. Fade it in/out while
  // the path and all arrival callbacks continue at their original speed.
  justArrived = false;
  deskSlide = 0;
  deskLift = 0;
  stride = 0;
  foot = 0;
  passing = false;
  moveTo(tile, brisk = false) {
    this.traffic.forget(this);
    const path = this.route(this, tile);
    if (path && (path.length > 0 || this.chairSteps.length)) {
      const wasWalking = this.state === "walk";
      this.sitting = false;
      this.path = path;
      this.walkRate = brisk ? briskWalkRate(path.length * this.mapRenderer.tileSize / SPEED) : 1;
      if (!wasWalking) this.curSpeed = 0;
      this.yieldGrace = 0;
      this.state = "walk";
      if (!this.chairSteps.length) {
        this.sprite.setSeatedCrop(0);
        this.sprite.setAnimation("walk", this.direction);
      }
    }
  }
  walkToAndThen(tile, callback, brisk = false) {
    const lift = this.sitting && !this.chairRoute ? this.sprite.container.y - this.py : 0;
    this.leaveChair();
    this.setIdle();
    if (lift && !this.motion.matches) {
      this.deskLift = lift;
      this.deskSlide = .18;
    }
    this.arrivalCallback = callback;
    this.moveTo(tile, brisk);
    if (this.state !== "walk") {
      this.arrivalCallback = null;
      const t = this.getTilePosition();
      if (t.x === tile.x && t.y === tile.y) callback();
    }
  }
  /** Sit at the assigned desk, facing the monitor. Walks there first if away.
   *  `working` toggles the pulsing focus halo. This is the default pose — agents
   *  stay seated unless blocked. */
  sitAtDesk(working) {
    this.arrivalCallback = null;
    this.leaveChair();
    this.glowOn = working;
    const t = this.motion.matches ? this.deskTile : this.getTilePosition();
    if (t.x === this.deskTile.x && t.y === this.deskTile.y) {
      this.placeAt(this.deskTile);
      this.applySit();
    } else {
      this.pendingSit = true;
      this.arrivalCallback = null;
      this.moveTo(this.deskTile);
    }
  }
  /** Snap into the seated pose at the current (desk) tile. */
  applySit() {
    if (this.standing) {
      const working = this.glowOn;
      this.setIdle();
      this.faceDirection("down");
      this.glowOn = working;
    } else this.applySitPose(this.seatDirection);
  }
  /** Snap into a seated pose facing `dir` at the current tile. Shared by the
   *  home desk (applySit) and any café seat (sitInPlace). */
  applySitPose(dir, chair, resting = false) {
    this.state = "idle";
    this.pendingSit = false;
    this.path = [];
    this.sitting = true;
    this.rearDesk = !resting && dir === "up";
    this.direction = dir;
    this.seatAnim = chair && dir === "left" ? "seated" : "idle";
    this.sprite.setAnimation(this.seatAnim, dir);
    let dx = 0, dy = 0;
    switch (dir) {
      case "down":
        dy = SIT_OFFSET_DOWN;
        break;
      case "up":
        dy = SIT_OFFSET_UP;
        break;
      case "left":
        dx = -SIT_OFFSET;
        dy = SIT_OFFSET_SIDE;
        break;
      case "right":
        dx = SIT_OFFSET;
        dy = SIT_OFFSET_SIDE;
        break;
    }
    // Keep pathfinding on the approach tile while sitting in a solid chair.
    // Align the cropped torso with the seat back, clear of the opposite diner.
    if (resting) dy = dir === "down" ? -3 : -8;
    if (chair) {
      // The end chair spans two tiles. Its seat is in the lower half.
      dx = dir === "left" ? -2 : 0;
      dy = dir === "left" ? 11 : dir === "down" ? 8 : -10;
      // The café chair back sits inside the tile, closer to the aisle.
      if (dir === "up" && this.mapRenderer.gidAt("furniture-above", chair.x, chair.y) === 1650) dy = 8;
      const tile = this.getTilePosition();
      dx += (chair.x - tile.x) * this.mapRenderer.tileSize;
      dy += (chair.y - tile.y) * this.mapRenderer.tileSize;
    }
    this.deskSlide = 0;
    if (!resting && this.justArrived && !this.motion.matches) {
      this.deskLift = -dy;
      this.deskSlide = .18;
    }
    this.sprite.setPosition(this.px + dx, this.py + (this.deskSlide ? 0 : dy));
    // The end seat has no tabletop in front of the lap.
    const crop = resting || dir === "down" ? SEAT_LEG_CROP : SEAT_BACK_CROP;
    this.sprite.setSeatedCrop(this.seatAnim === "seated" ? 0 : crop);
  }
  /** Sit on a shared chair facing `dir`. The agent must have
   *  already walked onto the seat tile (drive this from walkToAndThen). Unlike
   *  sitAtDesk this leaves the agent's home desk untouched and never lights the
   *  focus halo — it's a break, not work. */
  sitInPlace(dir, chair, animate = true) {
    this.glowOn = false;
    this.arrivalCallback = null;
    this.applySitPose(dir, chair, true);
    if (chair) {
      const seat = this.getPixelPosition();
      // Route traffic around the chair tile, independent of the pose offset.
      seat.footY = (chair.y + 1) * this.mapRenderer.tileSize;
      this.chairRoute = chairPath({ x: this.px, y: this.py }, seat, dir);
      if (animate && !this.motion.matches) {
        this.chairSteps = this.chairRoute.slice(1);
        this.sprite.setPosition(this.px, this.py);
        this.sprite.setSeatedCrop(0);
      }
    }
  }
  /** True while the avatar is parked in a seated pose (desk or café). */
  isSitting() {
    return this.sitting;
  }
  /** Turn a standing/idle avatar to face `dir` (e.g. toward the coffee machine
   *  while taking a standing break). No-op mid-walk or while seated. */
  faceDirection(dir) {
    this.direction = dir;
    if (!this.sitting && this.state !== "walk") {
      this.sprite.setAnimation("idle", dir);
    }
  }
  setIdle() {
    this.state = "idle";
    this.pendingSit = false;
    this.sitting = false;
    this.path = [];
    this.glowOn = false;
    this.curSpeed = 0;
    this.yieldGrace = 0;
    if (!this.chairSteps.length) {
      this.sprite.setSeatedCrop(0);
      this.sprite.setAnimation("idle", this.direction);
      this.sprite.setPosition(this.px, this.py);
    }
  }
  placeAt({ x: tx, y: ty }) {
    const pos = this.mapRenderer.tileToPixel(tx, ty);
    this.px = pos.x + this.mapRenderer.tileSize / 2;
    this.py = pos.y + this.mapRenderer.tileSize;
    this.sprite.setPosition(this.px, this.py);
  }
  /** Show what the agent is doing right now in the thought cloud above its head.
   *  Empty text renders an animated "…" (thinking); `tool` adds a small glyph. */
  showThought(text, tool) {
    this.thoughtBubble.show(text, tool);
  }
  /** Fade the thought cloud out after a short linger — the agent went quiet. */
  hideThought() {
    this.thoughtBubble.startLinger();
  }
  /** The thought cloud's current base screen rect (no lift), or null if hidden.
   *  The scene uses this to detect and resolve overlapping bubbles. */
  getThoughtLayout() {
    return this.thoughtBubble.getLayout(this.sprite.container.x, this.sprite.container.y, this.sitting && this.rearDesk);
  }
  /** Shift this avatar's thought cloud up by `px` so it clears a nearby one. */
  setThoughtLift(px) {
    this.thoughtBubble.setLift(px);
  }
  /** Forward the camera zoom so the thought cloud can counter-scale and keep
   *  its on-screen text size when the window (and thus the world) shrinks. */
  setBubbleZoom(z) {
    this.thoughtBubble.setZoom(z);
  }
  createNameTag(displayName) {
    this.nameTag = new Container();
    this.nameTag.zIndex = NAME_TAG_Z;
    this.nameTag.eventMode = "none";
    this.nameTagPlate = new Graphics();
    this.nameTagText = new Text({
      text: displayName,
      style: {
        fontSize: NAME_TAG_FONT_SIZE,
        fontWeight: "bold",
        fill: colors.cream[50],
        stroke: { color: colors.ink[900], width: NAME_TAG_STROKE_WIDTH, join: "round" },
        fontFamily: "monospace",
        align: "center"
      }
    });
    this.nameTagText.anchor.set(0.5, 0);
    this.nameTag.addChild(this.nameTagPlate);
    this.nameTag.addChild(this.nameTagText);
    this.drawNameTagPlate();
  }
  /** Update the nameplate text (a rename mid-session, e.g. god's name). No-op
   *  when unchanged — cheap to call on every store tick, and the plate is only
   *  repainted when the text it has to cover actually changed. */
  setName(displayName) {
    if (!this.nameTagText || this.nameTagText.text === displayName) return;
    this.nameTagText.text = displayName;
    this.drawNameTagPlate();
  }
  /** Repaint the backing plate to the text's measured width. Sized here rather
   *  than at a fixed width because names run from "QA" to "Architect". */
  drawNameTagPlate() {
    const w = this.nameTagText.width + NAME_TAG_PAD_X * 2;
    const h = this.nameTagText.height + NAME_TAG_PAD_Y * 2;
    this.nameTagPlate.clear().roundRect(-w / 2, -NAME_TAG_PAD_Y, w, h, NAME_TAG_RADIUS).fill({ color: colors.ink[900], alpha: NAME_TAG_PLATE_ALPHA });
  }
  setStatusGlyph(glyph) {
    if (glyph === this.statusGlyph) return;
    this.statusGlyph = glyph;
    this.glyphElapsed = 0;
    this.overlay.visible = glyph !== "none";
    this.overlay.alpha = 1;
    this.overlay.clear();
    if (glyph === "blocked") {
      this.overlay.rect(-1, -34, 2, 5).fill(16739179);
      this.overlay.rect(-1, -28, 2, 2).fill(16739179);
    }
  }
  nod(amount) {
    // Move the pixels inside the crop, leaving the hit area and plaque still.
    this.sprite.sprite.y = amount;
  }
  // ── Coffee cup ─────────────────────────────────────────────────────────────
  /** Where this agent's cup rests when parked on its desk (world pixels).
   *  Typically beside the monitor — where the old baked-in tileset mug sat. */
  setCupSpot(spot) {
    this.cupSpot = spot;
    if (spot) {
      this.deskCup.position.set(spot.x, spot.y);
      this.deskCup.zIndex = spot.y;
    }
  }
  /** Show/hide the cup in the avatar's hand (walking it to/from the café). */
  setCarryingCup(carrying) {
    this.carryingCup = carrying;
  }
  /** Park the carried cup on the desk / pick it back up. No-op without a spot. */
  setCupOnDesk(on) {
    if (!this.cupSpot) return;
    this.deskCupOn = on;
    this.deskCup.visible = on;
    if (on) this.drawCup(this.deskCup, 0, 0);
    else this.deskCup.clear();
  }
  hasCupOnDesk() {
    return this.deskCupOn;
  }
  isCarryingCup() {
    return this.carryingCup;
  }
  // ── Watering ───────────────────────────────────────────────────────────────
  /** Water the plant the avatar is facing: a held watering can + a steady arc
   *  of droplets for `seconds`, then `onDone`. */
  startWatering(seconds, onDone) {
    this.waterT = 0;
    this.waterDur = seconds;
    this.onWaterDone = onDone ?? null;
  }
  isWatering() {
    return this.waterT >= 0;
  }
  /** Abort a watering in progress (real work arrived). The callback is dropped. */
  stopWatering() {
    this.waterT = -1;
    this.onWaterDone = null;
  }
  // ── The boss's cigar ───────────────────────────────────────────────────────
  /** Light a cigar for `seconds`: a glowing stub in hand and smoke puffs
   *  drifting up. Pure boss energy; pair it with a window for plausible
   *  deniability. `onDone` fires when it's been smoked down. */
  startSmoking(seconds, onDone) {
    this.smokeT = 0;
    this.smokeDur = seconds;
    this.onSmokeDone = onDone ?? null;
  }
  isSmoking() {
    return this.smokeT >= 0;
  }
  /** Stub the cigar out early (real work arrived). The callback is dropped. */
  stopSmoking() {
    this.smokeT = -1;
    this.onSmokeDone = null;
  }
  enableClick() {
    this.sprite.container.eventMode = "static";
    this.sprite.container.cursor = "pointer";
    this.sprite.container.on("pointertap", (e) => {
      e.stopPropagation();
      this.onClick?.(this.agentId);
    });
  }
  show(parent) {
    this.isVisible = true;
    this.sprite.setAlpha(0);
    parent.addChild(this.workGlow);
    parent.addChild(this.sprite.container);
    this.sprite.container.addChild(this.overlay);
    this.sprite.container.addChild(this.fx);
    if (this.nameTag) parent.addChild(this.nameTag);
    parent.addChild(this.deskCup);
    parent.addChild(this.thoughtBubble.container);
    this.enableClick();
    this.fadeDirection = "in";
    this.fadeDuration = 0.5;
    this.fadeElapsed = 0;
  }
  hide() {
    this.fadeStart = this.sprite.container.alpha;
    this.fadeDirection = "out";
    this.fadeDuration = 0.6;
    this.fadeElapsed = 0;
  }
  advanceFade(dt, still) {
    if (this.fadeDirection) {
      this.fadeElapsed += still ? this.fadeDuration : dt;
      const t = Math.min(this.fadeElapsed / this.fadeDuration, 1);
      this.sprite.setAlpha(this.fadeDirection === "in" ? t : this.fadeStart * (1 - t));
      if (t >= 1) {
        const reachedZero = this.fadeDirection === "out";
        this.fadeDirection = null;
        if (reachedZero) {
          this.isVisible = false;
          this.sprite.container.parent?.removeChild(this.sprite.container);
          this.thoughtBubble.hide();
          this.thoughtBubble.container.parent?.removeChild(this.thoughtBubble.container);
          this.workGlow.parent?.removeChild(this.workGlow);
          this.nameTag?.parent?.removeChild(this.nameTag);
          this.deskCup.parent?.removeChild(this.deskCup);
        }
      }
    }
  }
  update(dt, still = this.motion.matches) {
    this.advanceFade(dt, still);
    this.thoughtBubble.update(dt);
    if (!this.isVisible) return;
    // Both idle and seated animations have a single frame. Gestures are
    // applied separately after movement.
    this.justArrived = this.state === "walk" && !this.path.length && !this.chairSteps.length;
    this.passing = false;
    if (this.chairSteps.length) this.stepChair(dt);
    else if (this.state === "walk") this.updateWalk(dt);
    else this.foot = 0;
    if (this.deskSlide > 0) {
      this.deskSlide = still ? 0 : Math.max(0, this.deskSlide - dt);
      const blend = seatEase(this.deskSlide / .18);
      this.sprite.container.y = this.py + this.deskLift * (blend - Number(this.sitting));
    }
    this.sprite.container.zIndex = this.sprite.container.y;
    this.thoughtBubble.setPosition(this.sprite.container.x, this.sprite.container.y, this.sitting && this.rearDesk);
    if (this.nameTag) {
      this.nameTag.x = Math.round(this.sprite.container.x);
      this.nameTag.y = Math.round(this.sprite.container.y + NAME_TAG_OFFSET_Y);
      this.nameTag.zIndex = NAME_TAG_Z + this.py;
      this.nameTag.alpha = this.sprite.container.alpha;
    }
    if (this.glowOn) {
      this.workGlow.visible = true;
      this.workGlow.x = this.sprite.container.x;
      this.workGlow.y = this.sprite.container.y - this.mapRenderer.tileSize / 2;
      this.workGlow.zIndex = this.sprite.container.y - 1;
      this.workGlowElapsed += still ? 0 : dt;
      const focused = this.sitting && this.rearDesk;
      const pulse = Math.sin(this.workGlowElapsed * Math.PI / (focused ? 2.2 : 0.6));
      this.workGlow.alpha = (0.315 + (focused ? 0.045 : 0.135) * pulse) * this.sprite.container.alpha;
      this.workGlow.scale.set(1.025 + (focused ? 0.02 : 0.075) * pulse);
    } else if (this.workGlow.visible) {
      this.workGlow.visible = false;
      this.workGlowElapsed = 0;
    }
    this.updateStatusGlyph(still ? 0 : dt);
    if (still) this.toast = 0;
    this.updateFx(still ? 0 : dt);
  }
  /** True while parked in the seated pose at the HOME desk (not a café seat). */
  isSittingAtDesk() {
    if (!this.sitting) return false;
    const t = this.getTilePosition();
    return t.x === this.deskTile.x && t.y === this.deskTile.y;
  }
  // ── Effect rendering (carried cup, watering, cup steam) ────
  /** Carried-cup offset from the feet anchor, per facing direction. */
  carryOffset() {
    switch (this.sprite.currentDirection) {
      case "left":
        return { x: -7, y: -9 };
      case "right":
        return { x: 7, y: -9 };
      case "up":
        return { x: -5, y: -10 };
      default:
        return { x: 5, y: -9 };
    }
  }
  /** Hand position while watering, per facing direction. */
  handOffset() {
    switch (this.direction) {
      case "left":
        return { x: -6, y: -9 };
      case "right":
        return { x: 6, y: -9 };
      case "up":
        return { x: 0, y: -13 };
      default:
        return { x: 0, y: -6 };
    }
  }
  drawCup(g, x, y) {
    paintCup(g, x, y);
  }
  steamT = 0;
  updateFx(dt) {
    this.steamT += dt;
    if (this.deskCupOn && this.cupSpot) {
      this.deskCup.clear();
      this.drawCup(this.deskCup, 0, 0);
      for (let i = 0; i < 2; i++) {
        const ph = (this.steamT * 0.7 + i * 0.5) % 1;
        this.deskCup.rect(1 + i * 2, -5 - Math.round(ph * 5), 1, 1).fill({ color: 16777215, alpha: 0.5 * (1 - ph) });
      }
    }
    const toast = this.toast && this.sitting && !this.carryingCup && !this.deskCupOn && !this.chairSteps.length;
    const active = this.waterT >= 0 || this.smokeT >= 0 || this.carryingCup || toast;
    if (!active) {
      if (this.fxDirty) {
        this.fx.clear();
        this.fx.visible = false;
        this.fxDirty = false;
      }
      return;
    }
    layerCup(this.sprite.container, this.fx, (this.carryingCup || toast) && this.sprite.currentDirection === "up");
    this.fx.visible = true;
    this.fx.clear();
    this.fxDirty = true;
    if (toast) {
      const back = this.sprite.currentDirection === "up";
      // Keep both rims tucked over the table edge, handles toward the hands.
      const center = (back ? 5 : 4) * this.toastSide;
      paintCup(this.fx, center - 2, (back ? -12 : -8) - Math.round(this.toast * 5), this.toastSide > 0);
    }
    if (this.carryingCup) {
      const o = this.carryOffset();
      if (this.toast) o.y -= Math.round(this.toast * 4);
      // Keep the cup snug against the sleeve from behind.
      if (this.sprite.currentDirection === "up") o.x = this.state === "walk" ? -7 : -5;
      if (this.sitting && !this.chairSteps.length) {
        const sipPhase = this.steamT % 9;
        const sip = sipPhase < 2.2 ? Math.sin(sipPhase / 2.2 * Math.PI) : 0;
        o.y -= 1 + Math.round(3 * sip);
        o.x = Math.round(o.x * (1 - 0.35 * sip));
      }
      this.drawCup(this.fx, o.x, o.y);
      const ph = this.steamT * 0.55 % 1;
      this.fx.rect(o.x + 2, o.y - 5 - Math.round(ph * 4), 1, 1).fill({ color: 16777215, alpha: 0.45 * (1 - ph) });
    }
    if (this.smokeT >= 0) {
      this.smokeT += dt;
      if (this.smokeT >= this.smokeDur) {
        this.smokeT = -1;
        const cb = this.onSmokeDone;
        this.onSmokeDone = null;
        cb?.();
      } else {
        const h = this.handOffset();
        const dirX = this.direction === "left" ? -1 : this.direction === "right" ? 1 : 0;
        const tipX = h.x + (dirX >= 0 ? 4 : -4);
        this.fx.rect(Math.min(h.x, tipX), h.y - 1, 4, 1).fill(7031347);
        this.fx.rect(h.x + (dirX >= 0 ? 1 : -2), h.y - 1, 1, 1).fill(14262346);
        const ember = 0.5 + 0.5 * Math.sin(this.smokeT * 5);
        this.fx.rect(tipX, h.y - 1, 1, 1).fill({ color: 16742972, alpha: 0.55 + 0.45 * ember });
        for (let i = 0; i < 3; i++) {
          const ph = (this.smokeT * 0.45 + i / 3) % 1;
          const px2 = tipX + Math.sin((this.smokeT + i * 2) * 1.7) * 2 + ph * 2 * (dirX || 1);
          const py2 = h.y - 3 - ph * 12;
          this.fx.circle(px2, py2, 1 + ph * 1.5).fill({ color: 13617876, alpha: 0.45 * (1 - ph) });
        }
      }
    }
    if (this.waterT >= 0) {
      this.waterT += dt;
      if (this.waterT >= this.waterDur) {
        this.waterT = -1;
        const cb = this.onWaterDone;
        this.onWaterDone = null;
        cb?.();
      } else {
        const h = this.handOffset();
        const dirX = this.direction === "left" ? -1 : this.direction === "right" ? 1 : 0;
        const dirY = this.direction === "up" ? -1 : this.direction === "down" ? 1 : 0;
        const side = dirX || 1;
        const x = h.x + side, y = h.y - 2;
        this.fx.rect(x - 3, y - 2, 7, 5).fill(0x352d40);
        this.fx.rect(x - 2, y - 1, 5, 3).fill(0x4591ab);
        this.fx.rect(x - 2, y - 1, 5, 1).fill(0x9de6ef);
        this.fx.rect(x - 1, y - 4, 3, 2).fill(0x315770);
        this.fx.rect(x + (side > 0 ? 3 : -5), y - 2, 3, 2).fill(0x352d40);
        this.fx.rect(x + (side > 0 ? 3 : -5), y - 2, 3, 1).fill(0xffcb6d);
        for (let i = 0; i < 4; i++) {
          const ph = (this.waterT * 1.45 + i / 4) % 1;
          const dx = dirX ? side * (6 + ph * 3) : side * 5 * (1 - ph);
          const dy = dirY ? dirY * ph * 10 : ph * ph * 6;
          const dropX = Math.round(x + dx), dropY = Math.round(y - 2 + dy);
          this.fx.rect(dropX, dropY, 2, 2).fill(0x3274b5);
          this.fx.rect(dropX, dropY, 1, 1).fill(0xd6fcff);
        }
      }
    }
  }
  updateStatusGlyph(dt) {
    if (this.statusGlyph === "none") return;
    this.glyphElapsed = dt ? this.glyphElapsed + dt : 0;
    const g = this.overlay;
    if (this.statusGlyph === "blocked") {
      g.alpha = attentionAlpha(this.glyphElapsed);
      return;
    }
    g.clear();
    const yTop = -34;
    if (this.statusGlyph === "success") {
      const p = (Math.sin(this.glyphElapsed * 18) + 1) / 2;
      const s = 2 + p * 2;
      g.rect(-0.5, yTop - s, 1, s * 2).fill(16767293);
      g.rect(-s, yTop - 0.5, s * 2, 1).fill(16767293);
      if (this.glyphElapsed > 0.9) this.setStatusGlyph("none");
    } else if (this.statusGlyph === "compacting") {
      const p = (Math.sin(this.glyphElapsed * 6) + 1) / 2;
      const s = 2 + p * 3;
      g.rect(-s, yTop - s, s * 2, s * 2).fill(10190558);
    } else if (this.statusGlyph === "looping") {
      const idx = Math.floor(this.glyphElapsed * 8) % 4;
      const pts = [[-3, yTop - 3], [3, yTop - 3], [3, yTop + 3], [-3, yTop + 3]];
      for (let i = 0; i < 4; i++) {
        const [x, y] = pts[i];
        g.rect(x - 1, y - 1, 2, 2).fill(i === idx ? 16752451 : 7035e3);
      }
    }
  }
  updateWalk(dt) {
    if (this.path.length === 0) {
      if (this.pendingSit) {
        this.applySit();
      } else {
        this.setIdle();
      }
      if (this.arrivalCallback) {
        const cb = this.arrivalCallback;
        this.arrivalCallback = null;
        cb();
      }
      return;
    }
    const ts = this.mapRenderer.tileSize;
    const fromX = this.px;
    const fromY = this.py;
    const head = this.path[0], after = this.path[1];
    const headPx = head.x * ts + ts / 2, headPy = head.y * ts + ts;
    const distToHead = Math.hypot(headPx - fromX, headPy - fromY);
    let turnKind = 0;
    let inX = 0, inY = 0, outX = 0, outY = 0;
    if (after) {
      const adx = headPx - fromX, ady = headPy - fromY;
      if (Math.abs(adx) > 0.01 || Math.abs(ady) > 0.01) {
        inX = Math.abs(adx) >= Math.abs(ady) ? Math.sign(adx) : 0;
        inY = Math.abs(ady) > Math.abs(adx) ? Math.sign(ady) : 0;
      } else {
        inX = this.direction === "right" ? 1 : this.direction === "left" ? -1 : 0;
        inY = this.direction === "down" ? 1 : this.direction === "up" ? -1 : 0;
      }
      outX = Math.sign(after.x - head.x);
      outY = Math.sign(after.y - head.y);
      if (inX === -outX && inY === -outY) turnKind = 2;
      else if (inX !== outX || inY !== outY) turnKind = 1;
    }
    const budget = stepSpeed(this, SPEED * this.walkRate, dt, distToHead, turnKind, !after);
    const step = advanceAlongPath(
      this.px,
      this.py,
      this.path,
      (tile) => ({ x: tile.x * ts + ts / 2, y: tile.y * ts + ts }),
      budget
    );
    if (this.traffic.hold(this, step.x, step.y, dt, () => {
      const alt = this.route(this, this.path.at(-1), true);
      if (!alt?.length || alt[0].x === this.path[0].x && alt[0].y === this.path[0].y) return false;
      this.path = alt;
      return true;
    })) {
      this.curSpeed = Math.max(0, this.curSpeed - 180 * dt);
      this.yieldGrace += dt;
      if (this.yieldGrace >= 0.25) {
        this.foot = 0;
        this.sprite.setAnimation("idle", this.direction);
      }
      return;
    }
    this.yieldGrace = 0;
    this.px = step.x;
    this.py = step.y;
    this.traffic.track(this, step.x, step.y);
    if (step.consumed > 0) this.path.splice(0, step.consumed);
    const dx = this.px - fromX;
    const dy = this.py - fromY;
    const target = this.path[0], next = this.path[1];
    const remX = target ? (target.x + .5) * ts - this.px : 0;
    const remY = target ? (target.y + 1) * ts - this.py : 0;
    this.direction = segmentDirection(this.direction, remX, remY, dx, dy);
    const facing = travelPose(this, this.direction, budget - step.leftover,
      remX, remY, next ? next.x - target.x : 0, next ? next.y - target.y : 0, !next);
    if (!this.path.length) this.curSpeed = 0;
    this.sprite.setAnimation(this.path.length ? "walk" : "idle", facing);
    if (this.path.length) this.sprite.sprite.currentFrame = this.foot === 2 ? 3 : this.foot;
    const offset = this.traffic.offset(this);
    this.passing = !!offset;
    this.sprite.setPosition(
      this.px + this.leadX + (offset?.x ?? 0),
      this.py + this.leadY + (offset?.y ?? 0)
    );
  }
  destroy() {
    this.thoughtBubble.destroy();
    this.sprite.destroy(); // includes the crop mask, overlay and effects
    this.workGlow.destroy();
    this.nameTag?.destroy(FLOOR_DESTROY);
    this.deskCup.parent?.removeChild(this.deskCup);
    this.deskCup.destroy();
  }
}
const DEFAULT_ON_GIDS = [
  // [gid, dx, dy] in tiles relative to the block's top-left
  [367, 0, 0],
  [368, 1, 0],
  [383, 0, 1],
  [384, 1, 1]
];
class DeskScreen {
  container = new Container();
  anim = null;
  on = false;
  mode = "";
  tick = -1;
  constructor(mapRenderer, topLeft, monitor) {
    const ts = mapRenderer.tileSize;
    const onGids = monitor?.onGids ?? DEFAULT_ON_GIDS;
    for (const [gid, dx, dy] of onGids) {
      const tex = mapRenderer.textureForGid(gid);
      if (!tex) continue;
      const s = new Sprite(tex);
      s.x = dx * ts;
      s.y = dy * ts;
      this.container.addChild(s);
    }
    this.container.x = topLeft.x * ts;
    this.container.y = topLeft.y * ts;
    this.container.zIndex = (topLeft.y + 2) * ts - 1;
    this.container.visible = false;
    this.container.eventMode = "none";
  }
  /** Light the screen (agent sat down) or cut it (stood up / left). */
  setOn(on) {
    if (on === this.on) return;
    this.on = on;
    this.container.visible = on;
    if (!on) {
      this.update("", -1);
      // Screens outlive their occupants. Release the dynamic drawing when
      // the desk powers down instead of keeping one per visited monitor.
      this.anim?.destroy();
      this.anim = null;
    }
  }
  update(mode, tick) {
    if (mode === this.mode && tick === this.tick) return;
    this.mode = mode;
    this.tick = tick;
    // Leave the previous document on screen during a thinking pause.
    if (mode === "think") return;
    if (!mode || mode === "idle") {
      this.anim?.clear();
      return;
    }
    if (!this.anim) {
      this.anim = this.container.addChild(new Graphics());
      this.anim.eventMode = "none";
    }
    const g = this.anim;
    g.clear();
    paintMonitor((x, y, w, h, color) => g.rect(x, y, w, h).fill(color), mode, tick);
  }
}
function bufToTexture(buf) {
  const canvas = document.createElement("canvas");
  canvas.width = SCENE_W;
  canvas.height = SCENE_H;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(SCENE_W, SCENE_H);
  img.data.set(buf);
  ctx.putImageData(img, 0, 0);
  const tex = Texture.from(canvas, true);
  tex.source.scaleMode = "nearest";
  return tex;
}
async function getCastFrames(name) {
  const recipe = resolveRecipe(name);
  const key = `${name}|${recipeKey(recipe)}|${costumeOf(recipe) ?? ""}`;
  return acquireCastFrames(key, name);
}
const acquireCastFrames = sharedFrames((name) => {
  // The floor already owns a reference-counted atlas. Do not also keep
  // seven RGBA buffers per departed guest in the portrait editor cache.
  const { front, back, seated, pose } = sceneFrameBufs(name, false);
  // One backing canvas per costume. The seven immutable cells share a
  // source, while each character keeps its animated pose canvas private.
  const canvas = document.createElement("canvas");
  const cells = [...front, ...back, seated];
  canvas.width = SCENE_W * cells.length;
  canvas.height = SCENE_H;
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(SCENE_W, SCENE_H);
  cells.forEach((buf, i) => {
    image.data.set(buf);
    ctx.putImageData(image, SCENE_W * i, 0);
  });
  const atlas = Texture.from(canvas, true);
  const source = atlas.source;
  source.scaleMode = "nearest";
  const views = cells.map((_, i) => new Texture({
    source, frame: new Rectangle(i * SCENE_W, 0, SCENE_W, SCENE_H)
  }));
  atlas.destroy(false);
  const row = (i) => [views[i], views[i + 1], views[i + 2], views[i], views[i], views[i], views[i]];
  const side = row(0);
  side[3] = views.at(-1);
  const frames = [row(0), row(front.length), side];
  frames.pose = pose;
  return frames;
});
const officeTilesetUrl = "" + new URL("office-tileset-CHQT-uYL.png", import.meta.url).href;
const a5FloorsWallsUrl = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAIACAYAAABtmrL7AAAAAXNSR0IArs4c6QAADmFJREFUeJzt3c2PHGedB/Bf2x2P7RBAWUI2K0GQ4oNfolXyB5BEEV57j7snJEBIcIhIQFGQwj/BASGUSDmtEBxX4oitQVbs3Ts+rF+EyMGJFhSSzSpvtscZezi0n4mnPD3V1V0vPfP7fC6VaXfVU1Vd+T6/rup6ahQteer40YiIOHnqVERE/PwXvyyvb7TVxhAuXr46ioh49ZWXIyJi9ezZ8vqwK1ZR9n9E7Or9vQuMYgk//3ntG3oFgOGM215gtef/46UrbTfRq6dPHNuIyXaNYmtPu9Rm3e9PnzjW6P17RdPtLu/fa1QAkFjrFcBe6fmLsh2lEijfAWEvUAFAYgIAEhMAkJgAgMQEACTW+lWAWS3bddW9ctWiaLp/l+3z6EvW7S5UAJDYYBVAsXruzKDtn3z+9KDtd2XW/Vq2f+jPoW9Nt3uvHicqAEhMAEBiAgASEwCQmACAxAQAJCYAIDEBAIkJAEhMAEBiAgASEwCQmACAxAQAJCYAIDEBAIkJAEhMAEBiAgASEwCQmACAxAQAJCYAIDEBAIkJAEhMAEBiAgASEwCQmACAxAQAJCYAIDEBAIkJAEhMAEBiAgASEwCQmACAxAQAJCYAIDEBAIkJAEhMAEBiAgASEwCQmACAxAQAJCYAIDEBAIkJAEhs1NaCnjp+tPznRkTEHy9d2fH9T5841lbTrWiwvqOIiIuXry7U3j37q20bXS2YiDb/n7nXosfTvFQAkNh46BXI6oUXX4qIiDdef02Pvbu0+nm98OJLo4iIH/34J20udmYqAEhssAqg7jv3XvfEkSMRA+6H6jmYbJ/Hsmz/6tkzg7RbqAAgMecABnLy1OmhV4ElMPRxoAKAxAQAJCYAILHWzwFcvHx1FJOzrDP9InDZlbPFZbva+gVfOfs79HdAhuUqADCY1iuAV195OSIifv6LX26pBHar0vOX7Vo9e7aV5b715z9HRMTPftrNPRFNK69luzdj2XS1f8ovQoeiAoDEurgbMIVlvxuw6d2NiS3F/nI3INC71s4BDJVgu1Xb+2vRiiLb52d/TagAIDEBAIkJAEhMAEBiAgASEwCQmACAxAQAJCYAIDEBAIkJAEhMAEBiAgASEwCQmACAxFobD6DvEYGWeESeXcn+aKbt/WVEIKB345JkLSZQ16MAtzImWxmN9Y3XX9vVoxZP02AU2z25/U0NuL8GHZNRBQCJdfZ04AajrM71/kU9ceTITO3udWW/Zt8PfVuW5zCoACCxziqAZeeZfKACgNQEACQmACCxtAGwevbM4M9mh6GlDQAg8VWAtZvXI5boeuzQ7IecVACQWOIK4NOIiFg91+55gJPPT35f0NUvIYda37Y13f693v5QVACQ2HivPOe8qWefe2boVYDBqQAgMQEAiQkASEwAQGICABITAJCYAIDEBAAkJgAgMQEAiQkASEwAQGICABITAJCYAIDEBAAkJgAgsfFTx49GRETbIwO9/+61Tt8PbVqWMfr6pgKAxNKOCQj3MiowkI4AgMQEACQmACAxAQCJCQBITABAYmmfDty1ptd5l+W68FCyb/9QVACQmAqgI6vnzuz47yefP73Q+/eauu1v217fn7NSAUBiAgASEwCQmACAxAQAJCYAIDEBAIkJAEhMAEBiAgASEwCQmACAxAQAJCYAIDEBAImlDYDzb16I829eGHo1YFBpAwDocESgpiOuDDVCy24bGWa3rS/LTQUAiXVRAYw6WGZn2h6LrvTQX3n08Ubzzfr+ttf37Jk/jCIiVs9OlnvyVLcVRmnn2PETERFx5fKljU4brHHs+IlBtv+FF1+KiIg3Xn+t0/bqqAAgsdYqgIuXr7a1qF48+9wzQ6/CUjh1+lsREfHIP36j13afOn601/amuXL5UkRE/Mvpfx16VQahAoDEBAAkJgAgMQEAiQkASEwAQGICABITAJCYAIDEBAAkJgAgMQEAiQkASEwAQGICABITAJCYAIDEBAAkJgAgMQEAiQkASEwAQGICABITAJCYAIDEOns68LI7/+aFCE8I2twP5KQCgMTSVgDXrr0dcc/TfHeLttf3e9//bqvLm9du+xz2ChUAJJa2AvjNr39b/nPU8qK7ft59q+t7z34YStv7nwZUAJBY2grg4uWrEfc8p778Pa++n3e/6PoObbev/16hAoDEBAAkJgAgMQEAiQkASEwAQGICABJL+zuArj194lin74c2qAAgMRVAR1bPndnx36t3vzV9P7RBBQCJCQBITABAYgIAEhMAkJgAgMQEACQmACAxAQCJCQBITABAYgIAEhMAkJgAgMQEACQmACAxAQCJCQBITABAYp7N3pLydODvff+7ERHx+ONfj4iIZ597Zsv7zr95ISIiLpz/ry2vP/PsN3d8/7Vrb0dExG9+/dsIT9elJSoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJjTqDzVtm9PHDsRERFHjj25ZdqX26O1yvRWr+1/evOBiIi4vlamB3pt/6sHJ9v96KEy7Xf7r98+GBERN+5sndZZX1/f9vXxeNxo/ocOTqZfPDSZPvyFmWaPz25t3/4DB2Zrv8z/lw8n+/v/125HRMQnG5MHdR9emW05TV1fW787nbR34+7U04EhsXFEbAzR8FtXLkVExOl///YQzcf+jZWIiLi17+NB2n/w4GcREfH+Rw8O0v7fbk62/58fHmb7D++/GRERH6x/udF8paf/5NPrERHxhQcPzzX/e3d74G880mj2zZ7+4w8+iYiIh2YtHSrzP3x3+y9+ODkOvvZIs+1oqlQW//fR1kpPBQCJdfOFA5hJ1z3/tPbeeW9SQakAIDEVACRUKgEVACSmAoCEnAMABABkJgAgMQEAiQkASEwAQGICABLzOwCWQvXuvrq/q/Mtqnp3X93f1fl2KxUAJKYCYClUe/a6v+ter1OtHKo9e93fda/XWZbKQQUAiQkASEwAQGICABITAJCYAIDEBAAk5ncAkJAxAQEVAGRkTEBABQBDKj1xX08IKu0VKgBITAXAoNq6n3/e8QTauitv3vEEimolUO2p51W3PBUAJDb673P/sRE93p9cTcDf/c/BiIg48OhKL+3fendty99H/2Hr8+ZntejINGX+P33wdsQc3wGriT7v/Hc2/ilijv1f3Y/zzv9vT96MmOP4W3RknjJ/Of6q2j4eq/ur2Df6y7avt31OQAUA3Gfc98gk1e9CffX8RWmvJPK8PXd1vmmvT1PeN2/PXZ2v6dnk8r6/jubruauf27TXpynv+/iD9xu1X/1OXff6NJ+/b2sF0NXxWD3upunqasC0cwEqAEhssKsAnyfwlwZpfzPpP7w10/vrevhpZ53bUtfDVxO+7Z6kroev9nBt96R1Pfy0s+6zWrSimaa6nGmVwKIV3TTV5VSPExUAJDZYBbB5Fve9YdrfTODtTwJvmve7fVuVwLzf7dvqQeb9bt9WDzrvd/tZ5+uq568uf1ol8NhGNz1/Me14cDcg4JeA0yzagy9aCSzaEyxaCSzaEy5aCcz7Xb6Y95xA11cB6nR9FaBKBQCJqQAq2j6L37QS6Os74DR9fQeeZtGev2rRqwN7nQoAElMB3NXV9fuirhLo+r7wukqgq+v3RV0l0HUPrRLYngoAEktfAXTd81dVK4E/vTf5LXxfI8JUK4E7G932/FXVSuChJ/vtke+7L3+g36EsCxUAJCYAIDEBAImlPwfQ9V18VdV2ur6Lr6raThkPoOurAEW1nTIeQF9n5+9vZ5i7UZeFCgASS18BFF1XAnXL7boSqFtu1/fz1y236+v0rv9vTwUAiakAKtquBJoup+1KoOly2q4Emi6n7UpAz78zFQAkZkzAKWMCLloJLFpBLFoJLFpBLFoJLFpBLFoJzDvfUOdAir7PAakAIDFjAtaMCdi0Emj7KkLTSqDtHqRpJdB2D9q0Emja89eN2tvVOZDy+jujnUft7eockFGBgRj3fZa0+ky3vn6BVm2vqbpKoOtfEtb1DF3/krCuZ+z6c6yrBBY9jqdVAouatp+qpo3au6hpx0mhAoDENs8BzPoc86ZmXV41geftqavqlrfouP/V12c173gA057xNv/TgRcb97/6+qzmHQ9g2vE099OFKw/n7foqQJ2urwJUqQAgsdHv//NXG9v9Q1sVQDEtof+6dngUEXHlk+3bu7N2Z6729q1sn21leQ8dGEVExKH9k78P75tM12/f3nG54/37J9Px/i2vr6/fbjT/jTuTHmH0wOT9t0eTvw+v7Hxh5vra+t3p1nYOr+xvNv/NA5P1uHs34L6VByfTg/t3mDvizs3bd6dbP5d9B/c1mv+xlc8iIuIroxsREfHoocnvMdZvre84//jAeMu0KPPNOv+7Nybb/7cbk+3/348m612Om1m3p051f31+PE+2e1Smo5sREXFo83Oc7fOsUz1eblSOGxUAJHZfvLTd81eXW60EHluZfDf5wXd+2Em7wHQqAEjsvqsARVtXA6rLqVYC1e9yQH9UAJDYuKuev5j2+4Iy/azmrC3QHRUAJNb7VYCqB5wDgMGoACAxAQCJCQBITABAYgIAEhMAkJgAgMQEACQmACAxAQCJCQBITABAYgIAEhMAkJgAgMTuuxm/7RGB6pZrRCAYjgoAEhvXjdrb9qjA1deNCgzDUQFAYpvd77RKYFF1T3Gte5Yb0B0VACTW+1UAYHmoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAX+DsVnwvKX4RkOQAAAABJRU5ErkJggg==";
const interiorsUrl = "" + new URL("interiors-CQGBjffT.png", import.meta.url).href;
const officeMapRaw = '{"compressionlevel":-1,"height":22,"infinite":false,"layers":[{"data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,1697,1699,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,1713,1715,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"height":22,"id":1,"name":"floor","opacity":1,"type":"tilelayer","visible":true,"width":34,"x":0,"y":0},{"data":[514,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,522,517,530,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,554,533,530,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,533,530,0,0,0,0,0,0,611,611,0,0,0,0,0,0,0,0,0,611,0,0,0,0,0,0,611,0,0,0,0,0,0,0,533,530,0,0,0,0,0,0,643,643,0,0,0,0,0,0,0,0,0,643,0,0,0,0,0,0,643,0,0,0,0,0,0,0,533,530,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,643,0,0,0,0,0,0,643,0,0,0,0,0,0,0,533,530,0,0,0,0,0,0,643,643,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,643,0,0,0,0,0,0,0,533,530,0,0,0,0,0,0,643,643,0,0,0,0,0,0,0,0,0,643,0,0,0,0,0,0,643,0,0,0,0,0,0,0,533,530,522,522,522,522,0,522,522,522,522,522,522,522,0,522,522,522,522,522,0,0,0,0,0,0,643,0,0,0,0,0,0,0,533,530,554,554,554,554,0,554,554,554,554,554,554,554,0,554,554,554,554,554,0,0,0,0,0,0,522,0,522,522,522,522,522,522,533,530,570,570,570,570,0,570,570,570,570,570,570,570,0,570,570,570,570,570,0,0,0,0,0,0,554,0,554,554,554,554,554,554,533,530,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,570,0,570,570,570,570,570,570,533,530,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,611,0,0,0,0,0,0,0,0,533,530,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,643,0,0,0,0,0,0,0,0,533,530,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,643,0,0,0,0,0,0,0,0,533,530,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,533,530,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,643,0,0,0,0,0,0,0,0,533,530,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,643,0,0,0,0,0,0,0,0,533,530,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,643,0,0,0,0,0,0,0,0,533,530,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,643,0,0,0,0,0,0,0,0,533,530,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,643,0,0,0,0,0,0,0,0,533,578,579,579,579,579,579,579,579,579,579,579,579,579,579,579,579,0,579,579,579,579,579,579,579,579,579,579,579,579,579,579,579,579,581],"height":22,"id":2,"name":"walls","opacity":1,"type":"tilelayer","visible":true,"width":34,"x":0,"y":0},{"data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,266,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,281,282,0,0,0,0,0,0,0,468,0,0,0,0,257,257,257,257,0,0,468,0,0,0,0,0,0,0,0,0,0,0,0,0,297,298,0,0,0,0,289,0,0,0,0,0,0,1610612898,1610612914,2684354789,2684354789,1610612914,1610612930,260,0,0,0,0,0,0,0,0,0,2,3,4,2,3,4,0,0,0,0,2,3,4,0,0,0,0,0,1610612897,1610612913,1610612965,1610612965,1610612913,1610612929,276,0,0,0,0,0,0,0,0,0,0,289,0,0,289,0,0,0,0,0,18,289,20,0,0,0,0,0,0,274,274,274,274,0,0,0,0,2,3,4,2,3,4,0,0,305,0,0,305,0,0,0,0,0,0,305,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,289,0,0,289,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,305,0,0,305,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1029,1026,1027,0,0,2,3,4,0,2,3,4,0,2,3,4,0,2,3,4,0,2,3,4,0,2,3,4,0,0,0,0,0,0,1041,1042,1043,0,0,0,289,0,0,0,289,0,0,0,289,0,0,0,289,0,0,0,289,0,0,0,289,0,0,0,0,1633,1633,0,1044,0,1061,0,0,0,305,0,0,0,305,0,0,0,305,0,0,0,305,0,0,0,305,0,0,0,305,0,0,0,0,305,305,0,1073,1074,1075,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,39,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,305,305,0,0,0,297,0,0,2,3,4,0,2,3,4,0,2,3,4,0,2,3,4,0,2,3,4,0,2,3,4,0,0,0,0,0,269,191,192,0,0,0,0,289,0,0,0,289,0,0,0,289,0,0,0,289,0,0,0,289,0,0,0,289,0,0,0,38,40,39,285,207,208,2248,0,0,0,305,0,0,0,305,0,0,0,305,0,0,0,305,0,0,0,305,0,0,0,305,0,0,0,54,56,55,301,223,224,2264,0,0,470,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,297,0,0,0,0,0,471,0,0,0,0,0,0,0,472,2280,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"height":22,"id":3,"name":"furniture-below","opacity":1,"type":"tilelayer","visible":true,"width":34,"x":0,"y":0},{"data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,354,327,328,0,0,0,0,0,0,327,328,0,0,327,328,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,370,343,344,0,0,452,0,0,0,343,344,0,0,343,344,0,452,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,365,366,0,365,366,0,0,0,0,0,0,0,0,0,0,0,0,451,0,0,0,0,395,0,0,0,0,0,0,0,0,0,0,0,381,382,0,381,382,0,0,0,0,431,432,349,0,0,0,0,0,467,258,258,258,258,411,0,0,0,0,365,366,0,365,366,0,18,19,20,18,19,20,0,0,0,0,0,19,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,381,382,0,381,382,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,18,19,20,18,19,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,365,366,0,0,365,366,0,0,365,366,0,0,365,366,0,0,365,366,0,0,365,366,0,0,0,0,0,0,0,0,0,0,0,0,381,382,0,0,381,382,0,0,381,382,0,0,381,382,0,0,381,382,0,0,381,382,0,0,0,0,0,0,0,0,0,0,0,18,19,20,0,18,19,20,0,18,19,20,0,18,19,20,0,18,19,20,0,18,19,20,0,0,0,0,0,0,0,1610613812,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1650,1650,0,0,0,281,0,0,0,365,366,0,0,365,366,0,0,365,366,0,0,365,366,0,0,365,366,0,0,365,366,0,0,0,0,0,0,0,0,0,0,0,0,381,382,0,0,381,382,0,0,381,382,0,0,381,382,0,0,381,382,0,0,381,382,0,0,313,0,0,0,0,0,0,0,0,18,19,20,0,18,19,20,0,18,19,20,0,18,19,20,0,18,19,20,0,18,19,20,0,0,329,330,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,281,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"height":22,"id":4,"name":"furniture-above","opacity":1,"type":"tilelayer","visible":true,"width":34,"x":0,"y":0},{"data":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,0,0,1,1,1,1,0,0,1,1,0,0,0,0,0,0,1,0,1,1,0,1,1,1,1,1,1,0,0,0,0,0,1,1,0,1,1,1,1,1,1,1,0,1,0,0,0,0,0,0,1,1,1,1,1,1,1,0,1,1,0,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,0,1,0,1,1,0,1,1,1,1,0,1,1,0,1,0,1,1,0,1,1,1,0,0,1,1,0,0,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,1,1,0,1,1,0,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,0,1,1,1,1,1,1,1,0,1,1,1,1,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,1,1,1,1,0,1,1,1,1,1,1,1,0,1,1,1,1,1,0,0,0,0,0,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,0,1,1,1,1,1,0,0,0,0,0,0,1,0,1,1,1,1,1,1,1,1,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,0,1,1,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,1,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,1,1,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,1,0,1,0,0,1,1,1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],"height":22,"id":5,"name":"collision","opacity":1,"type":"tilelayer","visible":true,"width":34,"x":0,"y":0},{"draworder":"topdown","id":6,"name":"spawn-points","objects":[{"id":0,"name":"desk-ceo","type":"","x":48,"y":64,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"pc-1","type":"","x":32,"y":208,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"pc-2","type":"","x":96,"y":208,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"pc-3","type":"","x":160,"y":208,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"pc-4","type":"","x":224,"y":208,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"pc-5","type":"","x":288,"y":208,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"pc-6","type":"","x":352,"y":208,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"desk-team-lead","type":"","x":32,"y":288,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"desk-backend-engineer","type":"","x":96,"y":288,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"desk-product-manager","type":"","x":160,"y":288,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"desk-data-engineer","type":"","x":224,"y":288,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"desk-project-manager","type":"","x":288,"y":288,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"desk-market-researcher","type":"","x":352,"y":288,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"desk-agent-organizer","type":"","x":320,"y":112,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"warroom-seat","type":"","x":368,"y":112,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"desk-chief-architect","type":"","x":432,"y":80,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"desk-ui-ux-expert","type":"","x":480,"y":80,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"entrance","type":"","x":256,"y":320,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"cafe-seat-1","type":"","x":432,"y":208,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"cafe-seat-2","type":"","x":432,"y":240,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"cafe-seat-3","type":"","x":448,"y":208,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"cafe-seat-4","type":"","x":448,"y":240,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"cafe-stand-coffee","type":"","x":416,"y":320,"width":0,"height":0,"rotation":0,"visible":true,"point":true},{"id":0,"name":"cafe-stand-vending","type":"","x":464,"y":208,"width":0,"height":0,"rotation":0,"visible":true,"point":true}],"opacity":1,"type":"objectgroup","visible":true,"x":0,"y":0},{"draworder":"topdown","id":7,"name":"zones","objects":[{"id":0,"name":"boardroom","type":"","x":144,"y":48,"width":144,"height":80,"rotation":0,"visible":true},{"id":0,"name":"cafeteria","type":"","x":384,"y":192,"width":128,"height":128,"rotation":0,"visible":true}],"opacity":1,"type":"objectgroup","visible":true,"x":0,"y":0}],"nextlayerid":8,"nextobjectid":1,"orientation":"orthogonal","renderorder":"right-down","tiledversion":"1.12.0","tileheight":16,"tilesets":[{"columns":16,"firstgid":1,"image":"../tilesets/office-tileset.png","imageheight":512,"imagewidth":256,"margin":0,"name":"office-tileset","spacing":0,"tilecount":512,"tileheight":16,"tilewidth":16},{"firstgid":513,"source":"A5 Office Floors & Walls.tsx"},{"firstgid":1025,"source":"interiors.tsx"}],"tilewidth":16,"type":"map","version":"1.10","width":34}';
const brooklyn99MapRaw = '{"compressionlevel":-1,"infinite":false,"orientation":"orthogonal","renderorder":"right-down","width":36,"height":24,"tilewidth":16,"tileheight":16,"nextlayerid":99,"nextobjectid":20,"version":"1.10","tiledversion":"1.10.2","type":"map","tilesets":[{"firstgid":1,"columns":16,"image":"../tilesets/office-tileset.png","imageheight":512,"imagewidth":256,"margin":0,"name":"office-tileset","spacing":0,"tilecount":512,"tileheight":16,"tilewidth":16},{"firstgid":513,"source":"A5 Office Floors & Walls.tsx"},{"firstgid":1025,"source":"interiors.tsx"}],"layers":[{"id":1,"name":"floor","type":"tilelayer","data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,783,784,0,0,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,799,800,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,783,784,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"width":36,"height":24,"x":0,"y":0,"opacity":1,"visible":true},{"id":2,"name":"walls","type":"tilelayer","data":[570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,570,570,570,570,0,0,570,570,570,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,570,570,0,0,570,570,570,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,570,0,0,0,0,0,0,0,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,0,0,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570,570],"width":36,"height":24,"x":0,"y":0,"opacity":1,"visible":true},{"id":3,"name":"furniture-below","type":"tilelayer","data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,468,0,0,289,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,305,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,4,0,0,2,3,4,0,0,2,3,4,0,0,2,3,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,470,0,0,0,289,0,0,0,0,289,0,0,0,0,289,0,0,0,0,289,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,305,0,0,0,0,305,0,0,0,0,305,0,0,0,0,305,0,0,0,0,0,0,0,0,0,0,0,0,0,297,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,471,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,472,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,4,0,0,2,3,4,0,0,2,3,4,0,0,2,3,4,0,0,0,0,0,0,0,269,38,40,40,39,0,0,0,0,0,0,0,289,0,0,0,0,289,0,0,0,0,289,0,0,0,0,289,0,0,0,0,0,0,0,0,285,54,56,56,55,0,0,0,0,0,0,0,305,0,0,0,0,305,0,0,0,0,305,0,0,297,0,305,0,0,0,0,0,0,0,0,301,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"width":36,"height":24,"x":0,"y":0,"opacity":1,"visible":true},{"id":4,"name":"furniture-above","type":"tilelayer","data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,365,366,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,381,382,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,18,19,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,365,366,0,0,0,365,366,0,0,0,365,366,0,0,0,365,366,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,381,382,0,0,0,381,382,0,0,0,381,382,0,0,0,381,382,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,18,19,20,0,0,18,19,20,0,0,18,19,20,0,0,18,19,20,0,0,0,0,0,0,0,0,0,0,0,0,281,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,365,366,0,0,0,365,366,0,0,0,365,366,0,0,0,365,366,0,0,0,0,0,0,0,0,313,0,0,0,0,0,0,0,0,0,0,381,382,0,0,0,381,382,0,0,0,381,382,0,0,0,381,382,0,0,0,0,0,0,0,0,329,0,0,0,0,0,0,0,0,0,18,19,20,0,0,18,19,20,0,0,18,19,20,0,281,18,19,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"width":36,"height":24,"x":0,"y":0,"opacity":1,"visible":true},{"id":5,"name":"collision","type":"tilelayer","data":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,1,0,0,1,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,1,1,0,0,1,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,1,0,1,0,0,1,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,1,1,0,0,0,1,1,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,1,1,0,0,1,1,1,0,0,1,1,1,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,1,0,1,0,0,1,0,1,0,0,1,0,1,0,0,1,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,1,1,0,0,0,1,1,0,0,0,1,1,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,0,0,0,1,1,1,0,0,1,1,1,0,0,1,1,1,0,0,1,1,1,0,0,0,0,0,1,0,1,1,1,1,1,0,1,1,0,0,0,1,0,1,0,0,1,0,1,0,0,1,0,1,0,0,1,0,1,0,0,0,0,0,1,0,1,1,1,1,1,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],"width":36,"height":24,"x":0,"y":0,"opacity":1,"visible":true},{"id":6,"name":"spawn-points","type":"objectgroup","objects":[{"id":1,"name":"desk-ceo","point":true,"x":496,"y":80,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":2,"name":"pc-1","point":true,"x":80,"y":208,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":3,"name":"pc-2","point":true,"x":160,"y":208,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":4,"name":"pc-3","point":true,"x":240,"y":208,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":5,"name":"pc-4","point":true,"x":320,"y":208,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":6,"name":"pc-5","point":true,"x":80,"y":304,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":7,"name":"pc-6","point":true,"x":160,"y":304,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":8,"name":"pc-7","point":true,"x":240,"y":304,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":9,"name":"pc-8","point":true,"x":320,"y":304,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":10,"name":"cafe-seat-1","point":true,"x":464,"y":224,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":11,"name":"cafe-seat-2","point":true,"x":464,"y":256,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":12,"name":"cafe-seat-3","point":true,"x":512,"y":224,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":13,"name":"cafe-seat-4","point":true,"x":512,"y":256,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":14,"name":"cafe-stand-coffee","point":true,"x":480,"y":320,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":15,"name":"cafe-stand-vending","point":true,"x":528,"y":192,"width":0,"height":0,"rotation":0,"type":"","visible":true},{"id":16,"name":"entrance","point":true,"x":272,"y":352,"width":0,"height":0,"rotation":0,"type":"","visible":true}],"draworder":"topdown","opacity":1,"visible":true,"x":0,"y":0},{"id":7,"name":"zones","type":"objectgroup","objects":[{"id":17,"name":"boardroom","x":32,"y":32,"width":128,"height":80,"rotation":0,"type":"","visible":true},{"id":18,"name":"cafeteria","x":448,"y":160,"width":112,"height":192,"rotation":0,"type":"","visible":true},{"id":19,"name":"holding","x":16,"y":288,"width":64,"height":64,"rotation":0,"type":"","visible":true}],"draworder":"topdown","opacity":1,"visible":true,"x":0,"y":0}]}';
const OFFICE_THEME = {
  id: "office",
  mapRaw: officeMapRaw,
  art: OFFICE_FLOOR,
  tilesets: [
    // office-tileset.png — embedded in the map (firstgid 1); keep the map's copy.
    { url: officeTilesetUrl, embedded: true },
    { url: a5FloorsWallsUrl, firstgid: 513, image: "a5", imagewidth: 256, imageheight: 512, tilewidth: 16, tileheight: 16, columns: 16, tilecount: 512 },
    { url: interiorsUrl, firstgid: 1025, image: "interiors", imagewidth: 256, imageheight: 1424, tilewidth: 16, tileheight: 16, columns: 16, tilecount: 1424 }
  ],
  primarySeatNames: [
    "desk-ceo",
    "pc-1",
    "pc-2",
    "pc-3",
    "pc-4",
    "pc-5",
    "pc-6",
    "desk-chief-architect",
    "desk-product-manager",
    "desk-team-lead",
    "desk-backend-engineer",
    "desk-ui-ux-expert",
    "desk-data-engineer",
    "desk-project-manager",
    "desk-market-researcher",
    "desk-agent-organizer"
  ],
  cafeSeatNames: ["cafe-seat-1", "cafe-seat-2", "cafe-seat-3", "cafe-seat-4"],
  cafeStands: [
    ["cafe-stand-coffee", "coffee"],
    ["cafe-stand-vending", "vending"]
  ],
  coffee: {
    trayTile: { x: 29, y: 15 },
    // the sideboard (counter piece)
    trayStand: { x: 29, y: 14 },
    machineStand: { x: 26, y: 20 },
    // below the counter machine
    sinkTile: { x: 28, y: 18 },
    // free counter top, right end
    sinkStand: { x: 28, y: 20 },
    maxCups: 4
  },
  anchors: {
    calendar: { x: 4, y: 1 },
    boards: { x: 6, y: 10 },
    clock: { x: 1, y: 1 }
  },
  errandSpots: [
    // plants (droplets ride on the character via startWatering)
    { kind: "water", stand: { x: 2, y: 20 }, facing: "left", fx: { x: 1, y: 20 }, duration: 4.5 },
    { kind: "water", stand: { x: 22, y: 20 }, facing: "right", fx: { x: 23, y: 20 }, duration: 4.5 },
    // the CEO office is the god's domain: its plant, window, cigar. Workers
    // never set foot in there for errands.
    { kind: "water", stand: { x: 6, y: 4 }, facing: "up", fx: { x: 6, y: 3 }, duration: 4.5, godOnly: true },
    { kind: "smoke", stand: { x: 2, y: 3 }, facing: "up", fx: { x: 2, y: 1 }, duration: 18, godOnly: true },
    // public wall window — kept on (9,3) clear of boardroom far-row chair approach (10,3)
    { kind: "window", stand: { x: 9, y: 3 }, facing: "up", fx: { x: 10, y: 1 }, duration: 5 },
    // water dispenser (top-right corner)
    { kind: "dispenser", stand: { x: 32, y: 4 }, facing: "up", fx: { x: 32, y: 3 }, duration: 3.5 },
    // the café fridge (door light spills out) + the shelf beside it
    { kind: "fridge", stand: { x: 29, y: 20 }, facing: "up", fx: { x: 29, y: 19 }, duration: 3.2 },
    { kind: "shelf", stand: { x: 30, y: 20 }, facing: "up", fx: { x: 30, y: 18 }, duration: 4 },
    // garbage bins (entrance + café) — a paper ball arcs in
    { kind: "bin", stand: { x: 18, y: 20 }, facing: "left", fx: { x: 17, y: 20 }, duration: 2.6 },
    { kind: "bin", stand: { x: 31, y: 16 }, facing: "right", fx: { x: 32, y: 16 }, duration: 2.6 }
  ],
  monitor: {
    offTopLeftGid: 365,
    onGids: [
      [367, 0, 0],
      [368, 1, 0],
      [383, 0, 1],
      [384, 1, 1]
    ]
  },
  palette: {
    background: colors.ink[900],
    noteColors: { todo: 15916938, doing: 10406896, blocked: 15770531, done: 11067568 }
  },
  cast: {
    byName: CAST_BY_NAME,
    getFrames: (name) => getCastFrames(name),
    defaultCharacter: DEFAULT_CHARACTER
  }
};
const BROOKLYN99_THEME = {
  id: "brooklyn99",
  mapRaw: brooklyn99MapRaw,
  // PLACEHOLDER: brooklyn99.tmj uses the office gid space, so the same atlases
  // (office-tileset embedded @1, a5 @513, interiors @1025) resolve every tile.
  tilesets: OFFICE_THEME.tilesets,
  primarySeatNames: [
    "desk-ceo",
    // Captain Holt's glass office
    "pc-1",
    "pc-2",
    "pc-3",
    "pc-4",
    // bullpen — front row
    "pc-5",
    "pc-6",
    "pc-7",
    "pc-8"
    // bullpen — back row
  ],
  cafeSeatNames: ["cafe-seat-1", "cafe-seat-2", "cafe-seat-3", "cafe-seat-4"],
  cafeStands: [
    ["cafe-stand-coffee", "coffee"],
    ["cafe-stand-vending", "vending"]
  ],
  coffee: {
    trayTile: { x: 33, y: 18 },
    trayStand: { x: 33, y: 20 },
    machineStand: { x: 30, y: 20 },
    sinkTile: { x: 31, y: 18 },
    sinkStand: { x: 31, y: 20 },
    maxCups: 4
  },
  anchors: {
    calendar: { x: 4, y: 1 },
    // briefing-room top wall → TRIGGERS
    boards: { x: 14, y: 1 },
    // over the bullpen → TASKS
    clock: { x: 1, y: 1 }
    // top-left corner → CLOSING TIME
  },
  // Stand beside solid bins and plants. The godOnly spots are inside Holt's office.
  errandSpots: [
    // public plants around the bullpen
    { kind: "water", stand: { x: 2, y: 13 }, facing: "left", fx: { x: 1, y: 13 }, duration: 4.5 },
    { kind: "water", stand: { x: 24, y: 15 }, facing: "right", fx: { x: 25, y: 15 }, duration: 4.5 },
    { kind: "water", stand: { x: 13, y: 15 }, facing: "down", fx: { x: 13, y: 16 }, duration: 4.5 },
    // Captain Holt's glass office — god's domain (plant + cigar at the window)
    { kind: "water", stand: { x: 28, y: 6 }, facing: "up", fx: { x: 28, y: 5 }, duration: 4.5, godOnly: true },
    { kind: "smoke", stand: { x: 34, y: 2 }, facing: "up", fx: { x: 34, y: 0 }, duration: 18, godOnly: true },
    // public windows on the north wall — wind streaks drift in
    { kind: "window", stand: { x: 14, y: 1 }, facing: "up", fx: { x: 14, y: 0 }, duration: 5 },
    { kind: "window", stand: { x: 22, y: 1 }, facing: "up", fx: { x: 22, y: 0 }, duration: 5 },
    // water dispensers (bullpen + entrance corridor)
    { kind: "dispenser", stand: { x: 8, y: 15 }, facing: "down", fx: { x: 8, y: 16 }, duration: 3.5 },
    { kind: "dispenser", stand: { x: 17, y: 20 }, facing: "down", fx: { x: 17, y: 21 }, duration: 3.5 },
    // break-room fridge + shelf (by the coffee economy)
    { kind: "fridge", stand: { x: 29, y: 21 }, facing: "up", fx: { x: 29, y: 20 }, duration: 3.2 },
    { kind: "shelf", stand: { x: 34, y: 18 }, facing: "up", fx: { x: 34, y: 17 }, duration: 4 },
    // garbage bins (entrance + break room)
    { kind: "bin", stand: { x: 19, y: 20 }, facing: "left", fx: { x: 18, y: 20 }, duration: 2.6 },
    { kind: "bin", stand: { x: 34, y: 15 }, facing: "up", fx: { x: 34, y: 14 }, duration: 2.6 }
  ],
  // PLACEHOLDER: brooklyn99.tmj paints the office desk stamp (monitor gid 365).
  monitor: OFFICE_THEME.monitor,
  // PLACEHOLDER: office palette + cast until Pam's B99 art (§C/§D) lands.
  palette: OFFICE_THEME.palette,
  cast: OFFICE_THEME.cast
};
const THEMES = {
  office: OFFICE_THEME,
  brooklyn99: BROOKLYN99_THEME
};
function getTheme(id) {
  return THEMES[id] ?? OFFICE_THEME;
}
function resolveThemeMap(theme) {
  const m = JSON.parse(theme.mapRaw);
  return {
    ...m,
    tilesets: theme.tilesets.map((t, i) => {
      if (t.embedded) return m.tilesets[i];
      const { url: _url, embedded: _embedded, ...meta } = t;
      return meta;
    })
  };
}
function themeTilesetUrls(theme) {
  return theme.tilesets.map((t) => t.url);
}
function isThemeRenderable(theme) {
  try {
    const m = JSON.parse(theme.mapRaw);
    return typeof m.width === "number" && m.width > 0 && typeof m.height === "number" && m.height > 0 && Array.isArray(m.layers) && Array.isArray(m.tilesets);
  } catch {
    return false;
  }
}
async function recoloredTileset(url, colors2) {
  const img = new Image();
  img.src = url;
  await img.decode();
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("no 2d context");
  g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, canvas.width, canvas.height);
  recolorPixels(d.data, colors2);
  g.putImageData(d, 0, 0);
  return canvas.toDataURL("image/png");
}
async function officeWithChanges(id) {
  const overlay = await readThemeOverlay(id);
  if (!overlay.ok) throw new Error(`${overlay.refusal}: ${overlay.detail}`);
  const { manifest: m, pictures } = overlay;
  const map = applyLayoutToOfficeMap(JSON.parse(OFFICE_THEME.mapRaw), m.layout);
  const colors2 = m.colors;
  return {
    ...OFFICE_THEME,
    mapRaw: JSON.stringify(map),
    primarySeatNames: officeSeatsFor(OFFICE_THEME.primarySeatNames, m.layout?.seats),
    palette: { ...OFFICE_THEME.palette, ...colors2?.background ? { background: parseInt(colors2.background.slice(1), 16) } : {} },
    tilesets: colors2 && (colors2.shift || colors2.swap) ? await Promise.all(OFFICE_THEME.tilesets.map(async (t) => ({ ...t, url: await recoloredTileset(t.url, colors2) }))) : OFFICE_THEME.tilesets,
    placed: (m.images ?? []).map((img) => ({ url: pictures[img.file], x: img.x, y: img.y, depth: img.depth }))
  };
}
async function loadTheme(id, onCannotUse) {
  if (officeThemeBaseOf(id) === "office") {
    try {
      return await officeWithChanges(id);
    } catch (e) {
      console.warn(`[themeLoader] theme '${id}' cannot be used; showing the office:`, e);
      onCannotUse?.(id);
      return OFFICE_THEME;
    }
  }
  const theme = getTheme(id);
  if (!isThemeRenderable(theme)) {
    console.warn(`[themeLoader] theme '${id}' is not renderable — falling back to 'office'`);
    return OFFICE_THEME;
  }
  return theme;
}
const MAX_DESK_PUMPKINS = 5;
const MAX_FLOOR_PUMPKINS = 4;
const MAX_COBWEBS = 6;
const BAT_COUNT = 3;
const MAX_RED_LAMPS = 5;
const LAMP_GAP = 3;
function tileNoise(x, y) {
  let h = x * 374761393 + y * 668265263 | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
}
function spread(all, max) {
  if (all.length <= max) return [...all];
  const kept = [all[0]];
  while (kept.length < max) {
    let best = null;
    let bestD = -1;
    for (const c of all) {
      if (kept.includes(c)) continue;
      let d = Infinity;
      for (const k of kept) d = Math.min(d, (c.x - k.x) ** 2 + (c.y - k.y) ** 2);
      if (d > bestD) {
        bestD = d;
        best = c;
      }
    }
    if (!best) break;
    kept.push(best);
  }
  return kept;
}
function wallRun(input, x, y) {
  let n = 0;
  while (n < 3 && input.wallAt(x, y - 1 - n) !== 0) n++;
  return n;
}
function planHalloween(input) {
  const ts = input.tileSize;
  const avoided = new Set(input.avoid.map((t) => `${t.x},${t.y}`));
  const desks = input.desks.filter((_, i) => i % 2 === 1);
  const pumpkins = spread(desks, MAX_DESK_PUMPKINS).map((d) => ({
    size: "desk",
    x: d.x * ts - 9,
    y: d.y * ts + 27,
    // One under the monitor overlay's own key, so a lit screen never hides it.
    z: (d.y + 2) * ts - 2,
    phase: tileNoise(d.x, d.y)
  }));
  const corners = [];
  for (let y = 0; y < input.height; y++) {
    for (let x = 0; x < input.width; x++) {
      if (!input.isWalkable(x, y) || avoided.has(`${x},${y}`)) continue;
      if (y + 1 >= input.height || input.isWalkable(x, y + 1)) continue;
      if (!input.isWalkable(x, y - 1)) continue;
      if (input.isWalkable(x - 1, y) === input.isWalkable(x + 1, y)) continue;
      corners.push({ x, y });
    }
  }
  for (const c of spread(corners, MAX_FLOOR_PUMPKINS)) {
    pumpkins.push({
      size: "floor",
      x: c.x * ts + 2,
      y: c.y * ts + ts - 1,
      z: (c.y + 1) * ts,
      phase: tileNoise(c.x, c.y)
    });
  }
  const webTiles = [];
  for (let y = 1; y < input.height; y++) {
    for (let x = 0; x < input.width; x++) {
      if (input.wallAt(x, y) !== 0 || input.wallAt(x, y - 1) === 0) continue;
      const run = wallRun(input, x, y);
      const row = y - Math.max(1, run === 3 ? 2 : run);
      for (const side of [-1, 1]) {
        const beside = input.wallAt(x + side, y);
        if (beside === 0 || beside !== input.wallAt(x + side, row)) continue;
        webTiles.push({ x, y, row, flip: side === 1 });
        break;
      }
    }
  }
  const cobwebs = spread(webTiles, MAX_COBWEBS).map((w) => ({ x: (w.flip ? w.x + 1 : w.x) * ts, y: w.row * ts, flip: w.flip }));
  const decorAt = input.decorAt ?? (() => false);
  const lampTiles = [];
  for (let y = 0; y + 1 < input.height; y++) {
    for (let x = 0; x < input.width; x++) {
      if (input.wallAt(x, y) === 0 || input.wallAt(x, y + 1) !== 0) continue;
      if (input.wallAt(x - 1, y) === 0 || input.wallAt(x + 1, y) === 0) continue;
      if (decorAt(x, y) || decorAt(x, y - 1)) continue;
      if (webTiles.some((w) => Math.abs(w.x - x) <= 1 && Math.abs(w.y - y) <= 2)) continue;
      lampTiles.push({ x, y });
    }
  }
  const lampPick = [];
  for (const t of spread(lampTiles, MAX_RED_LAMPS)) {
    if (lampPick.every((k) => Math.max(Math.abs(k.x - t.x), Math.abs(k.y - t.y)) >= LAMP_GAP)) lampPick.push(t);
  }
  const lamps = lampPick.map((t) => ({
    x: t.x * ts + ts / 2,
    y: t.y * ts + 6,
    z: (t.y + 1) * ts,
    phase: tileNoise(t.x, t.y)
  }));
  const cx = Math.floor((input.machineStand.x + input.sinkTile.x) / 2);
  const candy = {
    x: cx * ts + 10,
    y: input.sinkTile.y * ts + 13,
    z: (input.sinkTile.y + 1) * ts
  };
  return { pumpkins, cobwebs, candy, bats: BAT_COUNT, lamps };
}
const ORANGE = 16095804;
const ORANGE_DARK = 15040290;
const ORANGE_LIGHT = 16761466;
const STEM = 8365632;
const FLAME = 16769162;
const PURPLE = 8081328;
const NIGHT = 2826808;
const WEB = 7299717;
const DUSK = 2826808;
const CANDY = [PURPLE, ORANGE, STEM, 16052474];
const LAMP_RED = 13120046;
const LAMP_RIM = 16738906;
const GLOW_RINGS = 10;
const DUSK_ALPHA = 0.4;
const LAMP_RADIUS = 22;
class SeasonDecor {
  constructor(opts) {
    this.opts = opts;
    const { plan, charLayer, root, mapWidth, mapHeight, tintInset = 0 } = opts;
    this.tint.rect(tintInset, 0, mapWidth - tintInset * 2, mapHeight - tintInset).fill({ color: DUSK, alpha: 1 });
    this.tint.alpha = DUSK_ALPHA;
    this.tint.eventMode = "none";
    root.addChildAt(this.tint, root.getChildIndex(charLayer));
    for (const web of plan.cobwebs) {
      const g = new Graphics();
      g.eventMode = "none";
      paintCobweb(g);
      g.position.set(web.x, web.y);
      if (web.flip) g.scale.x = -1;
      g.zIndex = web.y + 1;
      charLayer.addChild(g);
      this.parts.push(g);
    }
    for (const p of plan.pumpkins) {
      const body = new Graphics();
      body.eventMode = "none";
      const face = new Graphics();
      face.eventMode = "none";
      paintPumpkin(body, p.size);
      const holder = new Container();
      holder.eventMode = "none";
      holder.addChild(body, face);
      holder.position.set(p.x, p.y);
      holder.zIndex = p.z;
      charLayer.addChild(holder);
      this.parts.push(holder);
      const glow = new Graphics();
      glow.eventMode = "none";
      glow.blendMode = "add";
      const w = p.size === "floor" ? 12 : 8;
      glow.position.set(p.x + w / 2, p.y - (p.size === "floor" ? 5 : 3));
      this.glows.addChild(glow);
      this.lanterns.push({ plan: p, glow, face });
    }
    this.reds.eventMode = "none";
    for (const l of plan.lamps) {
      const bulb = new Graphics();
      bulb.eventMode = "none";
      paintLamp(bulb);
      bulb.position.set(l.x, l.y);
      bulb.zIndex = l.z;
      charLayer.addChild(bulb);
      this.parts.push(bulb);
      this.bulbs.push(bulb);
      const glow = new Graphics();
      glow.eventMode = "none";
      glow.blendMode = "add";
      for (let i = 0; i < GLOW_RINGS; i++) {
        const k = 1 - i / GLOW_RINGS;
        glow.circle(0, 0, LAMP_RADIUS * k).fill({ color: i < GLOW_RINGS / 2 ? LAMP_RIM : LAMP_RED, alpha: 0.04 });
      }
      glow.position.set(l.x, l.y);
      this.reds.addChild(glow);
      this.lamps.push({ plan: l, glow });
    }
    this.glows.addChild(this.reds);
    const bowl = new Graphics();
    bowl.eventMode = "none";
    paintCandyBowl(bowl);
    bowl.position.set(plan.candy.x, plan.candy.y);
    bowl.zIndex = plan.candy.z;
    charLayer.addChild(bowl);
    this.parts.push(bowl);
    this.glows.eventMode = "none";
    this.sky.eventMode = "none";
    root.addChild(this.glows, this.sky);
    if (!opts.reducedMotion) {
      for (let i = 0; i < plan.bats; i++) {
        const g = new Graphics();
        g.eventMode = "none";
        g.visible = false;
        this.sky.addChild(g);
        this.bats.push({ g, wait: 2 + i * 7, t: 0, flying: false, fromX: 0, toX: 0, baseY: 0, swing: 0, duration: 1 });
      }
    }
    this.parts.push(this.tint, this.glows, this.sky);
    this.paintLanterns(0);
    this.setOn(false);
  }
  tint = new Graphics();
  props = new Container();
  glows = new Container();
  sky = new Container();
  lanterns = [];
  lamps = [];
  /** The red lamps' bulbs sit in the sorted layer; their glows in `reds`. */
  bulbs = [];
  reds = new Container();
  bats = [];
  parts = [];
  on = false;
  t = 0;
  /** Dress the floor, or put it back exactly as it was. */
  setOn(on) {
    this.on = on;
    for (const p of this.parts) p.visible = on;
    this.showLamps();
  }
  /** The red lamps are lit whenever the decor is on. */
  showLamps() {
    const lit = this.on;
    this.reds.visible = lit;
    for (const b of this.bulbs) b.visible = lit;
    if (lit) this.flickerLamps(this.opts.reducedMotion ? 0 : this.t);
  }
  isOn() {
    return this.on;
  }
  update(dt) {
    if (!this.on) return;
    this.t += dt;
    if (!this.opts.reducedMotion) this.paintLanterns(this.t);
    if (!this.opts.reducedMotion) this.flickerLamps(this.t);
    for (let i = 0; i < this.bats.length; i++) this.updateBat(this.bats[i], i, dt);
  }
  destroy() {
    for (const p of this.parts) {
      p.parent?.removeChild(p);
      p.destroy({ children: true });
    }
    this.parts.length = 0;
    this.lanterns.length = 0;
    this.lamps.length = 0;
    this.bulbs.length = 0;
    this.bats.length = 0;
  }
  paintLanterns(t) {
    for (const l of this.lanterns) {
      const flicker = candle(t, l.plan.phase);
      const floor = l.plan.size === "floor";
      const r = floor ? 15 : 10;
      l.glow.clear();
      for (let i = 0; i < GLOW_RINGS; i++) {
        const k = 1 - i / GLOW_RINGS;
        l.glow.circle(0, 0, r * k).fill({ color: i < GLOW_RINGS / 2 ? ORANGE : FLAME, alpha: 0.022 * flicker });
      }
      l.face.clear();
      paintFace(l.face, l.plan.size, 0.75 + 0.25 * flicker);
    }
  }
  /** The red lamps flicker like the lanterns, through opacity alone. */
  flickerLamps(t) {
    for (const l of this.lamps) l.glow.alpha = candle(t, l.plan.phase);
  }
  updateBat(b, index, dt) {
    if (!b.flying) {
      b.wait -= dt;
      if (b.wait > 0) return;
      const { mapWidth, mapHeight } = this.opts;
      const leftToRight = (Math.floor(this.t * 7) + index) % 2 === 0;
      b.fromX = leftToRight ? -12 : mapWidth + 12;
      b.toX = leftToRight ? mapWidth + 12 : -12;
      b.baseY = mapHeight * (0.12 + 0.55 * ((this.t * 0.37 + index * 0.31) % 1));
      b.swing = 10 + 8 * ((index + 1) % 3);
      b.duration = 6.5 + index * 1.2;
      b.t = 0;
      b.flying = true;
      b.g.visible = true;
      b.g.scale.x = leftToRight ? 1 : -1;
    }
    b.t += dt;
    const k = b.t / b.duration;
    if (k >= 1) {
      b.flying = false;
      b.g.visible = false;
      b.wait = 14 + index * 6 + this.t * 3 % 9;
      return;
    }
    b.g.position.set(
      b.fromX + (b.toX - b.fromX) * k,
      b.baseY + Math.sin(k * Math.PI * 3 + index) * b.swing
    );
    paintBat(b.g, Math.floor(b.t * 9) % 2 === 0);
  }
}
function candle(t, phase) {
  const ph = phase * Math.PI * 2;
  return 0.72 + 0.14 * Math.sin(t * 2.1 + ph) + 0.09 * Math.sin(t * 5.3 + ph * 1.7) + 0.05 * Math.sin(t * 13 + ph * 0.6);
}
function paintLamp(g) {
  g.rect(-2, -4, 5, 1).fill(NIGHT);
  g.rect(0, -3, 1, 1).fill(NIGHT);
  g.roundRect(-2, -2, 5, 4, 1).fill(LAMP_RED);
  g.rect(-1, -1, 2, 1).fill(LAMP_RIM);
}
function paintCobweb(g) {
  const spokes = [[15, 0], [13, 6], [9, 10], [5, 13], [0, 15]];
  for (const [x, y] of spokes) {
    g.moveTo(0, 0).lineTo(x, y).stroke({ color: WEB, width: 1, alpha: 0.8, pixelLine: true });
  }
  for (const k of [0.4, 0.7, 1]) {
    g.moveTo(spokes[0][0] * k, spokes[0][1] * k);
    for (let i = 1; i < spokes.length; i++) {
      const [ax, ay] = spokes[i - 1];
      const [bx, by] = spokes[i];
      g.quadraticCurveTo((ax + bx) * k * 0.44, (ay + by) * k * 0.44, bx * k, by * k);
    }
    g.stroke({ color: WEB, width: 1, alpha: 0.6, pixelLine: true });
  }
}
function paintPumpkin(g, size) {
  if (size === "floor") {
    g.ellipse(6, 0, 6, 1.5).fill({ color: NIGHT, alpha: 0.35 });
    g.roundRect(0, -9, 12, 9, 3).fill(ORANGE);
    g.roundRect(0, -9, 3, 9, 2).fill(ORANGE_DARK);
    g.roundRect(9, -9, 3, 9, 2).fill(ORANGE_DARK);
    g.rect(4, -9, 1, 9).fill({ color: ORANGE_DARK, alpha: 0.55 });
    g.rect(7, -9, 1, 9).fill({ color: ORANGE_DARK, alpha: 0.55 });
    g.rect(2, -8, 3, 1).fill(ORANGE_LIGHT);
    g.rect(5, -12, 2, 3).fill(STEM);
    g.rect(7, -12, 2, 1).fill(STEM);
    return;
  }
  g.ellipse(4, 0, 4, 1).fill({ color: NIGHT, alpha: 0.3 });
  g.roundRect(0, -6, 8, 6, 2).fill(ORANGE);
  g.roundRect(0, -6, 2, 6, 1).fill(ORANGE_DARK);
  g.roundRect(6, -6, 2, 6, 1).fill(ORANGE_DARK);
  g.rect(2, -5, 2, 1).fill(ORANGE_LIGHT);
  g.rect(3, -8, 2, 2).fill(STEM);
}
function paintFace(g, size, light) {
  const fill = { color: FLAME, alpha: light };
  if (size === "floor") {
    g.rect(2, -7, 2, 2).fill(fill);
    g.rect(8, -7, 2, 2).fill(fill);
    g.rect(5, -5, 2, 1).fill(fill);
    g.rect(2, -3, 8, 1).fill(fill);
    g.rect(3, -2, 2, 1).fill(fill);
    g.rect(7, -2, 2, 1).fill(fill);
    return;
  }
  g.rect(1, -5, 2, 1).fill(fill);
  g.rect(5, -5, 2, 1).fill(fill);
  g.rect(2, -3, 4, 1).fill(fill);
}
function paintCandyBowl(g) {
  const sweets = [[0, -6], [3, -7], [6, -6], [2, -5], [4, -5]];
  sweets.forEach(([x, y], i) => g.rect(x, y, 2, 2).fill(CANDY[i % CANDY.length]));
  g.roundRect(0, -4, 8, 4, 2).fill(NIGHT);
  g.rect(1, -4, 6, 1).fill(PURPLE);
  g.rect(2, -2, 1, 1).fill(ORANGE);
  g.rect(5, -2, 1, 1).fill(ORANGE);
}
function paintBat(g, wingsUp) {
  g.clear();
  g.rect(-1, -1, 3, 3).fill(NIGHT);
  g.rect(-1, -2, 1, 1).fill(NIGHT);
  g.rect(1, -2, 1, 1).fill(NIGHT);
  const y = wingsUp ? -3 : 0;
  const tip = wingsUp ? -1 : 2;
  g.poly([-1, 0, -4, y, -7, tip, -4, 1]).fill(NIGHT);
  g.poly([2, 0, 5, y, 8, tip, 5, 1]).fill(NIGHT);
}
function loadTexture(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      // Each mount owns fresh images. Bypass Pixi's persistent texture cache.
      const tex = Texture.from(img, true);
      tex.source.scaleMode = "nearest";
      resolve(tex);
    };
    img.onerror = () => reject(new Error("failed to load " + url.slice(0, 40)));
    img.src = url;
  });
}
function liveActivity(agent, fallback, t) {
  if (agent.exit) return t(exitWordKey(agent.exit.verdict));
  const label = floorActivityLabel(agent.status, agent.action, (action) => {
    const word = floorActionWord(action);
    return word ? t(word.key, word.vars) : action;
  }, (status) => t(`pro.status.${status}`));
  return label || firstWords(agent.lastPrompt) || fallback;
}
function firstWords(prompt, maxWords = 6, maxChars = 42) {
  if (!prompt) return "";
  const words = prompt.trim().split(/\s+/);
  let out = words.slice(0, maxWords).join(" ");
  const truncatedWords = words.length > maxWords;
  if (out.length > maxChars) out = out.slice(0, maxChars).trimEnd();
  else if (truncatedWords) out += "…";
  return out;
}
const loadFloorPack = floorPackLoader(loadStationPack);
function OfficeFloor({ crowd = false, demoCards = null, onNoteStep, onPage, onCannotDraw, onFallback, onSpots } = {}) {
  const { t } = useTranslation();
  const officeTheme = useStore((s) => s.officeTheme);
  const wantsPack = isStationPack(officeTheme);
  const [state, setState] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!wantsPack) {
      setState(null);
      return;
    }
    let live = true;
    setState(null);
    loadFloorPack(officeTheme).then(
      ({ pack, diagnostics }) => {
        if (!live) return;
        if (!pack) console.warn(`[OfficeFloor] theme "${officeTheme}" cannot be used; showing the office:
` + diagnostics.filter((d) => d.level === "error").map((d) => "  " + d.message).join("\n"));
        setState({ id: officeTheme, pack, failed: !pack });
      },
      (e) => {
        if (!live) return;
        console.warn(`[OfficeFloor] theme "${officeTheme}" could not be loaded; showing the office:`, e);
        setState({ id: officeTheme, pack: null, failed: true });
      }
    );
    return () => {
      live = false;
    };
  }, [officeTheme, wantsPack]);
  const [sceneFailed, setSceneFailed] = reactExports.useState(null);
  reactExports.useEffect(() => {
    setSceneFailed(null);
  }, [officeTheme]);
  const failedId = state?.failed ? state.id : sceneFailed === officeTheme ? officeTheme : null;
  const [failedName, setFailedName] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!failedId) return;
    let live = true;
    void savedThemeName(failedId).then((label) => {
      if (live) setFailedName({ id: failedId, label });
    });
    return () => {
      live = false;
    };
  }, [failedId]);
  const failed = failedId && failedName?.id === failedId ? failedName : null;
  const name = failed ? failed.label ?? t("pro.home.floor.yourTheme") : null;
  const named = !!failed?.label;
  reactExports.useEffect(() => {
    onFallback?.(name, named);
  }, [name, named, onFallback]);
  if (wantsPack && (!state || state.id !== officeTheme)) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: "100%", height: "100%", background: hex(colors.ink[900]) } });
  if (state?.pack) return /* @__PURE__ */ jsxRuntimeExports.jsx(StationFloor, { crowd, demoCards, onNoteStep, pack: state.pack, onPage, onSpots, dataFeed: openFloorDataFeed });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    style: { position: "relative", width: "100%", height: "100%" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeScene, { crowd, demoCards, onNoteStep, onPage, onCannotDraw, onSpots, onThemeFailed: setSceneFailed }),
      name && !onFallback && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "status", style: { position: "absolute", left: 8, bottom: 8, right: 8, padding: "6px 10px", background: "rgba(20,16,24,0.85)", color: "#ffd0b5", fontFamily: "monospace", fontSize: 12, pointerEvents: "none" }, children: t("stationFloor.packFailed", { name }) })
    ]
  });
}
function OfficeScene({ crowd, demoCards, onNoteStep, onPage, onCannotDraw, onSpots, onThemeFailed }) {
  const cannotDrawRef = reactExports.useRef(onCannotDraw);
  cannotDrawRef.current = onCannotDraw;
  const spotsRef = reactExports.useRef(onSpots);
  spotsRef.current = onSpots;
  const themeFailedRef = reactExports.useRef(onThemeFailed);
  themeFailedRef.current = onThemeFailed;
  const { t, i18n } = useTranslation();
  const activity = (a, fallback = "") => liveActivity(a, fallback, t);
  const hostRef = reactExports.useRef(null);
  const [shape, setShape] = reactExports.useState({ w: OFFICE_FLOOR.w, h: OFFICE_FLOOR.h });
  const [fill, setFill] = reactExports.useState(hex(colors.ink[900]));
  const offsetRef = reactExports.useRef({ x: 0, y: 0 });
  const appRef = reactExports.useRef(null);
  const demoCardsRef = reactExports.useRef(demoCards);
  reactExports.useEffect(() => {
    demoCardsRef.current = demoCards;
    appRef.current?.resetBoardTrips?.();
  }, [demoCards]);
  const crowdRef = reactExports.useRef(crowd);
  reactExports.useEffect(() => {
    crowdRef.current = crowd;
    appRef.current?.syncCrowd?.();
  }, [crowd]);
  const mountIdRef = reactExports.useRef(0);
  const [glGeneration, setGlGeneration] = reactExports.useState(0);
  const initRetriesRef = reactExports.useRef(0);
  const officeTheme = useStore((s) => s.officeTheme);
  const fullscreenAgentId = useStore((s) => s.fullscreenAgentId);
  const ideOpen = useStore((s) => s.ideOpen);
  const [docHidden, setDocHidden] = reactExports.useState(() => document.hidden);
  reactExports.useEffect(() => {
    const onVis = () => setDocHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);
  const [windowHidden, setWindowHidden] = reactExports.useState(false);
  reactExports.useEffect(() => {
    let heard = false;
    const off = window.cth.onWindowVisibility?.((v) => {
      heard = true;
      setWindowHidden(v.hidden === true);
    });
    void window.cth.getWindowVisibility?.().then((v) => {
      if (!heard) setWindowHidden(v?.hidden === true);
    }).catch(() => {
    });
    return () => {
      off?.();
    };
  }, []);
  reactExports.useEffect(() => {
    if (!windowHidden) return;
    const onScreen = () => setWindowHidden(false);
    window.addEventListener("pointermove", onScreen, true);
    window.addEventListener("keydown", onScreen, true);
    window.addEventListener("resize", onScreen, true);
    return () => {
      window.removeEventListener("pointermove", onScreen, true);
      window.removeEventListener("keydown", onScreen, true);
      window.removeEventListener("resize", onScreen, true);
    };
  }, [windowHidden]);
  const paused = floorPaused({ fullscreen: !!fullscreenAgentId, ideOpen, docHidden, windowHidden });
  const pausedRef = reactExports.useRef(paused);
  reactExports.useEffect(() => {
    pausedRef.current = paused;
    if (paused) appRef.current?.floorDelta?.(0);
    applyFloorPause([appRef.current?.ticker, Ticker.system], paused);
    if (paused) {
      appRef.current?.finishDepartures?.();
      appRef.current?.floorEvents?.clear();
    }
  }, [paused]);
  reactExports.useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    while (host.firstChild) host.removeChild(host.firstChild);
    const mountId = ++mountIdRef.current;
    const app = new Application();
    appRef.current = app;
    let retry;
    const dispose = floorDisposer(app, FLOOR_DESTROY);
    const runtimes = /* @__PURE__ */ new Map();
    const seatClaims = /* @__PURE__ */ new Set();
    const pendingAdds = /* @__PURE__ */ new Set();
    const init = async () => {
      const theme = await loadTheme(officeTheme, (id) => themeFailedRef.current(id));
      const power = await floorPowerPreference();
      if (mountIdRef.current !== mountId) return;
      await app.init({
        // No colour at all on Home: Pixi clears to it unmultiplied, so even at alpha 0 it lightens the page behind.
        ...onPage ? { backgroundAlpha: 0 } : { background: hexNum(theme.palette.background) },
        antialias: false,
        roundPixels: true,
        // resolution: 1 let the OS/browser upscale the canvas on scaled and
        // HiDPI displays (125–150% is the Windows laptop default), blurring
        // everything — worst of all the bubble text, which is small to begin
        // with. Render at the real device pixel density instead, floored at 2
        // so the half-scale-supersampled bubble text stays legible even at
        // 100% scaling. autoDensity keeps the canvas CSS size in logical px.
        resolution: floorResolution(host.clientWidth || 800, host.clientHeight || 600, 2),
        autoDensity: true,
        width: host.clientWidth || 800,
        height: host.clientHeight || 600,
        // Graphics on GPU: ask for the faster graphics card (the mode this run started with).
        ...power
      });
      if (mountIdRef.current !== mountId) {
        dispose();
        return;
      }
      while (host.firstChild) host.removeChild(host.firstChild);
      host.appendChild(app.canvas);
      recordFloorRenderer(app);
      app.__glRecovery = installContextLossRecovery(app.canvas, {
        onRebuild: () => {
          if (mountIdRef.current === mountId) setGlGeneration((n) => n + 1);
        },
        onGiveUp: () => {
          if (mountIdRef.current !== mountId) return;
          cannotDrawRef.current?.();
          host.appendChild(floorNote(t("office.gpuError")));
        }
      });
      const tiles = await Promise.allSettled(themeTilesetUrls(theme).map(loadTexture));
      const failed = tiles.find(tile => tile.status === "rejected");
      const tilesetTextures = tiles.map(tile => tile.value);
      if (failed || mountIdRef.current !== mountId) {
        for (const tex of tilesetTextures) tex?.destroy(true);
        if (failed) throw failed.reason;
        dispose();
        return;
      }
      const world = new Container();
      app.stage.addChild(world);
      const mapRenderer = new TiledMapRenderer(resolveThemeMap(theme), tilesetTextures);
      // Canvas would replay every tile for every frame. Cache just the static
      // layer at native pixel size. GPU renderers already batch the atlas.
      if (app.renderer.canvasContext && mapRenderer.tiles &&
        Math.max(mapRenderer.width, mapRenderer.height) * mapRenderer.tileSize <= 2048) {
        mapRenderer.tiles.cacheAsTexture({ resolution: 1, scaleMode: "nearest" });
      }
      world.addChild(mapRenderer.getContainer());
      installCanvasDamage(app, world, mapRenderer.tiles);
      const charLayer = mapRenderer.getCharacterContainer();
      for (const p of theme.placed ?? []) {
        try {
          const placedTex = await loadTexture(p.url);
          if (mountIdRef.current !== mountId) {
            placedTex.destroy(true);
            break;
          }
          const sprite = new Sprite(placedTex);
          sprite.once("destroyed", () => placedTex.destroy(true));
          sprite.position.set(p.x, p.y);
          const root = mapRenderer.getContainer();
          if (p.depth === "below") root.addChildAt(sprite, root.getChildIndex(charLayer));
          else if (p.depth === "above") root.addChild(sprite);
          else {
            sprite.zIndex = p.y + sprite.height;
            charLayer.addChild(sprite);
          }
        } catch (e) {
          console.warn("[OfficeFloor] a picture of the theme could not be drawn:", e);
        }
      }
      if (mountIdRef.current !== mountId) {
        dispose();
        return;
      }
      console.log(`[OfficeFloor] map ${mapRenderer.width}x${mapRenderer.height}, ${mapRenderer.tileCount} tile sprites rendered`);
      const camera = new Camera(world);
      camera.setMapSize(mapRenderer.width * mapRenderer.tileSize, mapRenderer.height * mapRenderer.tileSize);
      if (theme.art) camera.setArt(theme.art.x, theme.art.y, theme.art.w, theme.art.h);
      if (mountIdRef.current === mountId) {
        setShape(theme.art ? { w: theme.art.w, h: theme.art.h } : { w: mapRenderer.width * mapRenderer.tileSize, h: mapRenderer.height * mapRenderer.tileSize });
        setFill(hex(theme.palette.background));
      }
      camera.setViewSize(app.screen.width, app.screen.height);
      camera.fitToScreen();
      if (onPage) camera.snapToTarget();
      const calTs = mapRenderer.tileSize;
      const calG = new Graphics();
      calG.eventMode = "static";
      calG.cursor = "pointer";
      calG.hitArea = new Rectangle(-2, -3, 20, 25);
      calG.position.set(theme.anchors.calendar.x * calTs + 8, theme.anchors.calendar.y * calTs + 5);
      calG.zIndex = 3 * calTs;
      calG.on("pointertap", (ev) => {
        ev.stopPropagation();
        const st = useStore.getState();
        const god = st.agents.find((a) => a.isGod);
        if (god) st.select(god.id);
        st.requestCommandCenterTab("triggers");
      });
      calG.rect(7, -2, 2, 2).fill(4864850);
      calG.rect(0, 0, 16, 20).fill(4864850);
      calG.rect(1, 1, 14, 18).fill(15919832);
      calG.rect(1, 1, 14, 4).fill(13193039);
      calG.rect(4, 0, 1, 2).fill(14209988);
      calG.rect(11, 0, 1, 2).fill(14209988);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 5; c++) {
          calG.rect(2 + c * 3, 7 + r * 4, 2, 2).fill(12102544);
        }
      }
      calG.rect(8, 11, 2, 2).fill(13193039);
      charLayer.addChild(calG);
      const routes = floorRoutes(mapRenderer);
      const traffic = floorTraffic(
        mapRenderer.tileSize * 0.83,
        (x, y) => mapRenderer.isWalkable(
          Math.floor(x / mapRenderer.tileSize),
          Math.floor((y - mapRenderer.tileSize / 2) / mapRenderer.tileSize)
        )
      );
      // Monitors belong to fixed desks, not to the residents passing through.
      // Their containers live in charLayer and are destroyed with the floor.
      const deskScreens = new Map();
      const seatTiles = [];
      const seatSeen = /* @__PURE__ */ new Set();
      const addSeat = (t2) => {
        if (!t2) return;
        const k = `${t2.x},${t2.y}`;
        if (seatSeen.has(k)) return;
        seatSeen.add(k);
        seatTiles.push({ x: t2.x, y: t2.y });
      };
      for (const name of theme.primarySeatNames) addSeat(mapRenderer.getSpawnPoint(name));
      const entrance = mapRenderer.getSpawnPoint("entrance") ?? { x: Math.floor(mapRenderer.width / 2), y: mapRenderer.height - 2 };
      const reachable = routes.reachable(entrance);
      const available = (p) => !seatSeen.has(`${p.x},${p.y}`) && mapRenderer.isWalkable(p.x, p.y) && reachable(p);
      const meeting = meetingSeats(mapRenderer, available);
      for (const { tile } of meeting) seatSeen.add(`${tile.x},${tile.y}`);
      const cafeSpots = cafeSeats(mapRenderer, theme.cafeSeatNames, available);
      const spare = mapRenderer.getSpawnPoint("warroom-seat");
      if (spare && available(spare)) addSeat(spare);
      const deskCount = seatTiles.length;
      // Reserve actual chairs first. Overflow stands in side rooms, never
      // on a meeting approach, appliance, waiting point or the entrance.
      const boardroom = mapRenderer.getZone("boardroom");
      const inBoardroom = (x, y) => boardroom && x >= boardroom.x && x < boardroom.x + boardroom.width && y >= boardroom.y && y < boardroom.y + boardroom.height;
      const desk = seatTiles[0];
      const visitorSpot = theme.id === "office" && desk
        ? [3, 2].map(dy => ({ x: desk.x, y: desk.y + dy })).find(available) : null;
      // Approach from the aisle. The two monitors below the board block the middle tiles.
      const approach = dx => ({ x: theme.anchors.boards.x + dx, y: theme.anchors.boards.y + 1 });
      const stops = { blocked: approach(2), todo: approach(3), done: approach(6) };
      const noteStops = Object.values(stops).every(available) ? stops : null;
      const reserved = new Set([entrance, ...Object.values(noteStops ?? {}), ...(visitorSpot ? [visitorSpot] : []), ...theme.errandSpots.map(e => e.stand),
        theme.coffee.trayStand, theme.coffee.machineStand, theme.coffee.sinkStand,
        ...cafeSpots.map(s => s.tile)
      ].map(routes.index));
      const openSpot = p => !inBoardroom(p.x, p.y) && !reserved.has(routes.index(p)) && available(p);
      if (theme.id === "office") {
        for (const [x, y] of [[28, 8], [30, 8], [32, 8], [20, 10], [22, 10], [24, 10], [4, 20], [9, 20], [13, 20]]) {
          if (openSpot({ x, y })) addSeat({ x, y });
        }
      }
      // Prefer the edges of open areas with more than one way out.
      const clear = [];
      for (let y = 3; y < mapRenderer.height - 1; y++) for (let x = 1; x < mapRenderer.width - 1; x++) {
        if (!mapRenderer.isWalkable(x, y) || !openSpot({ x, y })) continue;
        const horizontal = mapRenderer.isWalkable(x - 1, y) || mapRenderer.isWalkable(x + 1, y);
        const vertical = mapRenderer.isWalkable(x, y - 1) || mapRenderer.isWalkable(x, y + 1);
        if (horizontal && vertical && Math.abs(x - entrance.x) + Math.abs(y - entrance.y) > 1) clear.push({ x, y });
      }
      const separated = (a, b) => a.x !== b.x || Math.abs(a.y - b.y) >= 2;
      for (const point of clear) {
        if (seatTiles.every(p => separated(p, point))) addSeat(point);
      }
      for (const point of clear) addSeat(point);
      const GOD_SEAT = 0;
      const claimSeat = (agent) => {
        if (agent.isGod) {
          seatClaims.add(GOD_SEAT);
          return GOD_SEAT;
        }
        for (let i = 1; i < seatTiles.length; i++) {
          if (!seatClaims.has(i)) {
            seatClaims.add(i);
            return i;
          }
        }
        return null;
      };
      for (const seat of meeting) {
        seat.partner = cafeSpots.length + meeting.findIndex(other =>
          other !== seat && other.chair.x === seat.chair.x);
        if (seat.partner < cafeSpots.length) seat.partner = -1;
      }
      cafeSpots.push(...meeting);
      const cafeTaken = new Array(cafeSpots.length).fill(null);
      let actors = new Map();
      const agentById = id => actors.get(id);
      const chairs = new Set(cafeSpots.filter(s => s.spot === "table" && !s.chair).map(s => routes.index(s.tile)));
      const avoid = new Set();
      const route = (character, goal, detour = false) => {
        avoid.clear();
        for (const i of chairs) avoid.add(i);
        for (const rt of runtimes.values()) {
          const other = rt.character;
          if (other === character) continue;
          // A meeting guest sits over a solid tile, leaving the aisle free.
          if (other.isSitting() && other.chairRoute) continue;
          avoid.add(routes.index(other.getTilePosition()));
          if (other.path.length) avoid.add(routes.index(other.path[0]));
        }
        const from = character.getTilePosition();
        return routes.plan(from, goal, avoid, chairs, detour ? character.path.length : null);
      };
      const TRAY_TILE = theme.coffee.trayTile;
      const TRAY_STAND = theme.coffee.trayStand;
      const MACHINE_STAND = theme.coffee.machineStand;
      const SINK_TILE = theme.coffee.sinkTile;
      const SINK_STAND = theme.coffee.sinkStand;
      const MAX_CUPS = theme.coffee.maxCups;
      let cleanCups = MAX_CUPS;
      const ts0 = mapRenderer.tileSize;
      const trayG = new Graphics();
      trayG.eventMode = "none";
      trayG.position.set(TRAY_TILE.x * ts0, TRAY_TILE.y * ts0);
      trayG.zIndex = (TRAY_TILE.y + 1) * ts0;
      charLayer.addChild(trayG);
      const drawTray = () => {
        trayG.clear();
        const slots = [[2, 10], [9, 10], [2, 15], [9, 15]];
        for (let i = 0; i < cleanCups && i < slots.length; i++) {
          paintCup(trayG, slots[i][0], slots[i][1]);
        }
      };
      drawTray();
      const sinkG = new Graphics();
      sinkG.eventMode = "none";
      sinkG.position.set(SINK_TILE.x * ts0, SINK_TILE.y * ts0);
      sinkG.zIndex = (SINK_TILE.y + 1) * ts0;
      charLayer.addChild(sinkG);
      const washDuration = 3.5;
      let sinkFrame;
      const drawSink = rt => {
        const time = rt ? rt.run.timer : -1;
        // The mug is hidden behind the torso on the last step to the
        // counter. Leave the aisle tile reserved for the walk back.
        const step = Math.min(time, washDuration - time);
        const frame = step < .5 ? -1 : Math.floor(time * 12);
        if (rt && frame < 0) {
          const c = rt.character;
          const k = seatEase(step * 2);
          c.sprite.setPosition(c.px - Math.round(11 * k), c.py - Math.round(18 * k));
          c.sprite.setAnimation("walk", "up");
          c.sprite.sprite.currentFrame = Math.floor(step * 8);
          rt.run.grip = "";
        }
        if (frame === sinkFrame) return;
        sinkFrame = frame;
        const g = sinkG.clear();
        // Steel rim, inset bowl and a bent spout on the back edge.
        g.rect(1, 6, 14, 11).fill(0x5d596a);
        g.rect(2, 6, 12, 10).fill(0xc4d0d4);
        g.rect(3, 7, 10, 8).fill(0x536070);
        g.rect(4, 9, 8, 6).fill(0x8496a3);
        g.rect(8, 12, 2, 1).fill(0x535368);
        g.rect(6, 2, 2, 5).rect(7, 2, 4, 2).rect(9, 4, 2, 2).fill(0x505369);
        g.rect(6, 2, 4, 1).rect(6, 3, 1, 3).rect(9, 4, 1, 1).fill(0xb3c3cc);
        g.rect(7, 2, 2, 1).rect(3, 15, 7, 1).fill(0xeef4ef);
        if (frame < 0) return;
        // One beat drives both the sleeve and the mug. Rinse, drain,
        // rinse again, then lift the clean mug clear of the water.
        const dip = frame >= 11 && frame < 15 || frame >= 21 && frame < 25;
        const pour = frame >= 16 && frame < 19 || frame >= 28 && frame < 32;
        const lift = pour || frame >= 27;
        const c = rt.character;
        c.sprite.setPosition(c.px - 11, c.py - 18);
        c.sprite.setAnimation("idle", "up");
        rt.run.grip = lift ? "washLift" : dip ? "washDip" : "wash";
        const running = frame >= 9 && frame < 26;
        const y = lift ? 13 : dip ? 16 : 15;
        const x = dip ? 7 : 6;
        g.rect(4, 11, 8, 4).fill(0x76b7ca);
        if (pour) {
          // Turn the rim down over the drain, pivoting around the handle.
          g.rect(5, 9, 6, 4).rect(7, 8, 5, 6).fill(0x504659);
          g.rect(6, 10, 4, 2).rect(7, 9, 4, 4).fill(0xf2eee2);
          g.rect(8, 9, 1, 2).rect(7, 11, 1, 2).fill(0xe8c04d);
          g.rect(10, 10, 1, 2).rect(9, 12, 1, 1).fill(0xffffff);
          g.rect(11, 11, 1, 4).rect(10, 14, 2, 1).fill(0xaff1fc);
        } else {
          g.rect(x - 1, y - 5, 7, 6).fill(0x504659);
          paintCup(g, x, y, true);
          g.rect(x + 1, y - 4, 3, 1).fill(0x86b7c7);
        }
        if (running) {
          g.rect(9, 6, 2, y - 9).fill(0x78c9e7);
          g.rect(9 + frame % 2, 6 + frame % 4, 1, 2).fill(0xe2fbff);
          g.rect(x + 1, y - 4, 2, 1).rect(11, 13 - frame % 2, 2, 2).fill(0xd7faff);
          g.rect(12, 12 - frame % 3, 1, 1).rect(5, 14, 2, 1).fill(0xffffff);
        }
        if (frame === 32 || frame === 33) g.rect(9, 13 + frame % 2, 1, 1).fill(0xceffff);
        g.rect(3, 15, 10, 1).fill(0xd9e4e6);
        g.rect(3, 16, 10, 1).fill(0x5d596a);
      };
      const leaveSink = c => {
        c.sprite.setPosition(c.px, c.py);
        c.sprite.setAnimation("idle", "up");
        drawSink();
      };
      drawSink();
      const machineG = new Graphics();
      machineG.eventMode = "none";
      machineG.position.set(MACHINE_STAND.x * ts0, (MACHINE_STAND.y - 3) * ts0);
      machineG.zIndex = (MACHINE_STAND.y - 1) * ts0;
      charLayer.addChild(machineG);
      let machineBusy = 0;
      const drawMachine = (t2) => {
        machineG.clear();
        if (machineBusy <= 0) return;
        for (let i = 0; i < 2; i++) {
          const ph = (t2 * 0.9 + i * 0.5) % 1;
          machineG.rect(6 + i * 3, 2 - Math.round(ph * 5), 1, 1).fill({ color: 16777215, alpha: 0.6 * (1 - ph) });
        }
      };
      // A mug has one owner from the tray through the rinse. Cancellation
      // (new work, reduced motion, removal) puts it back exactly once.
      const releaseRun = (rt) => {
        if (!rt.run) return;
        const c = rt.character;
        const { phase } = rt.run;
        if (rt.run.preview) trace?.("cancelled", "wash");
        rt.run = void 0;
        if (rt.mugSeat) {
          cafeTaken[rt.mugSeat.spotIdx] = null;
          rt.mugSeat = null;
        }
        c.arrivalCallback = null;
        c.thoughtBubble.hide();
        if (phase === "washing" || c.isCarryingCup() || c.hasCupOnDesk()) {
          c.setCarryingCup(false);
          c.setCupOnDesk(false);
          cleanCups = Math.min(MAX_CUPS, cleanCups + 1);
          drawTray();
        }
        if (phase === "brewing") {
          machineBusy = 0;
          drawMachine(0);
        }
        if (phase === "washing") leaveSink(c);
      };
      const finishRun = (rt) => {
        releaseRun(rt);
        const id = rt.character.agentId;
        if (notes.has(id)) return;
        const agent = agentById(id);
        if (agent && floorMode(agent) === "busy") applyState(agent, rt, true);
        else startBreak(id, rt);
      };
      const startRunLeg = (rt, phase, preview = false) => {
        rt.run = { phase, timer: 0 };
        if (preview) rt.run.preview = true;
        const c = rt.character;
        c.thoughtBubble.hide();
        const dest = {
          toTray: TRAY_STAND, toMachine: MACHINE_STAND, toDesk: c.getDeskTile(),
          toSip: rt.mugSeat?.tile, toSink: SINK_STAND, toTrayBack: TRAY_STAND
        }[phase];
        c.walkToAndThen(dest, () => {
          if (!rt.run || rt.run.phase !== phase) return;
          const atTray = phase === "toTray" || phase === "toTrayBack";
          c.faceDirection(atTray && TRAY_STAND.y < TRAY_TILE.y ? "down" : "up");
          if (phase === "toSip") {
            c.sitInPlace(rt.mugSeat.facing, rt.mugSeat.chair);
            rt.run = { phase: "drinking", timer: 0 };
          } else if (phase === "toDesk") {
            c.sitAtDesk(false);
            if (c.cupSpot) {
              c.setCarryingCup(false);
              c.setCupOnDesk(true);
            }
            rt.run = { phase: "drinking", timer: 0 };
          } else if (phase === "toTray") {
            if (cleanCups <= 0) {
              rt.run = { phase: "placing", timer: -1 };
              return;
            }
            cleanCups--;
            drawTray();
            c.setCarryingCup(true);
            rt.run = { phase: "taking", timer: 0 };
          } else if (phase === "toMachine") {
            c.thoughtBubble.show(t("office.mugs.brewing"), null, true);
            machineBusy = 2.6;
            rt.run = { phase: "brewing", timer: 0 };
          } else if (phase === "toSink") {
            c.thoughtBubble.show(t("office.mugs.washing"), null, "beside");
            c.setCarryingCup(false);
            rt.run.phase = "washing";
            rt.run.timer = 0;
            if (preview) trace?.("started", "wash", [c.agentId]);
          } else {
            c.setCarryingCup(false);
            cleanCups = Math.min(MAX_CUPS, cleanCups + 1);
            drawTray();
            rt.run = { phase: "placing", timer: 0 };
          }
        });
      };
      let nextCoffee = 9;
      const coffeeReady = [TRAY_STAND, MACHINE_STAND, SINK_STAND].every(p =>
        mapRenderer.isWalkable(p.x, p.y) && reachable(p));
      let fxClock = 0;
      const onBreak = rt => rt.mode === "idle" || rt.mode === "sleeping";
      const availableResidents = () => {
        if (reviews.waiting) return [];
        const people = [...runtimes.values()].filter(rt => !agentById(rt.character.agentId)?.isGod && onBreak(rt));
        const ready = people.filter(rt => rt.brk?.phase === "lingering" && !social.holds(rt));
        // In small offices a coffee run and an errand can empty both rooms.
        // Give people time to sit and talk before sending somebody else out.
        if (ready.length < Math.min(3, people.length)) return [];
        const plan = roomPlan();
        if (people.length >= 2 && plan.meetingDue && plan.meeting < 2) return [];
        if (people.length >= 4 && plan.cafeDue && plan.cafe < 2 && ready.length <= 3) return [];
        return ready.filter(rt => !speaking(rt) && elapsed - rt.satAt >= 7 &&
          !(rt.brk.place === "meeting" && plan.meeting <= 2 && (plan.meetingDue || people.length > 2)) &&
          !(rt.brk.place === "cafe" && plan.cafe <= 2 && plan.cafeDue && people.length >= 2));
      };
      const stationFree = station => {
        for (const rt of runtimes.values()) {
          if (rt.run && coffeeStation(rt.run.phase) === station) return false;
        }
        return true;
      };
      // The rinse ends at the tray. Wait with the coffee while seated so
      // nobody has to stand at the sink behind another resident's pickup.
      const returnLaneFree = () => stationFree("sink") && stationFree("tray");
      const updateCoffeeRuns = (dt) => {
        fxClock += dt;
        if (machineBusy > 0) {
          machineBusy -= dt;
          drawMachine(fxClock);
        }
        let active = 0, resting = 0;
        for (const rt of runtimes.values()) {
          if (onBreak(rt) && rt.seatIndex > 0 && !rt.report && !rt.retireAt) resting++;
          const run = rt.run;
          if (!run) continue;
          run.timer += dt;
          switch (run.phase) {
            case "toSip":
            case "toDesk":
            case "toTray":
            case "toMachine":
            case "toSink":
            case "toTrayBack":
              if (run.timer > 32) finishRun(rt);
              break;
            case "taking":
              if (run.timer >= 0.8 && stationFree("machine")) startRunLeg(rt, "toMachine");
              break;
            case "brewing":
              if (run.timer >= 2.6) startRunLeg(rt, rt.mugSeat ? "toSip" : "toDesk");
              break;
            case "drinking":
              const sip = notes.has(rt.character.agentId) ? 1 : rt.character.hasCupOnDesk() ? 8 : 4;
              if (run.timer >= sip && returnLaneFree()) {
                rt.character.setCupOnDesk(false);
                rt.character.setCarryingCup(true);
                startRunLeg(rt, "toSink");
              }
              break;
            case "washing":
              if (run.timer < washDuration) drawSink(rt);
              else {
                leaveSink(rt.character);
                if (run.preview) trace?.("completed", "wash", [rt.character.agentId]);
                rt.character.setCarryingCup(true);
                startRunLeg(rt, "toTrayBack");
              }
              break;
            case "placing":
              if (run.timer >= 0.6) finishRun(rt);
              break;
          }
          if (rt.run) active++;
          else nextCoffee = Math.max(nextCoffee, elapsed + 5);
        }
        if (!coffeeReady || elapsed < nextCoffee || officeAsleep || !cleanCups ||
          active >= coffeeCapacity(resting, MAX_CUPS) || !returnLaneFree() || !stationFree("machine")) return;
        nextCoffee = elapsed + 3;
        const ready = availableResidents();
        // First serve someone already near the tray, then rotate fairly.
        ready.sort((a, b) => (a.lastCoffee ?? -1) - (b.lastCoffee ?? -1) ||
          Number(b.brk.place === "cafe") - Number(a.brk.place === "cafe"));
        if (!ready.length || !pace.depart(elapsed)) return;
        const rt = ready[0];
        nextCoffee = elapsed + 10;
        rt.lastCoffee = elapsed;
        if (rt.brk.spotIdx >= 0 && (rt.brk.place === "cafe" || rt.character.standing)) {
          const { spotIdx, place } = rt.brk;
          rt.mugSeat = { ...cafeSpots[spotIdx], spotIdx, place };
          rt.brk = null;
        } else releaseBreak(rt);
        startRunLeg(rt, "toTray");
      };
      const reducedMotion = floorMotion();
      const cadence = floorPace(app.ticker, reducedMotion);
      const pace = restPace();
      let elapsed = 0;
      const trace = floorDemoEnabled() ? reportAnimation : null;
      const social = socialFloor(runtimes, false, null, trace, invitePreview);
      // Only borrow settled, off-duty residents. Existing reservations (including
      // people already walking over) count towards the pair. Never evict a seat.
      function invitePreview(room) {
        const open = cafeSpots.filter((s, i) => !cafeTaken[i] &&
          s.spot === (room === "cafe" ? "table" : "meeting")).length;
        if (!open) return;
        let needed = 2;
        const ready = [];
        for (const [id, rt] of runtimes) {
          if (rt.seatIndex <= 0 || !onBreak(rt) || !rt.brk || rt.err || rt.run ||
            rt.report || rt.retireAt || rt.fading || rt.review || rt.conversation ||
            notes.has(id) || visits.visiting(rt.character) || !rt.character.isVisible) continue;
          if (rt.brk.place === room) needed--;
          else if (rt.brk.phase === "lingering" && !rt.character.chairSteps.length) ready.push(rt);
        }
        if (needed <= 0 || ready.length < needed || open < needed) return;
        ready.sort((a, b) => Number(b.brk.place === "desk") - Number(a.brk.place === "desk"));
        for (const guest of ready.slice(0, needed)) {
          releaseBreak(guest);
          startBreak(guest.character.agentId, guest, null, false, room);
        }
      }
      const agenda = meetingAgenda();
      let sampleProject = false, sampleRaise = false;
      const laughter = new Graphics();
      laughter.eventMode = "none";
      laughter.zIndex = 99999;
      charLayer.addChild(laughter);
      const resetLaugh = (chat) => {
        if (!chat.audience) return;
        laughter.clear();
        for (const rt of chat.audience) rt.character.nod(0);
        chat.audience = null;
      };
      const giggle = (chat, age) => {
        if (!chat.audience) chat.audience = [...runtimes.values()].filter(rt =>
          onBreak(rt) && rt.brk?.place === "meeting" && rt.brk.phase === "lingering");
        laughter.clear();
        chat.audience.forEach((rt, i) => {
          const c = rt.character;
          if (!onBreak(rt) || rt.brk?.place !== "meeting" || rt.brk.phase !== "lingering") {
            c.nod(0);
            return;
          }
          const beat = age - 4.35 - laughDelay(i);
          const lift = laughLift(beat, rt.poseSeed);
          c.nod(lift ? -1 : 0);
          if (!lift) return;
          const { x, y } = c.getPixelPosition();
          const sign = c.direction === "left" ? 1 : -1;
          const side = x + sign * 8;
          laughter.rect(side - 1, y - 21, 3, 2).fill(0x74432b);
          laughter.rect(side - 1, y - 22, 3, 2).fill(0xffed9e);
          laughter.rect(side - sign * 2, y - 26, 2, 3).fill(0xffed9e);
        });
      };
      const cafeChat = { room: "cafe", next: 7, interval: 18, last: 0 };
      const conversations = [
        { room: "meeting", next: 2, interval: 7 }, cafeChat
      ];
      const meetingIn = () => sampleProject ? 0 : agenda.nextAt() - elapsed;
      const roomPlan = () => socialSeats(runtimes.values(), meeting.length ? meetingIn() : Infinity,
        cafeSpots.length - meeting.length >= 2 && elapsed - cafeChat.last >= 32);
      // Prefer residents already returning from a trip. If a room still
      // needs company, invite a settled guest on the existing departure beat.
      const inviteGuest = room => {
        const plan = roomPlan();
        if (social.waitingRoom || social.current || plan.target !== room || !cafeTaken.includes(null)) return;
        const people = [...runtimes.values()].filter(rt => rt.seatIndex > 0 && onBreak(rt));
        const guests = inviteGroup(people, plan, room, elapsed);
        if (!guests.length || !pace.depart(elapsed)) return;
        for (const guest of guests) {
          releaseBreak(guest);
          startBreak(guest.character.agentId, guest, null, false, room);
        }
      };
      const speaking = rt => !!rt.conversation;
      const stopGreeting = (speaker) => {
        for (const room of conversations) {
          const chat = room.chat;
          if (!chat || (speaker && speaker.conversation !== chat)) continue;
          for (const rt of [chat.first, chat.second]) {
            rt.conversation = null;
            if (rt.reaction?.kind === "toast") rt.reaction = null;
            rt.character.nod(0);
            rt.character.thoughtBubble.hide();
          }
          resetLaugh(chat);
          room.chat = null;
        }
      };
      let meetingGlanceTurn = 0;
      const say = (rt, text) => {
        const c = rt.character;
        if (rt.brk?.place === "meeting") {
          const listeners = [];
          for (const guest of runtimes.values()) {
            if (!onBreak(guest) || guest.conversation || guest.brk?.place !== "meeting" ||
              guest.brk.phase !== "lingering" || guest.character.chairSteps.length) continue;
            listeners.push(guest);
          }
          // Only 2 nearby guests casually glance at the speaker so the whole
          // boardroom doesn't swivel heads in unison on every line.
          if (listeners.length) {
            const turn = meetingGlanceTurn++;
            const speakerX = c.sprite.container.x;
            listeners.sort((a, b) =>
              (((a.poseSeed ?? 0) + turn * 3) % 7) - (((b.poseSeed ?? 0) + turn * 3) % 7) ||
              Math.abs(a.character.sprite.container.x - speakerX) - Math.abs(b.character.sprite.container.x - speakerX)
            );
            for (const guest of listeners.slice(0, 2)) followSpeaker(guest, speakerX, elapsed);
          }
        }
        // A bubble over the near row hides the people across the table.
        c.thoughtBubble.show(text, null, c.direction === "up" ? "below" : true);
      };
      const updateConversation = (room) => {
        if (officeAsleep) return stopGreeting();
        if (!room.chat) {
          if (reviews.waiting || elapsed < room.next || social.waitingRoom === room.room || social.current?.room === room.room) return;
          room.next = elapsed + 1;
          if (room.room === "meeting" && meetingIn() > MEETING_LEAD) return;
          if (room.room === "cafe" && roomPlan().target === "meeting") return;
          const pair = conversationPair([...runtimes.values()], cafeSpots, room.room);
          if (!pair) return inviteGuest(room.room);
          const [first, second] = pair;
          const topic = room.room === "meeting" ? sampleProject
            ? { kind: "news", project: "Demo", title: "Launch poster" } : agenda.next(elapsed)
            : { kind: "cafe" };
          if (!topic) return;
          if (room.room === "meeting") sampleProject = false;
          if (!room.lines?.length) {
            const lines = t("office.smallTalk." + room.room, { returnObjects: true });
            if (!Array.isArray(lines) || !lines.length) return;
            room.lines = lines.slice();
            for (let i = room.lines.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [room.lines[i], room.lines[j]] = [room.lines[j], room.lines[i]];
            }
            if (room.lines.length > 1 && room.lines.at(-1)[0] === room.previous) room.lines.reverse();
          }
          const [question, answer] = topic.kind === "news" ? [
            topic.project ? t("office.smallTalk.project", { name: topic.project }) : t("office.smallTalk.latest"),
            t("office.smallTalk.finished", { title: topic.title })
          ] : room.lines.pop();
          if (topic.kind !== "news") room.previous = question;
          room.last = elapsed;
          room.chat = { first, second, start: elapsed, answer, joke: topic.kind === "joke" };
          first.conversation = second.conversation = room.chat;
          first.lastSpoke = second.lastSpoke = elapsed;
          say(first, question);
          room.next = elapsed + room.interval + (room.room === "cafe" ? Math.random() * 3 : 0);
        }
        const { first, second, start, answer } = room.chat;
        const age = elapsed - start;
        if (age >= 6.4) return stopGreeting(first);
        if (answer && age >= 3.1) {
          first.character.thoughtBubble.hide();
          say(second, answer);
          room.chat.answer = null;
          room.chat.repliedAt = elapsed;
          if (room.room === "cafe" && elapsed >= (room.nextToast ?? 0)) {
            room.nextToast = elapsed + 55;
            toastPair(first, second, elapsed + .35);
          }
        }
        const nod = t => t > 0 && t < 0.55 ? Math.round(2 * Math.sin(Math.PI * t / 0.55)) : 0;
        second.character.nod(nod(age - 2.4));
        first.character.nod(nod(age - 5.4));
        if (room.chat.joke && age >= 4.35) giggle(room.chat, age);
      };
      const beginStay = (rt) => {
        const visit = rt.brk;
        if (speaking(rt)) stopGreeting(rt);
        visit.phase = rt.character.chairSteps.length ? "seating" : "lingering";
        rt.satAt = elapsed;
        visit.timer = restSeconds(rt.mode === "sleeping");
        if (rt.character.standing && visit.spotIdx < 0) visit.timer = 3;
      };
      const releaseBreak = (rt) => {
        if (!rt.brk) return;
        if (speaking(rt)) stopGreeting(rt);
        if (rt.brk.spotIdx >= 0) cafeTaken[rt.brk.spotIdx] = null;
        rt.brk = void 0;
      };
      const startBreak = (id, rt, initialRank = null, returnToDesk = false, destination = null) => {
        const c = rt.character;
        // Include characters whose frames are still loading in the reservation.
        let reserve = 0;
        for (const i of seatClaims) if (i >= deskCount) reserve++;
        for (const occupant of cafeTaken) if (runtimes.get(occupant)?.character.standing) reserve--;
        if (c.standing && !cafeTaken.includes(null)) {
          // A late arrival takes priority over someone who has a desk to use.
          const visitors = [...runtimes.values()].filter(p => !p.character.standing && p.brk?.spotIdx >= 0);
          const visitor = visitors.find(p => !speaking(p)) ?? visitors[0];
          if (visitor) {
            releaseBreak(visitor);
            startBreak(visitor.character.agentId, visitor, null, true);
          }
        }
        const plan = roomPlan();
        // Empty meetings start by invitation. An individual can join a pair.
        const prefer = destination ?? (initialRank === null && onBreak(rt) && plan.target === "cafe" ? "cafe" : null);
        const idx = returnToDesk ? -1 : restSeat(cafeSpots, cafeTaken, initialRank, destination === social.waitingRoom && destination ? null : rt.lastSeat, Math.random, id, {
          needsChair: c.standing, reserve,
          prefer,
          allowMeeting: destination !== "cafe" && (destination === "meeting" || plan.meeting >= 2 ||
            initialRank !== null && [...actors.values()].some(a => a.id !== id && !a.isGod &&
              ["idle", "sleeping"].includes(floorMode(a))))
        });
        const spot = cafeSpots[idx] ?? { tile: c.getDeskTile(), facing: c.seatDirection };
        const place = idx < 0 ? "desk" : spot.spot === "table" ? "cafe" : "meeting";
        if (idx >= 0) cafeTaken[idx] = id;
        const visit = rt.brk = { id, spotIdx: idx, place, phase: "walking", timer: 0 };
        const settle = () => {
          if (rt.brk !== visit) return;
          if (idx < 0) c.sitAtDesk(false);
          else c.sitInPlace(spot.facing, spot.chair, initialRank === null);
          c.glowOn = rt.mode === "busy";
          rt.lastSeat = idx;
          beginStay(rt);
        };
        if (initialRank !== null || reducedMotion.matches) {
          c.chairRoute = null;
          c.chairSteps = [];
          c.setIdle();
          c.placeAt(spot.tile);
          settle();
        } else c.walkToAndThen(spot.tile, settle, destination === "meeting");
      };
      const draft = new Graphics();
      draft.eventMode = "none";
      draft.visible = false;
      charLayer.addChild(draft);
      const reviews = deskReviews({
        people: runtimes, report: trace,
        eligible: rt => !social.holds(rt) && rt.seatIndex > 0 && onBreak(rt) && !isTempAgentId(rt.character.agentId) &&
          !notes.has(rt.character.agentId) && !visits.visiting(rt.character),
        open(p) {
          const index = routes.index(p);
          if (!mapRenderer.isWalkable(p.x, p.y) || !reachable(p) || reserved.has(index) || chairs.has(index)) return false;
          for (const { character: other } of runtimes.values()) {
            if (routes.index(other.getTilePosition()) === index || routes.index(other.getDeskTile()) === index ||
              other.path.length && routes.index(other.path.at(-1)) === index) return false;
          }
          return true;
        },
        depart: now => pace.depart(now),
        release: releaseBreak,
        restore(rt) {
          const c = rt.character;
          if (!agentById(c.agentId)) return;
          if (!c.isSittingAtDesk()) return startBreak(c.agentId, rt);
          rt.brk = { id: c.agentId, spotIdx: -1, place: "desk" };
          beginStay(rt);
        },
        paint: pair => drawReview(draft, pair)
      });
      const endBreak = (id, rt) => {
        if (rt.brk.phase === "lingering" && rt.character.standing && rt.brk.spotIdx >= 0 && !cafeTaken.includes(null)) {
          beginStay(rt);
          return;
        }
        releaseBreak(rt);
        startBreak(id, rt);
      };
      const updateCafeteria = (dt) => {
        elapsed += dt;
        for (const room of conversations) updateConversation(room);
        let next = null;
        for (const rt2 of runtimes.values()) {
          const id = rt2.character.agentId;
          const b = rt2.brk;
          if (!b) continue;
          if (b.phase === "seating") {
            if (!rt2.character.chairSteps.length) beginStay(rt2);
            continue;
          }
          if (b.phase === "walking") {
            b.timer += dt;
            if (b.timer > 32) endBreak(id, rt2);
            continue;
          }
          if (b.phase === "finishing") {
            if (pace.depart(elapsed)) startBreak(id, rt2);
            continue;
          }
          if (reducedMotion.matches) continue;
          if (rt2.mode !== "idle" && rt2.mode !== "sleeping") continue;
          if (reviews.waiting || social.holds(rt2)) continue;
          b.timer -= dt;
          if (b.place === "meeting" && b.timer < 8) holdMeetingPair(b, roomPlan());
          if (b.timer <= 0) next = nextDeparture(next, b, cafeTaken.length > 0 && !cafeTaken.includes(null));
        }
        if (next && pace.depart(elapsed)) endBreak(next.id, runtimes.get(next.id));
        if (officeAsleep || !meeting.length || reviews.waiting || social.waitingRoom || social.current) return;
        const action = loneMeetingAction(runtimes.values(), elapsed, cafeTaken.includes(null),
          rt => rt.brk.place === "desk");
        if (action && (!action.join || pace.depart(elapsed))) {
          const { person, join } = action;
          releaseBreak(person);
          startBreak(person.character.agentId, person, null, false, join ? "meeting" : "cafe");
        }
      };
      const ERRAND_SPOTS = theme.errandSpots;
      const nextErrand = errandRotation(ERRAND_SPOTS, p => mapRenderer.isWalkable(p.x, p.y) && reachable(p));
      // Errands are exclusive. Move one effect between stops instead of
      // retaining an empty drawing in the scene for every visited location.
      let errandOwner = null;
      const errandFx = new Graphics();
      errandFx.eventMode = "none";
      errandFx.visible = false;
      charLayer.addChild(errandFx);
      const drawErrandFx = (spot, g, t2) => {
        const { kind, stand, fx } = spot;
        g.clear();
        if (kind === "window" || kind === "smoke") {
          for (let i = 0; i < 3; i++) {
            const ph = (t2 * 0.7 + i / 3) % 1;
            g.rect(2 + i * 9 - ph * 5, 26 + ph * 16, 7, 1).fill({ color: 14217719, alpha: 0.55 * (1 - ph) });
          }
        } else if (kind === "dispenser") {
          const ph = t2 * 1.6 % 1;
          g.rect(7, 18 + ph * 6, 1, 3).fill({ color: 10475248, alpha: 0.9 * (1 - ph) });
          const bp = t2 * 0.9 % 1;
          g.circle(8, 12 - bp * 6, 1).fill({ color: 16777215, alpha: 0.6 * (1 - bp) });
        } else if (kind === "fridge") {
          const a = 0.16 + 0.05 * Math.sin(t2 * 5);
          g.poly([3, 12, 13, 12, 16, 30, 0, 30]).fill({ color: 16773816, alpha: a });
        } else if (kind === "shelf") {
          const ph = t2 * 0.5 % 1;
          g.rect(2 + ph * 24, 4 + Math.floor(t2 * 0.5) % 3 * 9, 2, 2).fill({ color: 16775112, alpha: 0.8 * Math.sin(ph * Math.PI) });
        } else if (kind === "bin") {
          // Subtle wrist-level paper drop into the bin beside the resident.
          if (t2 < 0.45) return;
          const p = Math.min(1, (t2 - 0.45) / 0.42);
          const dx = stand.x - fx.x, dy = stand.y - fx.y;
          const x = Math.round(8 + dx * (ts0 - 8) * (1 - p));
          const y = Math.round(4 + dy * (ts0 - 6) * (1 - p) - Math.sin(p * Math.PI) * 4);
          if (p < 1) {
            g.rect(x - 1, y, 2, 2).fill(0x675957);
            g.rect(x - 1, y - 1, 2, 2).fill(0xfff7db);
          } else if (t2 < 1.15) {
            g.rect(6, 4, 4, 1).fill({ color: 0xe8bb63, alpha: 0.7 });
          }
        }
      };
      const releaseErrand = (rt) => {
        if (!rt.err) return;
        errandOwner = null;
        errandFx.visible = false;
        errandFx.clear();
        rt.character.thoughtBubble.hide();
        rt.err = void 0;
        rt.character.stopWatering();
        rt.character.stopSmoking();
      };
      let errCooldown = 12;
      const updateErrands = (dt) => {
        // Only one errand can own the effect. Look up that resident directly.
        const owner = errandOwner == null ? null : runtimes.get(errandOwner);
        if (owner?.err) {
          const err = owner.err;
          err.timer += dt;
          const spot = ERRAND_SPOTS[err.idx];
          const walking = err.phase === "walking";
          if (!walking && errandFx.visible) drawErrandFx(spot, errandFx, err.timer);
          if (walking ? err.timer > 32 : spot.kind !== "water" && err.timer >= spot.duration) {
            releaseErrand(owner);
            startBreak(owner.character.agentId, owner);
          }
        }
        errCooldown -= dt;
        if (errCooldown > 0) return;
        errCooldown = 2;
        if (officeAsleep || errandOwner) return;
        const candidates = availableResidents();
        if (!candidates.length || !pace.depart(elapsed)) return;
        // One roll per office errand, independent of roster size and FPS.
        if (!visits.busy && visitorSpot && raiseVisit() && askForRaise(candidates)) {
          errCooldown = 16;
          return;
        }
        const idx = nextErrand();
        if (idx < 0) return;
        const spot = ERRAND_SPOTS[idx];
        // Avoid sending an errand walker into the single-tile café kitchen
        // cul-de-sac while a coffee runner is already using the machine or sink.
        if (theme.id === "office" && spot.stand.y === 20 && spot.stand.x >= 25) {
          let kitchenBusy = false;
          for (const p of runtimes.values()) {
            const ph = p.run?.phase;
            if (ph === "toMachine" || ph === "brewing" || ph === "toSink" || ph === "washing") {
              kitchenBusy = true;
              break;
            }
          }
          if (kitchenBusy) return;
        }
        const distance = r => {
          const p = r.character.getTilePosition();
          return Math.abs(p.x - spot.stand.x) + Math.abs(p.y - spot.stand.y);
        };
        // Prefer a short walk and give everyone a turn.
        candidates.sort((a, b) => (a.lastErrand ?? -1) - (b.lastErrand ?? -1) || distance(a) - distance(b));
        const rt = candidates[0];
        rt.lastErrand = elapsed;
        errCooldown = 14 + Math.random() * 5;
        const c = rt.character;
        releaseBreak(rt);
        errandOwner = c.agentId;
        rt.err = { phase: "walking", timer: 0, idx };
        c.walkToAndThen(spot.stand, () => {
          if (!rt.err || rt.err.idx !== idx) return;
          rt.err.phase = "doing";
          if (spot.kind !== "water") {
            errandFx.position.set(spot.fx.x * ts0, spot.fx.y * ts0);
            errandFx.zIndex = (spot.fx.y + 1) * ts0;
            errandFx.visible = true;
          }
          rt.err.timer = 0;
          c.faceDirection(spot.facing);
          const remarks = t("office.errand." + spot.kind, { returnObjects: true });
          if (Array.isArray(remarks) && remarks.length) {
            c.thoughtBubble.show(remarks[Math.floor(Math.random() * remarks.length)], null, true);
          }
          const finish = () => {
            releaseErrand(rt);
            startBreak(c.agentId, rt);
          };
          if (spot.kind === "water") c.startWatering(spot.duration, finish);
        });
      };
      let nextWaveCheck = 0;
      const canGreet = (c, other) => {
        if (visits.visiting(c) || visits.visiting(other) || visits.replying(c) || visits.replying(other)) return false;
        const a = c.getTilePosition(), b = other.getTilePosition();
        for (let x = Math.min(a.x, b.x); x <= Math.max(a.x, b.x); x++) {
          for (let y = Math.min(a.y, b.y); y <= Math.max(a.y, b.y); y++) {
            if (!mapRenderer.isWalkable(x, y)) return false;
          }
        }
        return true;
      };
      const BOARD_TILE = theme.anchors.boards;
      const BOARD_CENTER_PAD = 15;
      const NOTE_COLORS = theme.palette.noteColors;
      const tsB = mapRenderer.tileSize;
      const boardG = new Graphics();
      boardG.eventMode = "static";
      boardG.cursor = "pointer";
      boardG.hitArea = new Rectangle(0, -8, 82, 24);
      boardG.position.set(BOARD_TILE.x * tsB + BOARD_CENTER_PAD, BOARD_TILE.y * tsB);
      boardG.zIndex = (BOARD_TILE.y + 1) * tsB;
      boardG.on("pointertap", (ev) => {
        ev.stopPropagation();
        const { x } = ev.getLocalPosition(boardG);
        const kind = x < 32 ? "blocked" : x < 66 ? "todo" : "done";
        if (demoCardsRef.current) {
          return inspectDemoBoard(host, kind, app.shownCards);
        }
        inspectLiveBoard(host, kind, readTaskLedger() ?? [], () => {
          const st = useStore.getState();
          const god = st.agents.find((a) => a.isGod);
          if (god) st.select(god.id);
          st.requestCommandCenterTab("tasks");
        });
      });
      charLayer.addChild(boardG);
      const deskNoteG = /* @__PURE__ */ new Map();
      const drawCork = (ox, header, count, primary = count) => {
        boardG.rect(ox, -8, 30, 22).fill(7231033);
        boardG.rect(ox + 1, -7, 28, 3).fill(header);
        boardG.rect(ox + 1, -4, 28, 17).fill(13217923);
        const n = Math.min(count, 12);
        for (let i = 0; i < n; i++) {
          const x = ox + 3 + i % 4 * 7;
          const y = -2 + Math.floor(i / 4) * 5;
          boardG.rect(x, y, 5, 4).fill(i < primary ? header : NOTE_COLORS.doing);
          boardG.rect(x + 2, y, 1, 1).fill(4864850);
        }
        if (count > 12) {
          boardG.rect(ox + 22, 8, 5, 4).fill(15261896);
          boardG.rect(ox + 23, 7, 5, 4).fill(15920604);
        }
      };
      let pinCounts;
      const drawTaskBoard = (tasks) => {
        for (const g of deskNoteG.values()) g.__count = 0;
        let blocked = 0, todo = 0, pending = 0, done = 0;
        for (const card of tasks) {
          if (card.status === "done") done++;
          else if (card.status === "blocked") blocked++;
          else if (card.status === "todo") todo++;
          else if (card.status === "doing") {
            const rt = runtimes.get(card.assignee);
            if (!rt) { pending++; continue; }
            let g = deskNoteG.get(card.assignee);
            if (!g) {
              g = charLayer.addChild(new Graphics());
              g.eventMode = "none";
              g.__count = 0;
              deskNoteG.set(card.assignee, g);
            }
            if (g.__count++ === 0) {
              const shared = rt.character.standing && cafeSpots[rt.noteSeat ?? rt.brk?.spotIdx];
              const desk = shared?.chair ?? shared?.tile ?? rt.character.getDeskTile();
              g.position.set(desk.x * tsB - 6, desk.y * tsB - 5);
              g.zIndex = desk.y * tsB + 1;
            }
          }
        }
        for (const [id, g] of deskNoteG) {
          const n = Math.min(3, g.__count);
          if (!n) {
            deskNoteG.delete(id);
            g.destroy();
          } else if (n !== g.__painted) {
            g.clear();
            for (let i = 0; i < n; i++) paintSheet(g, i * 2, -i, NOTE_COLORS.todo);
            g.__painted = n;
          }
        }
        if (pinCounts?.blocked === blocked && pinCounts.todo === todo + pending &&
            pinCounts.primary === todo && pinCounts.done === done) return;
        pinCounts = { blocked, todo: todo + pending, primary: todo, done };
        boardG.clear();
        drawCork(0, NOTE_COLORS.blocked, blocked);
        drawCork(34, NOTE_COLORS.todo, todo + pending, todo);
        boardG.rect(68, 6, 14, 4).fill(11570526);
        boardG.rect(68, 10, 14, 4).fill(9072461);
        boardG.rect(69, 14, 2, 2).fill(7231033);
        boardG.rect(79, 14, 2, 2).fill(7231033);
        const stack = Math.min(done, 6);
        for (let i = 0; i < stack; i++) {
          boardG.rect(71 + i % 2, 4 - i * 2, 8, 2).fill({ color: NOTE_COLORS.done, alpha: 1 }).stroke({ color: 7245678, width: 0.5 });
        }
      };
      drawTaskBoard([]);
      const clockG = new Graphics();
      clockG.eventMode = "static";
      clockG.cursor = "pointer";
      clockG.position.set(theme.anchors.clock.x * ts0, theme.anchors.clock.y * ts0);
      clockG.hitArea = { contains: (x, y) => x >= 0 && x <= 16 && y >= 0 && y <= 32 };
      clockG.zIndex = 3 * ts0;
      clockG.on("pointertap", (ev) => {
        ev.stopPropagation();
        window.close();
      });
      charLayer.addChild(clockG);
      const askG = new Graphics();
      askG.eventMode = "static";
      askG.cursor = "pointer";
      askG.position.set(14 * tsB + 25, 10 * tsB);
      askG.zIndex = 11 * tsB;
      askG.on("pointertap", (ev) => {
        ev.stopPropagation();
        if (demoCardsRef.current) return inspectDemoBoard(host, "questions", app.shownCards);
        inspectLiveBoard(host, "questions", readTaskLedger() ?? [], () => {
          const st = useStore.getState();
          const god = st.agents.find((a) => a.isGod);
          if (god) st.select(god.id);
          st.requestCommandCenterTab("human");
        });
      });
      // Only the outline pulses. Keep the board and pins out of the
      // per-frame geometry rebuild, including when demo questions are on.
      const askOutline = new Graphics();
      askOutline.eventMode = "none";
      askOutline.position.copyFrom(askG.position);
      askOutline.zIndex = askG.zIndex;
      askOutline.rect(-2, -10, 34, 26).stroke({ color: 13481192, width: 2 });
      charLayer.addChild(askG, askOutline);
      let askPulse = 0;
      const pulseQuestions = () => {
        askOutline.alpha = attentionAlpha(reducedMotion.matches ? 0 : askPulse);
      };
      let lastAsk;
      const drawAskBoard = (askCount) => {
        if (askCount === lastAsk) return;
        lastAsk = askCount;
        askOutline.visible = askCount > 0;
        pulseQuestions();
        askG.hitArea = new Rectangle(-3, -11, 36, 28);
        askG.clear();
        askG.rect(0, -8, 30, 22).fill(5982827);
        askG.rect(1, -7, 28, 3).fill(13481192);
        askG.rect(1, -4, 28, 17).fill(13217923);
        if (askCount === 0) {
          askG.rect(13, -1, 4, 2).fill({ color: 9074015, alpha: 0.8 });
          askG.rect(15, 1, 2, 4).fill({ color: 9074015, alpha: 0.8 });
          askG.rect(15, 7, 2, 2).fill({ color: 9074015, alpha: 0.8 });
        } else {
          const n = Math.min(askCount, 8);
          for (let i = 0; i < n; i++) {
            const x = 3 + i % 4 * 7;
            const y = -2 + Math.floor(i / 4) * 6;
            askG.rect(x, y, 5, 4).fill(13481192);
            askG.rect(x + 2, y, 1, 1).fill(4864850);
          }
        }
      };
      drawAskBoard(0);
      const repaint = (id, rt, name) => {
        void theme.cast.getFrames(name).then(frames => {
          if (mountIdRef.current === mountId && runtimes.get(id) === rt && rt.charName === name) rt.character.setFrames(frames);
          else frames.release?.();
        }).catch(err => console.warn("[office] avatar repaint failed", err));
      };
      app.__unsubAvatars = subscribeAvatars(() => {
        for (const [id, rt] of runtimes) {
          if (isCustomAvatarId(rt.charName)) repaint(id, rt, rt.charName);
        }
      });
      const lookFor = (agent) => {
        const name = floorCharacter(agent, useStore.getState().agents);
        return theme.cast.byName[name] || castMemberFor(name) ? name : theme.cast.defaultCharacter;
      };
      const refreshLook = (agent, rt) => {
        const name = lookFor(agent);
        if (rt.charName === name) return;
        rt.charName = name;
        rt.bounds = null;
        repaint(agent.id, rt, name);
      };
      // Removed residents no longer own a seat, receive clicks or run callbacks.
      // Only their opacity advances on the existing floor clock.
      const departures = new Map();
      function finishDeparture(id) {
        const c = departures.get(id);
        if (!c) return;
        departures.delete(id);
        c.destroy();
      }
      app.finishDepartures = () => {
        for (const id of departures.keys()) finishDeparture(id);
      };
      app.__free = [app.finishDepartures];
      const addCharacter = async (agent, initialRank, report = null) => {
        finishDeparture(agent.id);
        const charName = lookFor(agent);
        const member = theme.cast.byName[charName] ?? castMemberFor(charName);
        const seatIndex = report ? null : claimSeat(agent);
        const seatTile = (seatIndex != null ? seatTiles[seatIndex] : void 0) ?? mapRenderer.getSpawnPoint("entrance") ?? { x: 2, y: 2 };
        let frames;
        try {
          frames = await theme.cast.getFrames(charName);
        } catch (err) {
          if (seatIndex != null) seatClaims.delete(seatIndex);
          throw err;
        }
        if (!report) agent = agentById(agent.id);
        if (mountIdRef.current !== mountId || !app.renderer || !agent ||
          (report && (runtimes.has(agent.id) || reducedMotion.matches || pausedRef.current))) {
          frames.release?.();
          if (seatIndex != null) seatClaims.delete(seatIndex);
          return;
        }
        const character = new Character({
          canvas: !!app.renderer.canvasContext,
          agentId: agent.id,
          route, traffic, motion: reducedMotion, standing: seatIndex >= deskCount,
          displayName: agent.name,
          mapRenderer,
          frames,
          seatTile,
          seatDirection: seatFacing(mapRenderer, seatTile),
          spawnTile: agent.isGod || initialRank !== null || reducedMotion.matches ? seatTile : entrance,
          // Existing residents settle at their reserved seats after the frames load.
          glowColor: hexNum(colors.accent[agent.accent]) ?? hexToNumber(member.shirt),
          onClick: agent.previewGuest ? undefined : (id) => useStore.getState().select(id),
          noNameTag: onPage,
          bubbleArea: theme.art
        });
        character.show(charLayer);
        if (agent.previewGuest) character.sprite.container.eventMode = "none";
        const rt = { character, seatIndex, charName, guest: agent.previewGuest };
        if (report) {
          runtimes.set(agent.id, rt);
          prepareReport(rt, report);
          return;
        }
        if (mapRenderer.gidAt("furniture-above", seatTile.x, seatTile.y - 2) === theme.monitor.offTopLeftGid) {
          const top = { x: seatTile.x, y: seatTile.y - 2 };
          if (!deskScreens.has(seatIndex)) {
            const screen = new DeskScreen(mapRenderer, top, theme.monitor);
            charLayer.addChild(screen.container);
            deskScreens.set(seatIndex, screen);
          }
          rt.screen = deskScreens.get(seatIndex);
          const ts2 = mapRenderer.tileSize;
          character.setCupSpot({ x: top.x * ts2 + 18, y: top.y * ts2 + 23 });
        }
        runtimes.set(agent.id, rt);
        refreshLook(agent, rt);
        applyState(agent, rt, true, initialRank);
        if (app.shownCards?.some(card => card.assignee === agent.id)) app.refreshBoards();
      };
      // A worker may be removed from the roster before its archive event.
      // Keep only the drawing until the departure, never an addressable agent.
      const visitHost = () => runtimes.get([...actors.values()].find(a => a.isGod)?.id)?.character;
      const visits = deskVisits({
        stand: visitorSpot, exit: entrance,
        restore(c) {
          c.thoughtBubble.hide();
          const agent = agentById(c.agentId);
          if (agent) applyState(agent, runtimes.get(c.agentId), true);
        },
        finish(c, temp) {
          if (temp) {
            const rt = runtimes.get(c.agentId);
            rt.fading = true;
            c.hide();
          } else if (agentById(c.agentId)) applyState(agentById(c.agentId), runtimes.get(c.agentId), true);
        }
      });
      const notes = taskNoteTrips({
        stops: noteStops,
        finishingCoffee: id => !!runtimes.get(id)?.run,
        repaint: () => app.refreshBoards?.(),
        progress: label => onNoteStep?.(label),
        acquire(id, demo) {
          const rt = runtimes.get(id);
          const agent = agentById(id);
          if (!rt || rt.fading || rt.seatIndex == null ||
            (!rt.report && (!agent || agent.isGod || ["quiet", "attention"].includes(floorMode(agent)))) ||
            (demo && !onBreak(rt))) return null;
          const c = rt.character;
          reviews.cancel(rt);
          visits.cancel(c);
          // A resident without a personal desk keeps their shared chair reserved
          // while collecting the note. Coffee and conversation must release it first.
          const seat = c.standing ? rt.brk?.spotIdx : null;
          releaseBreak(rt);
          releaseErrand(rt);
          if (c.standing) {
            const index = seat >= 0 ? seat : cafeTaken.indexOf(null);
            if (index >= 0) {
              rt.noteSeat = index;
              cafeTaken[index] = id;
            }
          }
          c.thoughtBubble.hide();
          c.setStatusGlyph("none");
          return c;
        },
        sharedSeat: c => cafeSpots[runtimes.get(c.agentId).noteSeat],
        release(c) {
          const rt = runtimes.get(c.agentId);
          const agent = agentById(c.agentId);
          if (agent && !rt.report) applyState(agent, rt, true);
        },
        draw(c, trip) {
          const rt = runtimes.get(c.agentId);
          rt.demoWork = trip?.demo && trip.phase === "working";
          rt.finishing = trip?.finishing;
          if (!trip) {
            if (rt.noteSeat != null) {
              const spotIdx = rt.noteSeat;
              rt.noteSeat = null;
              if (c.standing && c.isSitting() && !rt.report) {
                const place = cafeSpots[spotIdx].spot === "table" ? "cafe" : "meeting";
                rt.brk = { id: c.agentId, spotIdx, place };
                beginStay(rt);
              } else cafeTaken[spotIdx] = null;
            }
            rt.paper?.destroy();
            rt.paper = null;
            return;
          }
          if (!rt.paper) {
            rt.paper = new Graphics();
            rt.paper.eventMode = "none";
            rt.paper.zIndex = 99998;
            charLayer.addChild(rt.paper);
          }
          if (!trip.demo && trip.phase === "landed") rt.filedTask = trip.id;
          paintTaskNote(rt.paper, c, trip, boardG, pinCounts, NOTE_COLORS);
        }
      });
      function askForRaise(people) {
        const choices = people.filter(rt => !isTempAgentId(rt.character.agentId));
        if (visits.busy || !visitorSpot || !visitHost() || !choices.length) return false;
        const lines = t("office.smallTalk.raise", { returnObjects: true });
        const outside = choices.filter(rt => rt.brk.place !== "meeting");
        const pool = outside.length ? outside : choices;
        const rt = pool[Math.floor(Math.random() * pool.length)];
        releaseBreak(rt);
        return visits.start(rt.character, visitHost(), lines[Math.floor(Math.random() * lines.length)], false);
      }
      function prepareReport(rt, report) {
        releaseBreak(rt);
        releaseRun(rt);
        releaseErrand(rt);
        const c = rt.character;
        c.sprite.container.eventMode = "none";
        c.thoughtBubble.hide();
        c.glowOn = false;
        if (!notes.has(c.agentId)) c.arrivalCallback = null;
        if (!demoCardsRef.current && rt.seatIndex != null && report.taskId && rt.filedTask !== report.taskId)
          notes.start({ id: report.taskId, actor: c.agentId, from: "doing", done: true });
        rt.mode = "quiet";
        rt.report = report;
        rt.guest = true;
      }
      function reportDone(event) {
        if (event?.completed !== true || typeof event.id !== "string" || !isTempAgentId(event.id) ||
          !visitorSpot || !visitHost() || officeAsleep || pausedRef.current || reducedMotion.matches || document.hidden) return;
        const rt = runtimes.get(event.id);
        if (rt?.report) return;
        const report = { taskId: event.taskId };
        if (rt) prepareReport(rt, report);
        else {
          // Very short jobs can finish before the first avatar frame loads.
          const agent = { id: event.id, name: "Temp", previewGuest: true, character: "preset:14" };
          void addCharacter(agent, null, report).catch(err => console.warn("[office] temp visit failed", err));
        }
      }
      function updateVisits(dt) {
        if (officeAsleep) visits.cancel();
        else visits.update(dt);
        for (const rt of runtimes.values()) {
          const id = rt.character.agentId;
          if (rt.fading) {
            if (!rt.character.isVisible) removeCharacter(id);
          } else if (rt.report) {
            if (!visitHost() || officeAsleep) { removeCharacter(id); continue; }
            if (visits.busy || notes.has(id)) continue;
            const { taskId } = rt.report;
            const task = taskId && readTaskLedger()?.find(c => c.id === taskId);
            const title = floorLabel(task?.title ?? (floorDemoEnabled() ? taskId : ""));
            visits.start(rt.character, visitHost(), [
              title ? t("office.smallTalk.finished", { title }) : t("office.smallTalk.report"),
              t("office.smallTalk.thanks")
            ], true);
          } else if (rt.retireAt && elapsed >= rt.retireAt) removeCharacter(id);
        }
        if (sampleRaise && !visits.busy && !officeAsleep) {
          const ready = [...runtimes.values()].filter(rt => rt.brk?.phase === "lingering" && onBreak(rt) && !speaking(rt));
          if (askForRaise(ready)) sampleRaise = false;
        }
      }
      const removeCharacter = (id) => {
        const rt = runtimes.get(id);
        if (!rt) return;
        if (previewDesk === rt) previewDesk = null;
        reviews.cancel(rt);
        notes.cancel(id, false);
        visits.cancel(rt.character);
        for (const room of conversations) {
          if (room.chat?.audience?.includes(rt)) resetLaugh(room.chat);
        }
        releaseBreak(rt);
        releaseErrand(rt);
        releaseRun(rt);
        if (rt.seatIndex != null) seatClaims.delete(rt.seatIndex);
        const replacement = rt.seatIndex > 0 && rt.seatIndex < deskCount &&
          [...runtimes.values()].filter(p => p.character.standing && actors.has(p.character.agentId))
            .sort((a, b) => Number(b.mode === "busy") - Number(a.mode === "busy"))[0];
        rt.screen?.setOn(false);
        if (replacement) {
          const c = replacement.character;
          seatClaims.delete(replacement.seatIndex);
          seatClaims.add(rt.seatIndex);
          replacement.seatIndex = rt.seatIndex;
          replacement.screen = rt.screen;
          c.deskTile = rt.character.getDeskTile();
          c.seatDirection = rt.character.seatDirection;
          c.setCupSpot(rt.character.cupSpot);
          c.standing = false;
          if (!onBreak(replacement) || replacement.brk?.spotIdx === -1) {
            releaseBreak(replacement);
            applyState(agentById(c.agentId), replacement, true);
          }
        }
        traffic.forget(rt.character);
        runtimes.delete(id);
        const c = rt.character;
        if (rt.guest || !c.isVisible || reducedMotion.matches || pausedRef.current) {
          c.destroy();
          return;
        }
        c.sprite.container.eventMode = "none";
        c.thoughtBubble.hide();
        c.workGlow.visible = c.deskCup.visible = false;
        if (c.nameTag) c.nameTag.visible = false;
        c.hide();
        departures.set(id, c);
      };
      let officeAsleep = false, previewDesk = null;
      const applyState = (agent, rt, force = false, initialRank = null) => {
        if (rt.report || visits.replying(rt.character)) return;
        const immediate = force || initialRank !== null || still;
        const rawMode = floorMode(agent);
        const mode = smoothFloorMode(rt, rawMode, elapsed, immediate);
        // A task note can own the route while activity changes at the desk.
        if (force || notes.has(agent.id) || rt.prevStatus !== agent.status || rt.prevAction !== agent.action || rt.prevCarrying !== agent.carrying) {
          rt.deskActivity = smoothDeskActivity(rt, deskActivity(agent), elapsed, immediate);
        }
        if (rt.review) {
          if (mode === "idle" || mode === "sleeping") {
            rt.mode = mode;
            return;
          }
          reviews.cancel(rt);
        }
        if (notes.has(agent.id)) {
          if (mode !== "quiet" && mode !== "attention" && !(mode === "busy" && notes.isDemo(agent.id))) return;
          notes.cancel(agent.id, false);
          force = true;
        }
        if (visits.visiting(rt.character)) {
          if (mode !== "idle" && mode !== "sleeping") visits.cancel(rt.character);
          return;
        }
        // A work status may arrive before its card. Finish the return leg
        // even in that order. Stops and reduced motion still cancel at once.
        if (mode === "busy" && rt.run && ["toSink", "washing", "toTrayBack", "placing"].includes(rt.run.phase)) return;
        const changed = force || rt.mode !== mode || rt.prevStatus !== agent.status || rt.prevAction !== agent.action || rt.prevVerdict !== agent.exit?.verdict || rt.prevCarrying !== agent.carrying || rt.prevPrompt !== agent.lastPrompt;
        if (!changed) return;
        cadence.wake();
        const wasBusy = rt.mode === "busy";
        const sameMode = rt.mode === mode;
        rt.mode = mode;
        const isBusy = mode === "busy";
        rt.prevStatus = agent.status;
        rt.prevAction = agent.action;
        rt.prevVerdict = agent.exit?.verdict;
        rt.prevCarrying = agent.carrying;
        rt.prevPrompt = agent.lastPrompt;
        const c = rt.character;
        const resting = mode === "idle" || mode === "sleeping";
        if (sameMode && resting && (rt.brk || rt.run || rt.err)) return;
        if (rt.brk && rt.brk.phase !== "finishing" && resting) {
          // A sleep flag change alone should never displace a resident.
          c.glowOn = false;
          c.setStatusGlyph("none");
          c.thoughtBubble.hide();
          clearThoughtHold(rt);
          if (rt.brk.phase === "lingering") beginStay(rt);
          return;
        }
        const stayAtDesk = sameMode && isBusy && c.isSittingAtDesk();
        if (!stayAtDesk) {
          if (c.standing && rt.brk?.spotIdx >= 0) {
            // This chair is the resident's workstation until a desk opens.
            stopGreeting(rt);
            c.glowOn = isBusy;
          } else releaseBreak(rt);
          if (!(agent.isGod && c.isSittingAtDesk())) releaseErrand(rt);
          releaseRun(rt);
        }
        c.setStatusGlyph("none");
        const urgentBubble = agent.status === "blocked" || agent.status === "waiting" || agent.status === "compacting" || agent.status === "looping";
        const postThought = (text, tool) => {
          if (smoothThought(rt, text, tool, urgentBubble, elapsed, immediate)) c.showThought(text, tool);
        };
        if (agent.isGod) {
          if (previewDesk === rt) clearDeskPreview();
          if (c.isSittingAtDesk()) c.glowOn = isBusy;
          else c.sitAtDesk(isBusy);
          c.setStatusGlyph(agent.status === "blocked" ? "blocked" : "none");
          if (officeAsleep || mode === "sleeping") {
            clearThoughtHold(rt);
            c.hideThought();
          } else {
            const label = isBusy && rawMode === "idle"
              ? t("office.activity.runningFloor")
              : activity(agent, isBusy ? t("office.activity.runningFloor") : t("office.activity.idle"));
            postThought(label, void 0);
          }
          return;
        }
        if (resting) {
          clearThoughtHold(rt);
          c.hideThought();
          if (wasBusy && !c.standing && !reducedMotion.matches) {
            // A free desk is not evidence of completion. Only stagger the departure.
            rt.brk = { phase: "finishing", place: "desk", spotIdx: -1 };
            c.sitAtDesk(false);
          } else startBreak(agent.id, rt, initialRank);
          return;
        }
        if (c.standing) {
          if (!rt.brk) startBreak(agent.id, rt, initialRank);
        } else if (c.isSittingAtDesk()) {
          c.glowOn = isBusy;
        } else c.sitAtDesk(isBusy);
        if (mode === "quiet") {
          clearThoughtHold(rt);
          c.hideThought();
          return;
        }
        switch (agent.status) {
          case "working":
          case "thinking":
            c.setStatusGlyph("none");
            postThought(activity(agent), agent.carrying);
            break;
          case "waiting":
            c.setStatusGlyph("none");
            postThought(activity(agent, t("office.activity.waiting")), agent.carrying);
            break;
          case "blocked":
            c.setStatusGlyph("blocked");
            postThought(activity(agent, t("office.activity.needsYou")), void 0);
            break;
          case "compacting":
            c.setStatusGlyph("compacting");
            postThought(activity(agent, t("office.activity.compacting")), void 0);
            break;
          case "looping":
            c.setStatusGlyph("looping");
            postThought(activity(agent, t("office.activity.looping")), void 0);
            break;
          case "ghost":
            clearThoughtHold(rt);
            c.hideThought();
            break;
          default:
            postThought(activity(agent), void 0);
            break;
        }
      };
      const syncAgents = (initial = false) => {
        let rank = 0;
        const agents = previewCrowd(useStore.getState().agents, crowdRef.current);
        actors = new Map(agents.map(a => [a.id, a]));
        for (const id of Array.from(runtimes.keys())) {
          const rt = runtimes.get(id);
          if (actors.has(id)) rt.retireAt = 0;
          else if (!rt.report) {
            if (isTempAgentId(id) && visitorSpot && !reducedMotion.matches && !pausedRef.current) {
              rt.retireAt ||= elapsed + 2;
              rt.character.sprite.container.eventMode = "none";
            } else removeCharacter(id);
          }
        }
        for (const agent of agents) {
          const rt = runtimes.get(agent.id);
          const initialRank = !initial ? null : !agent.isGod && ["idle", "sleeping"].includes(floorMode(agent)) ? rank++ : -1;
          if (!rt) {
            if (!pendingAdds.has(agent.id)) {
              pendingAdds.add(agent.id);
              void addCharacter(agent, initialRank).catch((err) => console.warn("[office] addCharacter failed", err)).finally(() => {
                pendingAdds.delete(agent.id);
                if (mountIdRef.current === mountId) drawOnceWhilePaused(app.ticker, pausedRef.current);
              });
            }
          } else if (!rt.report) {
            refreshLook(agent, rt);
            rt.character.setName(agent.name);
            applyState(agent, rt);
          }
        }
      };
      app.syncCrowd = () => syncAgents(true);
      syncAgents(true);
      let still = reducedMotion.matches;
      const changeMotion = (event) => {
        if (still === reducedMotion.matches) return;
        still = reducedMotion.matches;
        pulseQuestions();
        app.ticker.maxFPS = still ? 12 : FLOOR_MAX_FPS;
        if (!still) return;
        app.finishDepartures();
        if (previewDesk) endDeskPreview();
        social.reset();
        stopGreeting();
        sampleRaise = sampleProject = false;
        reviews.reset(elapsed);
        visits.cancel();
        notes.clear();
        machineBusy = 0;
        drawMachine(0);
        drawSink();
        for (const [id, rt] of runtimes) {
          if (rt.report || rt.retireAt) { removeCharacter(id); continue; }
          const c = rt.character;
          if (c.chairSteps.length) {
            const end = c.chairSteps.at(-1);
            c.sprite.setPosition(end.x, end.y);
            c.chairSteps = [];
            if (c.isSitting()) {
              c.sprite.setAnimation(c.seatAnim, c.direction);
              c.sprite.setSeatedCrop(c.seatAnim === "seated" ? 0 : SEAT_LEG_CROP);
            }
          }
          if (rt.brk?.phase === "seating") beginStay(rt);
          if (rt.brk?.phase === "lingering") continue;
          c.chairRoute = null;
          releaseRun(rt);
          releaseErrand(rt);
          releaseBreak(rt);
          c.arrivalCallback = null;
          c.setIdle();
          applyState(agentById(id), rt, true);
        }
        camera.snapToTarget();
        // Flush the settled canvas and its HTML hit targets together. When
        // called inside onTick, the current frame already does both.
        if (event) drawOnceWhilePaused(app.ticker, true);
      };
      reducedMotion.addEventListener("change", changeMotion);
      app.__unsubMotion = () => reducedMotion.removeEventListener("change", changeMotion);
      const readSpot = (id) => {
        if (mountIdRef.current !== mountId) return null;
        const rt = runtimes.get(id);
        const c = rt?.character;
        if (!c) return null;
        const sprite = c.sprite.container, at = offsetRef.current;
        const seated = c.isSitting(), clouded = !!c.getThoughtLayout();
        const place = seated ? rt.brk?.place ?? rt.mugSeat?.place ?? "desk" : "floor";
        const x = sprite.x * world.scale.x + world.x + at.x;
        const y = sprite.y * world.scale.y + world.y + at.y;
        const prev = rt.bounds;
        if (prev && prev.x === x && prev.y === y && prev.scale === world.scale.x && prev.crop === c.sprite.cropPx &&
          prev.value.clouded === clouded && prev.value.seated === seated && prev.value.place === place) return prev.value;
        const b = c.getScreenBox();
        const value = { ...b, x: b.x + at.x, y: b.y + at.y, clouded, seated, place };
        rt.bounds = { x, y, scale: world.scale.x, crop: c.sprite.cropPx, value };
        return value;
      };
      let lastSelected = useStore.getState().selectedId;
      const unsubscribe = useStore.subscribe((s, prev) => {
        if (s.agents !== prev.agents) syncAgents();
        if (s.selectedId !== lastSelected) {
          cadence.wake();
          lastSelected = s.selectedId;
          const rt = s.selectedId ? runtimes.get(s.selectedId) : void 0;
          if (rt) {
            const p = rt.character.getPixelPosition();
            if (!reducedMotion.matches) camera.nudgeToward(p.x, p.y);
          }
        }
      });
      app.__unsub = unsubscribe;
      app.__unsubAsleep = watchWindowOfficeAsleep((a) => {
        officeAsleep = a;
        if (a) { reviews.reset(elapsed); notes.clear(); }
        for (const agent of useStore.getState().agents) {
          const rt = agent.isGod ? runtimes.get(agent.id) : void 0;
          if (rt) applyState(agent, rt, true);
        }
      });
      const ts = mapRenderer.tileSize;
      const humanPos = { x: entrance.x * ts + ts / 2, y: entrance.y * ts + ts };
      // Only substitute data at paint time. Completion signals and meeting
      // updates continue to see the real ledger while the preview is open.
      app.refreshBoards = () => {
        const cards = app.shownCards = notes.project(demoCardsRef.current ?? readTaskLedger() ?? []);
        drawTaskBoard(cards);
        let questions = 0;
        for (const card of cards) if (waitsOnHuman(card) && ++questions === 8) break;
        drawAskBoard(questions);
      };
      app.resetBoardTrips = () => { notes.clear(); app.refreshBoards(); };
      if (demoCardsRef.current) app.refreshBoards();
      const events = app.floorEvents = bindFloorEvents({
        wake: cadence.wake,
        api: window.cth, layer: charLayer, Envelope: MessageEnvelope,
        agent: agentById, motion: reducedMotion, paused: () => pausedRef.current || officeAsleep,
        anchor: id => {
          if (id === "human") return humanPos;
          const sprite = runtimes.get(id)?.character.sprite.container;
          return sprite && { x: sprite.x, y: sprite.y };
        },
        read: readTaskLedger, watch: watchTaskLedger,
        previewTarget: () => previewDesk?.character.agentId,
        landed: (id, done) => {
          const rt = runtimes.get(id);
          if (rt && (rt.mode !== "sleeping" || rt.deskPreview || rt.demoWork)) deskSignal(rt, elapsed, done);
        },
        onTask: change => {
          const rt = runtimes.get(change.actor);
          if (demoCardsRef.current || agentById(change.actor)?.isGod || rt?.report) return false;
          return notes.start(change);
        },
        board: cards => {
          agenda.refresh(cards);
          if (!demoCardsRef.current) {
            notes.reconcile(cards);
            app.refreshBoards();
          }
        }
      });
      const offReport = window.cth.onWorkersHistoryUpdated?.(reportDone);
      const previewVisit = ({ detail }) => {
        if (!floorDemoEnabled() || reducedMotion.matches || pausedRef.current || officeAsleep) return;
        if (detail?.sample === "wash" && coffeeReady) {
          const people = [...runtimes.values()];
          const owner = people.find(rt => coffeeStation(rt.run?.phase) === "sink");
          if (owner) {
            if (owner.run.phase === "washing") owner.run.timer = Math.min(owner.run.timer, .5, washDuration - owner.run.timer);
            return;
          }
          trace?.("waiting", "wash");
          // A replay on the walk back keeps the same mug and its tray reservation.
          const returning = people.find(rt => rt.run?.phase === "toTrayBack" && onBreak(rt) &&
            !notes.has(rt.character.agentId) && !rt.retireAt && !rt.fading);
          if (returning) return startRunLeg(returning, "toSink", true);
          const ready = people.filter(rt => rt.seatIndex > 0 && onBreak(rt) && rt.brk?.phase === "lingering" &&
            !rt.run && !rt.err && !rt.review && !rt.report && !rt.retireAt && !rt.fading && !social.holds(rt) &&
            !notes.has(rt.character.agentId) && !visits.visiting(rt.character));
          const rt = pickDemoResident(ready, p => routes.path(p.character.getTilePosition(), SINK_STAND)?.length ?? Infinity);
          if (!rt || !cleanCups || !stationFree("tray")) return trace?.("unavailable", "wash");
          releaseBreak(rt);
          cleanCups--;
          drawTray();
          rt.character.setCarryingCup(true);
          startRunLeg(rt, "toSink", true);
        }
        if (detail?.sample === "task" && demoCardsRef.current && !notes.hasDemo()) {
          const card = demoCardsRef.current.findLast(c => c.status === "todo");
          const ready = [...runtimes.values()].filter(rt => rt.seatIndex > 0 && !rt.character.standing &&
            !rt.report && !rt.retireAt && onBreak(rt) && !notes.has(rt.character.agentId) && !visits.visiting(rt.character));
          const distance = (a, b) => routes.path(a, b)?.length ?? 100;
          const score = rt => {
            const seat = rt.character.getDeskTile();
            return distance(rt.character.getTilePosition(), stops.todo) + distance(stops.todo, seat) +
              distance(seat, stops.done);
          };
          const plan = roomPlan();
          const rt = pickDemoResident(ready, score, plan.meeting === 2 && plan.meetingDue);
          if (card && rt && notes.start({ id: card.id, actor: rt.character.agentId, from: "todo", done: false }, true)) {
            rt.lastDemo = elapsed;
          }
        }
        if (detail?.sample === "temp" && !actors.has("worker-demo-visit")) {
          reportDone({ id: "worker-demo-visit", completed: true, taskId: "Demo poster" });
        }
        if (typeof detail?.sample === "string" && detail.sample.startsWith("desk-")) {
          const key = detail.sample.slice(5);
          const host = visitHost();
          if (!host || !Object.hasOwn(deskSamples, key) || visits.replying(host)) return;
          previewDesk = runtimes.get(host.agentId);
          previewDesk.deskPreview = key;
          previewDesk.previewUntil = elapsed + 8;
          previewDesk.lastDeskActivity = null;
          host.showThought("Preview · " + deskSamples[key]);
        }
        if (detail?.sample === "review") {
          social.reset();
          reviews.request(elapsed);
        }
        if (detail?.sample === "toast" || detail?.sample === "laugh") {
          if (reviews.waiting) reviews.reset(elapsed);
          const room = detail.sample === "toast" ? cafeChat : conversations[0];
          if (room.chat) stopGreeting(room.chat.first);
          social.preview(detail.sample, elapsed);
        }
        if (detail?.sample === "raise") sampleRaise = true;
        if (detail?.sample === "project") {
          sampleProject = true;
          conversations[0].next = elapsed;
        }
      };
      window.addEventListener("cth:demo-handoff", previewVisit);
      app.__unsubVisits = () => {
        onNoteStep?.("");
        offReport?.();
        window.removeEventListener("cth:demo-handoff", previewVisit);
      };
      const resolveBubbleOverlaps = thoughtPlacement();
      let decor = null;
      const dressForSeason = () => {
        const on = currentSeason() === "halloween";
        if (on && !decor) {
          const tsD = mapRenderer.tileSize;
          const spawns = [...mapRenderer.getAllSpawnPoints().values()];
          const desks = [];
          for (const name of theme.primarySeatNames) {
            const seat = mapRenderer.getSpawnPoint(name);
            if (!seat) continue;
            if (mapRenderer.gidAt("furniture-above", seat.x, seat.y - 2) !== theme.monitor.offTopLeftGid) continue;
            desks.push({ x: seat.x, y: seat.y - 2 });
          }
          const hung = [calG, clockG, boardG, askG].map((g) => {
            const b = g.getLocalBounds();
            return { x0: g.x + b.minX, y0: g.y + b.minY, x1: g.x + b.maxX, y1: g.y + b.maxY };
          });
          const hungOver = (x, y) => hung.some((r) => r.x0 < (x + 1) * tsD + 4 && r.x1 > x * tsD - 4 && r.y0 < (y + 1) * tsD && r.y1 > y * tsD);
          decor = new SeasonDecor({
            plan: planHalloween({
              width: mapRenderer.width,
              height: mapRenderer.height,
              tileSize: tsD,
              wallAt: (x, y) => mapRenderer.gidAt("walls", x, y),
              isWalkable: (x, y) => mapRenderer.isWalkable(x, y),
              desks,
              machineStand: theme.coffee.machineStand,
              sinkTile: theme.coffee.sinkTile,
              decorAt: (x, y) => mapRenderer.gidAt("furniture-below", x, y) !== 0 || mapRenderer.gidAt("furniture-above", x, y) !== 0 || hungOver(x, y),
              avoid: [
                ...spawns,
                ...theme.errandSpots.map((e) => e.stand),
                theme.coffee.trayStand,
                theme.coffee.machineStand,
                theme.coffee.sinkStand
              ]
            }),
            mapWidth: mapRenderer.width * tsD,
            ...onPage ? { tintInset: 4 } : {},
            mapHeight: mapRenderer.height * tsD,
            charLayer,
            root: mapRenderer.getContainer(),
            reducedMotion: typeof window.matchMedia === "function" && floorMotion().matches
          });
        }
        decor?.setOn(on);
      };
      dressForSeason();
      const redressCast = () => {
        for (const [id, rt] of runtimes) {
          repaint(id, rt, rt.charName);
        }
      };
      app.__unsubSeason = subscribeSeason(() => {
        dressForSeason();
        redressCast();
      });
      function clearDeskPreview() {
        previewDesk.deskPreview = null;
        previewDesk.lastDeskActivity = null;
        previewDesk = null;
      }
      function endDeskPreview() {
        const rt = previewDesk;
        clearDeskPreview();
        const agent = agentById(rt.character.agentId);
        if (agent && !visits.replying(rt.character)) applyState(agent, rt, true);
      }
      const delta = app.floorDelta = floorClock();
      const onTick = (ticker) => {
        const dt = delta(ticker.elapsedMS, pausedRef.current, reducedMotion.matches) / 1e3;
        // Chromium can update matches before delivering the change event.
        // Settle any in-flight visit before freezing the simulation clock.
        if (still !== reducedMotion.matches) changeMotion();
        if (departures.size) {
          for (const [id, c] of departures) {
            c.advanceFade(dt, still);
            if (!c.isVisible) finishDeparture(id);
          }
        }
        camera.update(dt);
        if (!still) decor?.update(dt);
        for (const { character: c } of runtimes.values()) traffic.trackCharacter(c);
        const zoom = world.scale.x;
        let active = !!(departures.size || camera.nudgeDuration || events.active || notes.active || social.current);
        for (const rt of runtimes.values()) {
          const c = rt.character;
          if (c.state === "walk" || c.chairSteps.length || c.fadeDirection || rt.mode === "busy" ||
              rt.run || rt.err || rt.reaction || rt.deskPreview) active = true;
          rt.character.setBubbleZoom(zoom);
          rt.character.update(dt, still);
        }
        if (!still) {
          notes.update(dt);
          updateVisits(dt);
          updateCafeteria(dt);
          if (!officeAsleep) reviews.update(elapsed);
          updateCoffeeRuns(dt);
          updateErrands(dt);
          askPulse += dt;
          if (askOutline.visible) pulseQuestions();
        }
        if (previewDesk && (elapsed >= previewDesk.previewUntil || visits.replying(previewDesk.character))) endDeskPreview();
        const check = elapsed >= nextWaveCheck;
        if (check && !still) {
          for (const rt of runtimes.values()) {
            if (rt.idlePendingAt && elapsed - rt.idlePendingAt >= BUSY_IDLE_HOLD_S) {
              const a = agentById(rt.character.agentId);
              if (a) applyState(a, rt);
            }
            settleDeskActivity(rt, elapsed);
            if (rt.pendingBubbleText !== undefined && elapsed - (rt.shownBubbleAt ?? 0) >= BUBBLE_HOLD_S) {
              const text = rt.pendingBubbleText, tool = rt.pendingBubbleTool;
              rt.shownBubbleText = text;
              rt.shownBubbleTool = tool;
              rt.shownBubbleAt = elapsed;
              rt.pendingBubbleText = undefined;
              rt.pendingBubbleTool = undefined;
              rt.character.showThought(text, tool);
            }
          }
        }
        social.update(elapsed, still || officeAsleep);
        updateGestures(runtimes, elapsed, check ? canGreet : null, still || officeAsleep, trace);
        if (check) nextWaveCheck = elapsed + .2;
        resolveBubbleOverlaps(runtimes);
        events.update(dt);
        cadence.update(dt * 1000, active);
      };
      app.ticker.add(onTick);
      app.ticker.maxFPS = still ? 12 : FLOOR_MAX_FPS;
      app.__unannounce = announceWhenWhole(
        app.ticker,
        () => pendingAdds.size === 0 && runtimes.size === actors.size,
        () => {
          if (mountIdRef.current === mountId) spotsRef.current?.(floorSpots(readSpot, app.ticker, cadence));
        }
      );
      applyFloorPause([app.ticker, Ticker.system], pausedRef.current);
      drawSettledWhilePaused(app.ticker, camera, pausedRef.current);
      watchFloorSize(app, host, 2, (width, height) => {
        cadence.wake(true);
        camera.setViewSize(width, height);
        if (onPage && !camera.manualOverride) {
          camera.snapToTarget();
          camera.update(0);
        }
        drawSettledWhilePaused(app.ticker, camera, pausedRef.current);
      });
      initRetriesRef.current = 0;
    };
    init().catch((err) => {
      dispose();
      if (appRef.current === app) appRef.current = null;
      if (mountIdRef.current !== mountId) return;
      const plan = planInitFailure(err, initRetriesRef.current);
      if (plan.action === "retry") {
        initRetriesRef.current = plan.attempt;
        console.warn(`[OfficeFloor] could not get a WebGL context (the GPU process may be restarting) — retrying, attempt ${plan.attempt}/${DEFAULT_MAX_INIT_RETRIES}`);
        retry = setTimeout(() => {
          if (mountIdRef.current === mountId) setGlGeneration((n) => n + 1);
        }, plan.delayMs);
        return;
      }
      if (plan.action === "give-up") {
        console.error(`[OfficeFloor] still no WebGL context after ${DEFAULT_MAX_INIT_RETRIES} retries:`, err);
        cannotDrawRef.current?.();
        host.appendChild(floorNote(
          "The office floor could not get a GPU context.\n\nThe GPU may still be restarting, or too many terminals are\nusing it at once. Close a few agent terminals, or restart\nthe app, to bring the floor back."
        ));
        return;
      }
      console.error("[OfficeFloor] init failed:", err);
      cannotDrawRef.current?.();
      host.appendChild(floorNote(
        "OfficeFloor failed to start:\n" + (err?.stack || err?.message || String(err))
      ));
    });
    return () => {
      mountIdRef.current++;
      clearTimeout(retry);
      dispose();
      spotsRef.current?.(null);
      appRef.current = null;
      try {
        Ticker.system.start();
      } catch {
      }
      while (host.firstChild) host.removeChild(host.firstChild);
    };
  }, [officeTheme, glGeneration, i18n.language]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(FloorEdge, {
    fill, children: (inner) => {
      const r = fitRect(inner.w, inner.h, shape.w, shape.h);
      offsetRef.current = { x: inner.inset + r.x, y: inner.inset + r.y };
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: hostRef, style: { position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h, overflow: "hidden", imageRendering: "pixelated" } });
    }
  });
}
function floorNote(text) {
  const note = document.createElement("div");
  note.style.cssText = "position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;color:#ffd0b5;font-family:monospace;font-size:13px;text-align:center;white-space:pre-wrap;";
  note.textContent = text;
  return note;
}
function hexNum(n) {
  return n;
}
function hex(n) {
  return "#" + n.toString(16).padStart(6, "0");
}
export {
  OfficeFloor
};
