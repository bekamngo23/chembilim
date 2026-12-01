import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { MarchingCubes } from 'three/examples/jsm/objects/MarchingCubes.js';
import { EffectComposer, RenderPass, EffectPass, OutlineEffect, SelectiveBloomEffect, SMAAEffect, BlendFunction, KernelSize } from 'postprocessing';
import { N8AOPostPass } from 'n8ao';
window.PP = { OrbitControls, MarchingCubes, EffectComposer, RenderPass, EffectPass, OutlineEffect, SelectiveBloomEffect, SMAAEffect, BlendFunction, KernelSize, N8AOPostPass };
