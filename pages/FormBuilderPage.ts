import { Page, Locator, expect } from '@playwright/test';

export class FormBuilderPage {
    private page: Page;
    private automationMenu: Locator;
    private createNewFormButton: Locator;
    private textboxSource: Locator;
    private canvasDropZone: Locator;
    private saveFormButton: Locator;
    private rulesTab: Locator;

    constructor(page: Page) {
        this.page = page;
        this.automationMenu = page.locator('text=Automation');
        this.createNewFormButton = page.locator('button:has-text("Create new"), button:has-text("Form")');
        this.textboxSource = page.locator('.drag-item:has-text("Textbox")');
        this.canvasDropZone = page.locator('.canvas-dropzone, #canvas');
        this.saveFormButton = page.locator('button:has-text("Save")');
        this.rulesTab = page.locator('button:has-text("Rules"), [role="tab"]:has-text("Rules")');
    }

    async navigateToFormCreation() {
        await this.automationMenu.click();
        await this.createNewFormButton.click();
    }

    async dragAndDropTextBox(index: number) {
        await this.textboxSource.dragTo(this.canvasDropZone);
        
        const droppedBox = this.page.locator('.dropped-element').nth(index);
        await droppedBox.click();
    }

    async setTextBoxProperties(index: number, label: string, hint: string) {
        await this.page.locator('input[name="label"]').fill(label);
        await this.page.locator('input[name="hintText"]').fill(hint);
    }

    async saveFormAndGoToRules() {
        await this.saveFormButton.click();
        await expect(this.page.locator('.toast-success')).toBeVisible();
        await this.rulesTab.click();
    }
}