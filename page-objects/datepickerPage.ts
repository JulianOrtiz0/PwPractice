import { Page, expect } from "@playwright/test";
import { HelperBase } from "./helperBase";

export class DatepickerPage extends HelperBase{

    constructor(page: Page) {
        super(page)

    }
    /**
     * This method is used to select a date from the common date picker
     * @param numberOfDaysFromToday This is the number of days from today to select the date
     */
    async selectCommonDatePickerDateFromToday(numberOfDaysFromToday: number){
        const datePickerInput = await this.page.getByPlaceholder('Form Picker')
        await datePickerInput.click()
        const dateToAssert = await this.selectDateInTheCalendar(numberOfDaysFromToday)
        
        await expect(datePickerInput).toHaveValue(dateToAssert)
  
    }
    /**
     * This method is used to select a date from the common date picker
     * @param numberOfDaysFromToday This is the number of days from today to select the date
     * @returns This method returns the date to be asserted
     */
    private async selectDateInTheCalendar(numberOfDaysFromToday: number){
        let date= new Date()
        date.setDate(date.getDate() + numberOfDaysFromToday)

        const expectedDate= date.getDate().toString()
        const expectedMonthShort = date.toLocaleString('en-US', {month: 'short'})
        const expectedMonthLong = date.toLocaleString('en-US', {month: 'long'})
        const expectedYear = date.getFullYear().toString()
        const dateToAssert = `${expectedMonthShort} ${expectedDate}, ${expectedYear}`

        let calendarMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent()
        const expectedMonthAndYear = `${expectedMonthLong} ${expectedYear}`

        while(!calendarMonthAndYear.includes(expectedMonthAndYear)){
            await this.page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"]').click()
            calendarMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent()
        }
        await this.page.locator('.day-cell.ng-star-inserted').getByText(expectedDate, {exact: true}).click()
        return dateToAssert
    }

    /**
     * This method is used to select a range of dates from the common date picker
     * @param startDate This is the start date to select the range
     * @param endDate This is the end date to select the range
     */
    async selectDatepickerWithRangeFromToday(startDate: number, endDate: number){
        const calendarInputField = this.page.getByPlaceholder('Range Picker')
        await calendarInputField.click()
        const startDateToAssert = await this.selectDateInTheCalendar(startDate)
        const endDateToAssert = await this.selectDateInTheCalendar(endDate)
        const expectedDateRange = `${startDateToAssert} - ${endDateToAssert}`
        await expect(calendarInputField).toHaveValue(expectedDateRange)
    }
}