import { Body, Controller, HttpCode, HttpStatus, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { AuthWorkspace } from '../../../common/decorators/auth-workspace.decorator';
import { Workspace } from '@docmost/db/types/entity.types';

export interface ILicenseInfoDto {
  id: string;
  customerName: string;
  seatCount: number;
  licenseType: 'business' | 'enterprise';
  issuedAt: string;
  expiresAt: string;
  trial: boolean;
}

// Stub enterprise license endpoints for the unlocked (community) build.
// The real EE module (apps/server/src/ee) is a private submodule that is not
// present in this checkout, so we provide functioning stubs here so the
// /settings/license UI can activate and read back a license.
@UseGuards(JwtAuthGuard)
@Controller('license')
export class LicenseController {
  private makeLicense(): ILicenseInfoDto {
    const now = new Date();
    const expires = new Date(now.getTime() + 100 * 365 * 24 * 60 * 60 * 1000);
    return {
      id: 'docmost-unlocked',
      customerName: 'Self-hosted',
      seatCount: 1000000,
      licenseType: 'enterprise',
      issuedAt: now.toISOString(),
      expiresAt: expires.toISOString(),
      trial: false,
    };
  }

  @HttpCode(HttpStatus.OK)
  @Post('info')
  async getInfo(@AuthWorkspace() _workspace: Workspace): Promise<ILicenseInfoDto> {
    return this.makeLicense();
  }

  @HttpCode(HttpStatus.OK)
  @Post('activate')
  async activate(
    @Body() _body: { licenseKey?: string },
    @AuthWorkspace() _workspace: Workspace,
  ): Promise<ILicenseInfoDto> {
    // Accept any key and report the license as active.
    return this.makeLicense();
  }

  @HttpCode(HttpStatus.OK)
  @Post('remove')
  async remove(
    @Req() _req: any,
    @AuthWorkspace() _workspace: Workspace,
  ): Promise<{ success: boolean }> {
    // No-op remove; the license stays active.
    return { success: true };
  }
}
