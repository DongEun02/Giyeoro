import { Module } from "@nestjs/common";
import { HealthController } from "./health.controller.js";
import { WorkspaceModule } from "./workspace/workspace.module.js";

@Module({
  imports: [WorkspaceModule],
  controllers: [HealthController]
})
export class AppModule {}
