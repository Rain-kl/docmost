import { Injectable } from '@nestjs/common';
import { Interval, SchedulerRegistry } from '@nestjs/schedule';
import { EnvironmentService } from '../environment/environment.service';
import { InjectKysely } from 'nestjs-kysely';
import { KyselyDB } from '@docmost/db/types/kysely.types';
import { WorkspaceRepo } from '@docmost/db/repos/workspace/workspace.repo';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const packageJson = require('./../../../package.json');

@Injectable()
export class TelemetryService {
  // Telemetry has been fully disabled. No outbound calls are made to any
  // docmost endpoint (e.g. https://tel.docmost.com). This service is a no-op.
  private readonly ENDPOINT_URL = '';

  constructor(
    private readonly environmentService: EnvironmentService,
    @InjectKysely() private readonly db: KyselyDB,
    private readonly workspaceRepo: WorkspaceRepo,
    private schedulerRegistry: SchedulerRegistry,
  ) {}

  @Interval('telemetry-telemetry-disabled', 24 * 60 * 60 * 1000)
  async sendTelemetry() {
    // Disabled: no telemetry is ever collected or transmitted.
    return;
  }
}
