import { Page, Locator, expect } from '@playwright/test';

export class RulesBuilderPage {
    private page: Page;
    public addRuleButton: Locator;
    private ruleCards: Locator;
    private conditionElementSelect: Locator;
    private conditionTypeSelect: Locator;
    private addConditionAndBtn: Locator;
    private actionTargetSelect: Locator;
    private actionTypeSelect: Locator;
    private saveRulesButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addRuleButton = page.locator('button:has-text("Add Rule")');
        this.ruleCards = page.locator('.rule-card');
        this.conditionElementSelect = page.locator('.condition-element-dropdown');
        this.conditionTypeSelect = page.locator('.condition-type-dropdown');
        this.addConditionAndBtn = page.locator('button:has-text("AND")');
        this.actionTypeSelect = page.locator('.action-type-dropdown');
        this.actionTargetSelect = page.locator('.action-target-dropdown');
        this.saveRulesButton = page.locator('button:has-text("Save")');
    }

    async createNewRule() {
        await this.addRuleButton.click();
    }

    async configureCondition(elementLabel: string, type: string) {
        await this.conditionElementSelect.click();
        await this.page.locator(`text=${elementLabel}`).click();
        await this.conditionTypeSelect.click();
        await this.page.locator(`text=${type}`).click();
    }

    async addAndCondition(elementLabel: string, type: string) {
        await this.addConditionAndBtn.click();
    }

    async configureAction(targetLabel: string, actionType: string, value: string) {
        await this.actionTypeSelect.click();
        await this.page.locator(`text=${actionType}`).click();
        await this.actionTargetSelect.click();
        await this.page.locator(`text=${targetLabel}`).click();
        await this.page.locator('input[name="actionValue"]').fill(value);
    }

    async addRuleBelow(sourceRuleIndex: number) {
        const ruleCard = this.ruleCards.nth(sourceRuleIndex);
        await ruleCard.locator('.context-menu-trigger').click();
        await this.page.locator('text=Add Rule Below').click();
    }

    async saveAndVerifyPersistedRules() {
        await this.saveRulesButton.click();
        await expect(this.ruleCards).toHaveCount(3);
    }
}