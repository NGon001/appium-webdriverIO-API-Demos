describe('Home screen', () => {
    it('Action Bar Verification', async () => {
        const actionBar = await $(`android=new UiSelector().resourceId("android:id/action_bar")`)
        await expect(actionBar).toBeDisplayed();
        const actionBarTitle = await actionBar.$('android.widget.TextView');
        await expect(actionBarTitle).toBeDisplayed();
        const actionBarText = await actionBarTitle.getText();
        await expect(actionBarText).toBe('API Demos');
    });
    it('Verify all the options in the home screen', async () => {
        const homeScreenOptions = await $('android=new UiSelector().resourceId("android:id/list")');
        await expect(homeScreenOptions).toBeDisplayed();
        const options = await homeScreenOptions.$$('android.widget.TextView');
        const optionsText = [];
        for (const option of options) {
            optionsText.push(await option.getText());
        }
        console.log("DEBUG: OPTIONS!!!!: /n " + optionsText);
        await expect(optionsText).toEqual([
            `Access'ibility`,
            'Accessibility',
            'Animation',
            'App',
            'Content',
            'Graphics',
            'Media',
            'NFC',
            'OS',
            'Preference',
            'Text',
            'Views'
        ]);
    });
});