import { BadRequestException, Controller, Get, Inject, Query, UseGuards } from "@nestjs/common";
import { AuthSessionGuard } from "../auth/auth-session.guard";
import type { AdminFailureInventoryResponse, AdminReconciliationResponse } from "../contracts/api.contracts";
import { AdminSessionGuard } from "./admin-session.guard";
import { AdminMonitoringService } from "./admin-monitoring.service";

@Controller("api/admin")
@UseGuards(AuthSessionGuard, AdminSessionGuard)
export class AdminMonitoringController {
  constructor(@Inject(AdminMonitoringService) private readonly adminMonitoringService: AdminMonitoringService) {}

  @Get("failures")
  getFailureInventory(
    @Query("from") from: string | undefined,
    @Query("to") to: string | undefined,
    @Query("limit") limit: string | undefined,
  ): Promise<AdminFailureInventoryResponse> {
    return this.adminMonitoringService.getFailureInventory({
      from: parseIsoDate(from, "from"),
      to: parseIsoDate(to, "to"),
      limit: parseLimit(limit),
    });
  }

  @Get("reconciliation")
  getReconciliationDrift(): Promise<AdminReconciliationResponse> {
    return this.adminMonitoringService.getReconciliationDriftReport();
  }
}

function parseIsoDate(value: string | undefined, fieldName: string): Date | undefined {
  if (!value) {
    return undefined;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    throw new BadRequestException(`${fieldName} must be an ISO date`);
  }

  return parsed;
}

function parseLimit(value: string | undefined): number | undefined {
  if (!value) {
    return undefined;
  }

  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed)) {
    throw new BadRequestException("limit must be an integer");
  }

  return parsed;
}
