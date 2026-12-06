import { ChangeDetectionStrategy, Component, inject, OnInit } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { firstValueFrom, map } from "rxjs";

import { SelfHostedEnvConfigDialogComponent } from "@bitwarden/angular/auth/self-hosted-env-config-dialog";
import { EnvironmentService } from "@bitwarden/common/platform/abstractions/environment.service";
import { I18nService } from "@bitwarden/common/platform/abstractions/i18n.service";
import { DialogService, LinkModule, ToastService, TypographyModule } from "@bitwarden/components";
import { I18nPipe } from "@bitwarden/ui-common";

import { hasServerUrls } from "../../services/self-hosted-only-environment";

/**
 * Whether the server dialog was already opened on its own during this popup session, so that a
 * user who dismisses it is not asked again on every screen that shows the selector.
 */
let promptedForServer = false;

/**
 * Shows which self-hosted server the extension connects to and lets the user set or change it.
 * When no server is set, it opens the server dialog once, since nothing works without one.
 */
@Component({
  selector: "app-server-selector",
  templateUrl: "server-selector.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [I18nPipe, LinkModule, TypographyModule],
})
export class ServerSelectorComponent implements OnInit {
  private readonly environmentService = inject(EnvironmentService);
  private readonly dialogService = inject(DialogService);
  private readonly toastService = inject(ToastService);
  private readonly i18nService = inject(I18nService);

  protected readonly hostname = toSignal(
    this.environmentService.globalEnvironment$.pipe(
      map((env) => (hasServerUrls(env.getUrls()) ? env.getHostname() : undefined)),
    ),
  );

  async ngOnInit() {
    const env = await firstValueFrom(this.environmentService.globalEnvironment$);
    if (!hasServerUrls(env.getUrls()) && !promptedForServer) {
      promptedForServer = true;
      await this.openServerDialog();
    }
  }

  protected async openServerDialog() {
    const saved = await SelfHostedEnvConfigDialogComponent.open(this.dialogService);
    if (saved) {
      this.toastService.showToast({
        variant: "success",
        title: "",
        message: this.i18nService.t("environmentSaved"),
      });
    }
  }
}

/**
 * Resets the record of the automatic server prompt. Only for tests.
 */
export function resetServerPromptForTesting() {
  promptedForServer = false;
}
