/* @layer renderer-components @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A drawing of a controller with each button, stick and trigger lit while held, and labeled by a callout unless names is off.',
  useWhen: ['The live input of one controller shows on its own picture, with a glyph and a name for each part.'],
  avoidWhen: [{ case: 'Showing where a stick points.', use: 'StickPlot' }],
  rules: [
    'Pass outline and anchors from the silhouette of the pad, slots for the parts to draw, and state for what is held now.',
    'Each slot names its anchor, its kind (button, analog, stick or dpad), its glyph image and its label.',
    'Take outline, anchors, slots and state from usePadOverlay(deviceKey), or build the state of a raw reading with padToOverlayState.',
    'Pass directionNames for up, right, down and left in the language of the app; usePadOverlay gives them in overlay.directionNames.',
    'Pass names={false} for the drawing alone: no callouts, and the pad fills the box it is in.',
    'Pass label for the name read aloud; the drawing grows above and below when the callouts need more room.',
  ],
  a11y: ['The drawing is a labelled figure that lists the inputs held down as text.'],
  example: `import { PadOverlay } from '@drizztdourden08/brock-input/renderer';
import type { ControllerSilhouetteAnchorSet } from '@drizztdourden08/brock-input/renderer';

const Pad = ({ outline, anchors }: { outline: string; anchors: ControllerSilhouetteAnchorSet }) => (
  <PadOverlay outline={outline} anchors={anchors} slots={[]} state={{}} label="Controller" />
);
`,
  buildingBlock: true,
  propsHash: '32df2f2264bd5b9e',
} satisfies ComponentUsage;

export { usage };
