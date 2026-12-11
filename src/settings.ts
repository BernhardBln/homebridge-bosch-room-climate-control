import {readFileSync} from 'fs';
import {join} from 'path';

export const PLUGIN_NAME = 'homebridge-bosch-room-climate-control';
export const PLATFORM_NAME = 'BoschRoomClimateControl';

// read at runtime instead of importing a symlinked src/package.json, as npm drops symlinks when installing from git
export const PLUGIN_VERSION: string = (() => {
  try {
    return JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8')).version ?? '0.0.0';
  } catch {
    return '0.0.0';
  }
})();
