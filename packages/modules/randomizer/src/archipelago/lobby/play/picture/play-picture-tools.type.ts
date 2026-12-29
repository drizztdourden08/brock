/* @layer core @kind types */
import type { PictureMime } from '@drizztdourden08/archipelia-lobby-protocol';

type PlayPicture = { mime: PictureMime; data: Uint8Array; width?: number; height?: number };

type PlayPictureTools = { send: (picture: PlayPicture) => boolean };

export type { PlayPicture, PlayPictureTools };
