import { Page } from "@playwright/test";
import { HelperBase } from "./helperBase";

export class FormLayoutsPage extends HelperBase {

    constructor(page: Page) {
        super(page)
    }

    /**
     * This method is used to submit the form with the given credentials and option text
     * @param email This is the email address to be entered in the email field
     * @param password This is the password to be entered in the password field
     * @param optionText This is the option text to be selected from the radio buttons
     */
    async submitUsingTheGridFormWithCredentialsAndSelectOption(email: string, password: string, optionText: string){
        const usingTheGridForm = this.page.locator('nb-card', { hasText: 'Using the Grid' })
        await usingTheGridForm.getByRole('textbox', { name: 'Email' }).fill(email)
        await usingTheGridForm.getByRole('textbox', { name: 'Password' }).fill(password)
        await usingTheGridForm.getByRole('radio', { name: optionText }).check({force: true})
        await usingTheGridForm.getByRole('button').click()
    }


    /**
     * This method is used to submit the inline form with the given name, email and checkbox value
     * @param name This is the name to be entered in the name field
     * @param email This is the email address to be entered in the email field
     * @param rememberMe This is the checkbox value to be selected from the checkbox
     */
    async submitInlineFormWithNameEmailAndCheckbox(name: string, email:string, rememberMe: boolean){
        const inlineForm = this.page.locator('nb-card', { hasText: 'Inline form' })
        await inlineForm.getByRole('textbox', { name: 'Jane Doe' }).fill(name)
        await inlineForm.getByRole('textbox', { name: 'Email' }).fill(email)
        if(rememberMe){
            await inlineForm.getByRole('checkbox', { name: 'Remember me' }).check({force: true})
        }
        await inlineForm.getByRole('button').click()
    }
}