import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { COMPANION_MODELS, COMPANION_STAFF_MODEL, companionModelUrl, selectCompanionLod } from "../src/components/companion/lod.ts";
import { SMILE_BROW, VISEMES, applyMorphOverrides, canonicalViseme, expressionOverrides, visemeMorphName } from "../src/components/companion/expressions.ts";
import { claimGreeting } from "../src/components/companion/greeting.ts";

function gltfJson(path: string) {
  const data = readFileSync(path);
  assert.equal(data.readUInt32LE(0), 0x46546c67);
  const length = data.readUInt32LE(8);
  let offset = 12;
  while (offset < length) {
    const chunkLength = data.readUInt32LE(offset);
    const chunkType = data.readUInt32LE(offset + 4);
    offset += 8;
    if (chunkType === 0x4e4f534a) return JSON.parse(data.subarray(offset, offset + chunkLength).toString("utf8"));
    offset += chunkLength;
  }
  throw new Error(`Sin JSON en ${path}`);
}

test("un saludo bloqueado no se recupera después", () => {
  const played = { current: 0 };
  assert.equal(claimGreeting(played, 0, true), false);
  assert.equal(played.current, 0);

  assert.equal(claimGreeting(played, 1, false), false);
  assert.equal(played.current, 1);
  assert.equal(claimGreeting(played, 1, true), false);

  assert.equal(claimGreeting(played, 2, true), true);
  assert.equal(played.current, 2);
  assert.equal(claimGreeting(played, 2, true), false);
});

test("elige un solo nivel según pantalla y dispositivo", () => {
  assert.equal(selectCompanionLod({ preference: "low", viewportWidth: 1400 }), "low");
  assert.equal(selectCompanionLod({ preference: "auto", viewportWidth: 1440, saveData: true }), "low");
  assert.equal(selectCompanionLod({ viewportWidth: 390, hardwareConcurrency: 8, deviceMemoryGb: 8 }), "low");
  assert.equal(selectCompanionLod({ viewportWidth: 800, hardwareConcurrency: 8, deviceMemoryGb: 8 }), "medium");
  assert.equal(selectCompanionLod({ viewportWidth: 1280, hardwareConcurrency: 8, deviceMemoryGb: 8 }), "high");
  assert.equal(selectCompanionLod({ viewportWidth: 1280, hardwareConcurrency: 8, deviceMemoryGb: 4 }), "medium");
  assert.equal(selectCompanionLod({ viewportWidth: 1280, hardwareConcurrency: 2, deviceMemoryGb: 8 }), "low");
});

test("visemas y mandíbula: el visema gana a la voz, jawOpen gana a ambos", () => {
  assert.equal(canonicalViseme("viseme_aa"), "aa");
  assert.equal(canonicalViseme("PP"), "PP");
  assert.equal(canonicalViseme("no-existe"), null);

  const fromVoice = expressionOverrides({ audioLevel: 0.5 });
  assert.equal(fromVoice.jawOpen, 0.5);
  assert.ok((fromVoice.mouthOpen ?? 0) > 0);
  assert.equal(fromVoice.viseme_aa, undefined);

  const fromViseme = expressionOverrides({ audioLevel: 0.9, viseme: { id: "viseme_aa", weight: 1 } });
  assert.equal(fromViseme.viseme_aa, 1);
  assert.equal(fromViseme.viseme_sil, 0);
  assert.ok((fromViseme.jawOpen ?? 0) > 0.5);
  assert.notEqual(fromViseme.jawOpen, 0.9);

  const closed = expressionOverrides({
    audioLevel: 1,
    viseme: { id: "aa" },
    expression: { jawOpen: 0, smile: 1, blink: 0.25 },
  });
  assert.equal(closed.jawOpen, 0);
  assert.equal(closed.mouthSmile, 1);
  assert.equal(closed.browOuterUpLeft, SMILE_BROW);
  assert.equal(closed.browOuterUpRight, SMILE_BROW);
  assert.equal(expressionOverrides({}).browOuterUpLeft, undefined);
  assert.equal(closed.mouthSmileLeft, 1);
  assert.equal(closed.eyeBlinkLeft, 0.25);
  assert.equal(closed.eyeBlinkRight, 0.25);

  const clipKeepsSmile = expressionOverrides({ expression: { blink: 1 } });
  assert.equal(clipKeepsSmile.mouthSmile, undefined);
  assert.equal(clipKeepsSmile.eyeBlinkLeft, 1);
});

test("el suavizado llega al visema aunque el clip ponga el morph en cero cada frame", () => {
  const dictionary = { jawOpen: 0, viseme_aa: 1 };
  const influences = [0, 0];
  const memory = new Map<string, number>();
  for (let frame = 0; frame < 40; frame += 1) {
    influences[0] = 0;
    influences[1] = 0;
    applyMorphOverrides(dictionary, influences, { jawOpen: 1, viseme_aa: 1 }, memory, 0.2);
  }
  assert.ok(influences[0] > 0.95, `jawOpen se quedó en ${influences[0]}`);
  assert.ok(influences[1] > 0.95, `viseme_aa se quedó en ${influences[1]}`);

  influences[0] = 0.35;
  influences[1] = 0.1;
  applyMorphOverrides(dictionary, influences, {}, memory, 0.2);
  assert.equal(influences[0], 0.35);
  assert.equal(influences[1], 0.1);
  assert.equal(memory.has("jawOpen"), false);
  assert.equal(memory.has("viseme_aa"), false);
});

function triangleCount(gltf: { accessors: { count: number }[]; meshes: { primitives: { indices?: number }[] }[] }) {
  let tris = 0;
  for (const mesh of gltf.meshes) {
    for (const prim of mesh.primitives) {
      if (prim.indices !== undefined) tris += gltf.accessors[prim.indices].count / 3;
    }
  }
  return tris;
}

test("los GLB v2 traen Idle, Wave, la cara, las cejas y el brillo", () => {
  const expressionTargets = ["jawOpen", "mouthOpen", "mouthSmile", "mouthSmileLeft", "mouthSmileRight", "eyeBlinkLeft", "eyeBlinkRight", "browInnerUp", "browDownLeft", "browDownRight", "browOuterUpLeft", "browOuterUpRight"];
  const expected: Record<string, { url: string; tris: number; joints: number }> = {
    high: { url: COMPANION_MODELS.high, tris: 5726, joints: 46 },
    medium: { url: COMPANION_MODELS.medium, tris: 1912, joints: 46 },
    low: { url: COMPANION_MODELS.low, tris: 684, joints: 46 },
    staff: { url: COMPANION_STAFF_MODEL, tris: 5974, joints: 47 },
  };
  assert.equal(companionModelUrl("staff", "low"), COMPANION_STAFF_MODEL);
  assert.equal(companionModelUrl("base", "medium"), COMPANION_MODELS.medium);
  for (const [level, spec] of Object.entries(expected)) {
    const gltf = gltfJson(`public${spec.url}`);
    const clips = gltf.animations.map((clip: { name: string }) => clip.name).sort();
    assert.deepEqual(clips, ["Idle", "Wave"], level);
    assert.equal(triangleCount(gltf), spec.tris, level);
    const glow = gltf.materials.find((material: { name: string }) => material.name === "Compa_Glow");
    assert.ok(glow, level);
    assert.ok(glow.emissiveFactor[1] > 0.5, level);
    assert.ok(glow.extensions?.KHR_materials_emissive_strength?.emissiveStrength > 1, level);
    const face = gltf.meshes.find((mesh: { name: string }) => mesh.name === "Compa_Face");
    assert.ok(face, level);
    for (const name of [...expressionTargets, ...VISEMES.map(visemeMorphName)]) {
      assert.ok(face.extras.targetNames.includes(name), `${level} ${name}`);
    }
    const joints = gltf.skins[0].joints as number[];
    assert.equal(joints.length, spec.joints, level);
    const jointNames = joints.map((index) => gltf.nodes[index].name as string);
    assert.equal(jointNames.includes("Halo"), level === "staff", level);
  }
});
