// Domain requests for osdk/domain-bridge.test.mts (AWAI-4489 W1). Keys are the EDN keys the
// kami-app-giemon-factory namespaces read (`factory/walls`, `order/steps`, `step/robot`, ...).
// The plant is the same synthetic shell as test/kami_app_giemon_factory/fixtures.cljk (the real
// giemon-factory-r0 scene data is absent upstream, so no "real" plant is invented here).
import type { ActionApiName } from "./constants.mts";

const factory = {
  "factory/name": "giemon-factory-r0-synthetic",
  "factory/bbox-m": [0, 0, 40, 20],
  "factory/walls": [
    { id: "wall_n", aabb: [0, 19.5, 40, 20], height: 6 },
    { id: "wall_s", aabb: [0, 0, 40, 0.5], height: 6 },
  ],
  "factory/columns": [
    { id: "col_1", x: 5, y: 5, w: 0.6, height: 6 },
    { id: "col_2", x: 35, y: 5, w: 0.6, height: 6 },
  ],
  "factory/machines": [{ id: "mach_cnc_1", kind: "cnc-mill", aabb: [8, 8, 12, 12], height: 2.4 }],
  "factory/cells": [{ id: "cell_1", urdf: "giemon_arm6.urdf", pos: [10, 10, 0], yaw: 0 }],
  "factory/site-structures": [{ id: "site_fence", kind: "fence", aabb: [-12, -12, 52, 32], height: 1.8 }],
};

const robots = {
  "robots/robots": [
    { id: "robot:printer", name: "Printer", kind: "gantry", "reach-m": 6, base: [0, 0], process: "deposition" },
    { id: "robot:bolter", name: "Bolter", kind: "crane", "reach-m": 20, base: [5, 5], process: "thermal-weld" },
    { id: "robot:excavator", name: "Excavator", kind: "tracked", "reach-m": 8, base: [-5, -5], process: "none" },
  ],
};

const steps = [
  { "step/seq": 1, "step/id": "step-1", "step/robot": "robot:excavator", "step/duration-d": 3, "step/reveals": ["ground", "site_fence"] },
  { "step/seq": 2, "step/id": "step-2", "step/robot": "robot:bolter", "step/duration-d": 8, "step/reveals": ["floor", "col_1", "col_2", "wall_n", "wall_s"] },
  { "step/seq": 3, "step/id": "step-3", "step/robot": "robot:printer", "step/duration-d": 4, "step/reveals": ["mach_cnc_1", "cell_1"] },
];
const orderRequest = { order: { "order/of": "giemon-factory-r0-synthetic", "order/steps": steps }, factory, robots };
const withSteps = (s: unknown[]) => ({ ...orderRequest, order: { "order/steps": s } });

const clashes = {
  "clashes/of": "giemon-factory-r0-synthetic",
  "clashes/clashes": [
    { id: "clash-1", kind: "hard", systems: ["util_water", "col_1"], x: 4, y: 8.5, z: 0.2 },
    { id: "clash-2", kind: "coordination", systems: ["util_water", "conv_1"], x: 12, y: 9.5, z: 0.2 },
  ],
};

export const DOMAIN_PERMIT_CASES: Partial<Record<ActionApiName, unknown>> = {
  "approve-construction-order": orderRequest,
  "finalize-safety-decision": orderRequest,
  "resolve-clash-geometry": { clashes },
  "calibrate-physical-robot": { robots, "robot-id": "robot:bolter" },
  "install-factory-element": { factory, "element-id": "col_1" },
};

const orderDenies = [
  { rule: "seq-not-contiguous", request: withSteps([steps[0], { ...steps[1], "step/seq": 3 }, steps[2]]) },
  { rule: "robot-unresolved", request: withSteps([steps[0], { ...steps[1], "step/robot": "robot:ghost" }, steps[2]]) },
  { rule: "reveal-unresolved", request: withSteps([steps[0], steps[1], { ...steps[2], "step/reveals": ["mach_cnc_99"] }]) },
  { rule: "empty-order", request: withSteps([]) },
];

export const DOMAIN_DENY_CASES: Partial<Record<ActionApiName, ReadonlyArray<{ rule: string; request: unknown }>>> = {
  "approve-construction-order": orderDenies,
  "finalize-safety-decision": orderDenies.slice(0, 2),
  "resolve-clash-geometry": [
    { rule: "clash-invalid", request: { clashes: { "clashes/clashes": [{ id: "c", kind: "soft", x: 1, y: 1, z: 1 }] } } },
    { rule: "clash-invalid", request: { clashes: { "clashes/clashes": [{ id: "c", kind: "hard", x: 1, y: null, z: 1 }] } } },
    { rule: "empty-clash-set", request: { clashes: { "clashes/clashes": [] } } },
  ],
  "calibrate-physical-robot": [{ rule: "unknown-robot", request: { robots, "robot-id": "robot:ghost" } }],
  "install-factory-element": [{ rule: "unknown-element", request: { factory, "element-id": "wall_e" } }],
};

/** No giemon-factory predicate escalates; every route is permit or deny. */
export const DOMAIN_ESCALATE_CASES: Partial<Record<ActionApiName, unknown>> = {};
