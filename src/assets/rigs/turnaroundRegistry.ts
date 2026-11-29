import { VIOLENT_J_BACK_SVG, VIOLENT_J_SIDE_SVG } from './violentJTurnaround';
import { SHAGGY_BACK_SVG, SHAGGY_SIDE_SVG } from './shaggyTurnaround';
import {
  CHICKEN_BACK_SVG,
  CHICKEN_SIDE_SVG,
  PIGGIE_BACK_SVG,
  PIGGIE_SIDE_SVG,
  PROTAGONIST_BACK_SVG,
  PROTAGONIST_SIDE_SVG,
  RICHIE_BACK_SVG,
  RICHIE_SIDE_SVG,
} from './partyEnemyTurnarounds';
import {
  COC_BACK_SVG,
  COC_SIDE_SVG,
  HELLSPIT_BACK_SVG,
  HELLSPIT_SIDE_SVG,
  JACK_BACK_SVG,
  JACK_SIDE_SVG,
  JAKE_BACK_SVG,
  JAKE_SIDE_SVG,
  MILENKO_BACK_SVG,
  MILENKO_SIDE_SVG,
  RIDDLE_BOX_BACK_SVG,
  RIDDLE_BOX_SIDE_SVG,
  RINGMASTER_BACK_SVG,
  RINGMASTER_SIDE_SVG,
  SHANGRILA_BACK_SVG,
  SHANGRILA_SIDE_SVG,
} from './spiritTurnarounds';

export interface RigTurnaroundSpec {
  rigId: string;
  sideSvg: string;
  backSvg: string;
}

export const RIG_TURNAROUNDS: Record<string, RigTurnaroundSpec> = {
  'protagonist-juggalo': {
    rigId: 'protagonist-juggalo',
    sideSvg: PROTAGONIST_SIDE_SVG,
    backSvg: PROTAGONIST_BACK_SVG,
  },
  'partner-violent-j': {
    rigId: 'partner-violent-j',
    sideSvg: VIOLENT_J_SIDE_SVG,
    backSvg: VIOLENT_J_BACK_SVG,
  },
  'partner-shaggy-2-dope': {
    rigId: 'partner-shaggy-2-dope',
    sideSvg: SHAGGY_SIDE_SVG,
    backSvg: SHAGGY_BACK_SVG,
  },
  'enemy-chicken': {
    rigId: 'enemy-chicken',
    sideSvg: CHICKEN_SIDE_SVG,
    backSvg: CHICKEN_BACK_SVG,
  },
  'enemy-richie': {
    rigId: 'enemy-richie',
    sideSvg: RICHIE_SIDE_SVG,
    backSvg: RICHIE_BACK_SVG,
  },
  'enemy-piggie': {
    rigId: 'enemy-piggie',
    sideSvg: PIGGIE_SIDE_SVG,
    backSvg: PIGGIE_BACK_SVG,
  },
  'spirit-carnival-of-carnage': {
    rigId: 'spirit-carnival-of-carnage',
    sideSvg: COC_SIDE_SVG,
    backSvg: COC_BACK_SVG,
  },
  'spirit-ringmaster': {
    rigId: 'spirit-ringmaster',
    sideSvg: RINGMASTER_SIDE_SVG,
    backSvg: RINGMASTER_BACK_SVG,
  },
  'spirit-riddle-box': {
    rigId: 'spirit-riddle-box',
    sideSvg: RIDDLE_BOX_SIDE_SVG,
    backSvg: RIDDLE_BOX_BACK_SVG,
  },
  'spirit-great-milenko': {
    rigId: 'spirit-great-milenko',
    sideSvg: MILENKO_SIDE_SVG,
    backSvg: MILENKO_BACK_SVG,
  },
  'spirit-jeckel-jake': {
    rigId: 'spirit-jeckel-jake',
    sideSvg: JAKE_SIDE_SVG,
    backSvg: JAKE_BACK_SVG,
  },
  'spirit-jeckel-jack': {
    rigId: 'spirit-jeckel-jack',
    sideSvg: JACK_SIDE_SVG,
    backSvg: JACK_BACK_SVG,
  },
  'spirit-wraith-shangri-la': {
    rigId: 'spirit-wraith-shangri-la',
    sideSvg: SHANGRILA_SIDE_SVG,
    backSvg: SHANGRILA_BACK_SVG,
  },
  'spirit-wraith-hells-pit': {
    rigId: 'spirit-wraith-hells-pit',
    sideSvg: HELLSPIT_SIDE_SVG,
    backSvg: HELLSPIT_BACK_SVG,
  },
};

export function getRigTurnarounds(rigId: string): RigTurnaroundSpec | null {
  return RIG_TURNAROUNDS[rigId] ?? null;
}
