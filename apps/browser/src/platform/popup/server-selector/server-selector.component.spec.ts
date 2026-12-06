import { ComponentFixture, TestBed } from "@angular/core/testing";
import { mock, MockProxy } from "jest-mock-extended";
import { BehaviorSubject } from "rxjs";

import { SelfHostedEnvConfigDialogComponent } from "@bitwarden/angular/auth/self-hosted-env-config-dialog";
import {
  Environment,
  EnvironmentService,
} from "@bitwarden/common/platform/abstractions/environment.service";
import { I18nService } from "@bitwarden/common/platform/abstractions/i18n.service";
import { DialogService, ToastService } from "@bitwarden/components";

import { SelfHostedOnlyEnvironment } from "../../services/self-hosted-only-environment";

import { resetServerPromptForTesting, ServerSelectorComponent } from "./server-selector.component";

describe("ServerSelectorComponent", () => {
  let fixture: ComponentFixture<ServerSelectorComponent>;
  let component: ServerSelectorComponent;
  let environment$: BehaviorSubject<Environment>;
  let toastService: MockProxy<ToastService>;
  let openDialogSpy: jest.SpyInstance;

  const create = async (env: Environment) => {
    environment$ = new BehaviorSubject(env);
    toastService = mock<ToastService>();
    const environmentService = mock<EnvironmentService>();
    Object.defineProperty(environmentService, "globalEnvironment$", { value: environment$ });

    await TestBed.configureTestingModule({
      imports: [ServerSelectorComponent],
      providers: [
        { provide: EnvironmentService, useValue: environmentService },
        { provide: DialogService, useValue: mock<DialogService>() },
        { provide: ToastService, useValue: toastService },
        { provide: I18nService, useValue: mock<I18nService>({ t: (key: string) => key }) },
      ],
    })
      .overrideComponent(ServerSelectorComponent, { set: { template: "" } })
      .compileComponents();

    fixture = TestBed.createComponent(ServerSelectorComponent);
    component = fixture.componentInstance;
  };

  beforeEach(() => {
    resetServerPromptForTesting();
    openDialogSpy = jest.spyOn(SelfHostedEnvConfigDialogComponent, "open").mockResolvedValue(false);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("opens the server dialog when no server is set", async () => {
    await create(new SelfHostedOnlyEnvironment({}));

    await component.ngOnInit();

    expect(openDialogSpy).toHaveBeenCalledTimes(1);
    expect(component["hostname"]()).toBeUndefined();
  });

  it("opens the server dialog on its own only once per popup session", async () => {
    await create(new SelfHostedOnlyEnvironment({}));

    await component.ngOnInit();
    await component.ngOnInit();

    expect(openDialogSpy).toHaveBeenCalledTimes(1);
  });

  it("does not open the dialog when a server is set, and shows its hostname", async () => {
    await create(new SelfHostedOnlyEnvironment({ base: "https://vault.example.com" }));

    await component.ngOnInit();

    expect(openDialogSpy).not.toHaveBeenCalled();
    expect(component["hostname"]()).toBe("vault.example.com");
  });

  it("confirms a saved server with a toast", async () => {
    await create(new SelfHostedOnlyEnvironment({ base: "https://vault.example.com" }));
    openDialogSpy.mockResolvedValue(true);

    await component["openServerDialog"]();

    expect(toastService.showToast).toHaveBeenCalledWith({
      variant: "success",
      title: "",
      message: "environmentSaved",
    });
  });
});
