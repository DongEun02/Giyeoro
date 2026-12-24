import { Controller, Get, Header, Headers } from "@nestjs/common";
import { WorkspaceService } from "./workspace.service.js";

@Controller("workspace")
export class WorkspaceController {
  constructor(private readonly workspace: WorkspaceService) {}

  @Get()
  @Header("Cache-Control", "no-store")
  @Header("X-Content-Type-Options", "nosniff")
  list(@Headers("cookie") cookie?: string) {
    return this.workspace.list(cookie);
  }
}
