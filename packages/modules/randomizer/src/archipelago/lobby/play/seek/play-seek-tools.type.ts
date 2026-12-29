/* @layer core @kind types */
type PlayRoundOptions = { hiders?: string[]; hideMs: number; seekMs?: number };

type PlayPoint = { x?: number; y?: number };

type PlaySeal = PlayPoint & { place: string; done?: boolean };

type PlayPlaceSecret = { place: string; salt: string };

type PlayFound = PlayPoint & { hider: string; place?: string };

type PlayAnswer = { seeker: string; found: boolean };

type PlaySeekTools = {
  begin: (options: PlayRoundOptions) => boolean;
  end: () => boolean;
  seal: (seal: PlaySeal) => boolean;
  commit: (secret: PlayPlaceSecret) => Promise<boolean>;
  reveal: (secret: PlayPlaceSecret) => boolean;
  found: (claim: PlayFound) => boolean;
  answer: (answer: PlayAnswer) => boolean;
};

export type { PlayAnswer, PlayFound, PlayPlaceSecret, PlayPoint, PlayRoundOptions, PlaySeal, PlaySeekTools };
