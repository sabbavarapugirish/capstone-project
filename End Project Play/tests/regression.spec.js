import { test, expect } from '@playwright/test';

// Base URL and links to be tested
const baseURL = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
const linksToTest = [
    "https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList",
    "https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList",
    "https://opensource-demo.orangehrmlive.com/web/index.php/leave/applyLeave",
    "https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewMyLeaveList",
    "https://opensource-demo.orangehrmlive.com/web/index.php/leave/addLeaveEntitlement",
    "https://opensource-demo.orangehrmlive.com/web/index.php/leave/assignLeave",
    "https://opensource-demo.orangehrmlive.com/web/index.php/time/viewEmployeeTimesheet",
    "https://opensource-demo.orangehrmlive.com/web/index.php/attendance/viewMyAttendanceRecord",
    "https://opensource-demo.orangehrmlive.com/web/index.php/time/displayProjectReportCriteria",
    "https://opensource-demo.orangehrmlive.com/web/index.php/time/viewCustomers",
    "https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates",
    "https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewJobVacancy",
    "https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/7",
    "https://opensource-demo.orangehrmlive.com/web/index.php/performance/searchEvaluatePerformanceReview",
    "https://opensource-demo.orangehrmlive.com/web/index.php/performance/viewMyPerformanceTrackerList",
    "https://opensource-demo.orangehrmlive.com/web/index.php/performance/viewEmployeePerformanceTrackerList",
    "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index",
    "https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory",
    "https://opensource-demo.orangehrmlive.com/web/index.php/maintenance/purgeEmployee",
    "https://opensource-demo.orangehrmlive.com/web/index.php/claim/viewAssignClaim",
    "https://opensource-demo.orangehrmlive.com/web/index.php/buzz/viewBuzz",
    "https://opensource-demo.orangehrmlive.com/web/index.php/admin/listMailConfiguration",
    "https://opensource-demo.orangehrmlive.com/web/index.php/admin/addTheme",
    "https://opensource-demo.orangehrmlive.com/web/index.php/admin/nationality",
    "https://opensource-demo.orangehrmlive.com/web/index.php/claim/viewEvents",
    "https://opensource-demo.orangehrmlive.com/web/index.php/claim/viewExpense",
    "https://opensource-demo.orangehrmlive.com/web/index.php/claim/submitClaim",
    "https://opensource-demo.orangehrmlive.com/web/index.php/claim/viewClaim",
    "https://opensource-demo.orangehrmlive.com/web/index.php/claim/assignClaim",
    "https://opensource-demo.orangehrmlive.com/web/index.php/help/support",
    "https://opensource-demo.orangehrmlive.com/web/index.php/pim/updatePassword",
    "https://orangehrm.com/open-source/upgrade-to-advanced",
    "https://orangehrm.com/open-source/upgrade-to-advanced#demo-submit"
];

test.describe('Regression Testing of OrangeHRM Links', () => {
    test('Test All Links', async ({ page }) => {
        // Step 1: Log in to the application
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        await page.fill("//input[@placeholder='Username']", 'Admin');
        await page.fill("//input[@placeholder='Password']", 'admin123');
        await page.click("//button[@type='submit']");
        await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index'); // Validate successful login

        // Step 2: Test all links
        for (const link of linksToTest) {
            console.log(`Navigating to: ${link}`);
            await page.goto(link); // Navigate to the link
            await expect(page).toHaveURL(link); // Verify the URL
        }
    });
});
