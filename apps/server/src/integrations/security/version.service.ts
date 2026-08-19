import { Injectable } from '@nestjs/common';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const packageJson = require('./../../../package.json');

@Injectable()
export class VersionService {
  constructor() {}

  async getVersion() {
    // Outbound version check has been disabled. No external request is made;
    // only the bundled package version is reported.
    return {
      currentVersion: packageJson?.version,
      latestVersion: packageJson?.version,
      releaseUrl: 'https://github.com/docmost/docmost/releases',
    };
  }
}
