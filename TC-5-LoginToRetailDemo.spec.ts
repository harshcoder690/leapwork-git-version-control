import { leapwork } from "./leapwork";

const lw__emailAddress = leapwork.variables.get("emailAddress", leapwork.storage.LOCAL) as string;

leapwork.configuration({
  timeoutMs: Number(
    leapwork.team.settings.get("timeoutMs")
    ?? leapwork.workspace.settings.get("timeoutMs")
  ) || 5000,
  enableSelfHeal:
    (leapwork.team.settings.get("enableSelfHeal")
      ?? leapwork.workspace.settings.get("enableSelfHeal")) !== "false",
});

// ai-studio-step-id: pwhldxdk00
await leapwork.step("Click the Account button in the Leap & Leash header", async () => {
    // Click button "Account"
    await page.getByRole('button', { name: 'Account' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"accountButton\"]" });

// ai-studio-step-id: pw1asftwf0
await leapwork.step("Click the Sign in button in the Account sign in panel", async () => {
    // Click button "Sign in"
    await page.getByRole('button', { name: 'Sign in' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"accountMenu\"]/div/button[1]" });

// ai-studio-step-id: pw1bb12sw0
await leapwork.step(`Fill the Email address field with ${lw__emailAddress}`, async () => {
    // Fill textbox "Email address"
    await page.getByRole('textbox', { name: 'Email address' }).fill(String(lw__emailAddress));
}, { action: "input", relativeXpath: "//*[@id=\"authEmail\"]" });

// ai-studio-step-id: pw12lbkvp0
await leapwork.step("Fill the Password field", async () => {
    // Fill textbox "Password"
    await page.getByRole('textbox', { name: 'Password' }).fill(leapwork.variables.getSecret("retailDemoAdminPass"));
}, { action: "input", relativeXpath: "//*[@id=\"authPassword\"]" });

// ai-studio-step-id: pw2wnhzy00
await leapwork.step("Click the Sign in button on the account form", async () => {
    // Click button "Sign in"
    await page.locator('#authSubmit').click();
}, { action: "click", relativeXpath: "//*[@id=\"authSubmit\"]" });