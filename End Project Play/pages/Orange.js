class Orange
{
    constructor(page)
    {
        this.page=page;
        this.username="//input[@placeholder='Username']"
        this.password="//input[@placeholder='Password']";
        this.button="//button[@type='submit']"
        this.pim="//span[normalize-space()='PIM']"
        this.employeelist="//li[@class='oxd-topbar-body-nav-tab --visited']"
        this.employeename="//div[@class='oxd-autocomplete-text-input oxd-autocomplete-text-input--focus']//input[@placeholder='Type for hints...']"
        this.employeeId="//input[@class='oxd-input oxd-input--focus']"
        this.employee_Status="//div[contains(text(),'-- Select --')]"
        this.employee_StatusH="//div[contains(text(),'Freelance')]"
        this.include="//div[contains(text(),'Current Employees Only')]"
        this.supervisorname="//div[@class='oxd-autocomplete-text-input oxd-autocomplete-text-input--focus']//input[@placeholder='Type for hints...']"
        this.job="//body/div[@id='app']/div[@class='oxd-layout orangehrm-upgrade-layout']/div[@class='oxd-layout-container']/div[@class='oxd-layout-context']/div[@class='orangehrm-background-container']/div[@class='oxd-table-filter']/div[@class='oxd-table-filter-area']/form[@class='oxd-form']/div[@class='oxd-form-row']/div[@class='oxd-grid-4 orangehrm-full-width-grid']/div[6]/div[1]/div[2]/div[1]/div[1]"
        this.submit="//div[contains(text(),'Administration')]"
        this.search="//button[normalize-space()='Search']"
        this.linkedin="//a[@href='https://www.linkedin.com/company/orangehrm/mycompany/']//*[name()='svg']"
        this.facebook="//a[@href='https://www.facebook.com/OrangeHRM/']//*[name()='svg']";
        this.twitter="//a[@href='https://twitter.com/orangehrm?lang=en']//*[name()='svg']"
        this.forget="//p[@class='oxd-text oxd-text--p orangehrm-login-forgot-header']";
        this.admin="//a[@class='oxd-main-menu-item active']//span[1]"
        this.PIM="//span[@class='oxd-text oxd-text--span oxd-main-menu-item--name'][normalize-space()='PIM']"
        this.Leave="//span[@class='oxd-text oxd-text--span oxd-main-menu-item--name'][normalize-space()='Leave']";
        this.Time="//a[@class='oxd-main-menu-item active']//span[1]";
        this.Recruitment="//span[@class='oxd-text oxd-text--span oxd-main-menu-item--name'][normalize-space()='Recruitment']";
        this.Info="//span[normalize-space()='My Info']";
        this.Performance="//a[@class='oxd-main-menu-item active']//span[1]"
        this.Dashboard="//span[@class='oxd-text oxd-text--span oxd-main-menu-item--name'][normalize-space()='Dashboard']"
        this.Directory="//span[@class='oxd-text oxd-text--span oxd-main-menu-item--name'][normalize-space()='Directory']"
        this.Maintance="//span[normalize-space()='Maintenance']";
        this.claim="//span[@class='oxd-text oxd-text--span oxd-main-menu-item--name'][normalize-space()='Claim']"
        this.Buzz="//a[@class='oxd-main-menu-item active']";
        this.upgrade="//button[normalize-space()='Upgrade']"
        this.Logo="//img[@alt='client brand banner']";
        this.search="//input[@placeholder='Search']";
        this.about="//a[normalize-space()='About']";
        this.support="//a[normalize-space()='Support']";
        this.change="//a[normalize-space()='Change Password']";
        this.logout="//a[normalize-space()='Logout']";
        this.solutions="//a[@class='nav-link-hed'][normalize-space()='Solutions']"
        this.HRM="//a[@class='nav-link-hed'][normalize-space()='Why OrangeHRM']";
        this.resources="//a[@class='nav-link-hed'][normalize-space()='Resources']";
        this.company="//a[@class='nav-link-hed'][normalize-space()='Company']";
       this.pricing="//a[@class='nav-link-hed'][normalize-space()='Pricing']"
        this.book="//a[@class='btn btn-ohrm']";
        this.password1="//input[@name='password']";
        this.button1="//button[@type='submit']"
        this.pastemployee="//input[@placeholder='Type for hints...']"
        this.b="//button[@type='submit']"
        this.fullname="//input[@id='Form_getForm_Name']"
        this.phonenumber="//input[@id='Form_getForm_Contact']"
        this.email="//input[@id='Form_getForm_Email']"
        this.company="//input[@id='Form_getForm_CompanyName']"
        this.country="(//select[@id='Form_getForm_Country'])[1]"
        this.submit="//input[@id='Form_getForm_action_submitForm']"
        this.youtube="//img[@alt='youtube logo']";
        this.help="//i[@class='oxd-icon bi-question-lg']"
        this.footer="//a[normalize-space()='OrangeHRM, Inc']";
        this.sendmail="//label[normalize-space()='Sendmail']";
        this.reset="//button[normalize-space()='Reset']"
        this.checkbox="//span[@class='oxd-switch-input oxd-switch-input--active --label-right']";
        this.SMTP="//label[normalize-space()='SMTP']//span[@class='oxd-radio-input oxd-radio-input--active --label-right oxd-radio-input']"
        this.smptport="//input[@class='oxd-input oxd-input--focus']"
        this.TLS="//div[@class='oxd-form-row orangehrm-input-field-bottom-space']//span[@class='oxd-switch-input oxd-switch-input--active --label-right']"
        this.Secure_SMTP="//label[normalize-space()='SECURE SMTP']//span[@class='oxd-radio-input oxd-radio-input--active --label-right oxd-radio-input']"
        this.Mailsentbox="//input[@class='oxd-input oxd-input--focus']"
        this.Add="//i[@class='oxd-icon bi-plus oxd-button-icon']"   
    }
    get usernameField() {
         page.locator("//input[@placeholder='Username']");
      }
    
      get passwordField() {
        return page.locator("//input[@placeholder='Password']");
      }
    
      get loginButton() {
        return page.locator("//button[@type='submit']").withText('Login');
      }
    
     
    
      // Actions
      async visit() {
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
      }
    
      async login(username, password) {
        await this.usernameField.click();
        await this.usernameField.fill(username);
        await this.passwordField.click();
        await this.passwordField.fill(password);
        await this.loginButton.click();
      }
    
      // Assertions
      async assertLoginPageLoaded() {
        await this.usernameField.isVisible();
        await this.passwordField.isVisible();
        await this.loginButton.isVisible();
      }
      async assertSuccessfulLogin() {
        await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');  // Assuming the URL contains '/dashboard' after successful login
      }
    async purge()
    {
        await this.page.fill(this.pastemployee,'')
        await this.page.click(this.b);
    }
 
    async Login() {
        await this.page.fill(this.username,"Admin");
        await this.page.fill(this.password,"admin123");
        await this.page.click(this.button);
    }  
    async PIM1()
    {
        await this.page.click(this.pim);
        await this.page.click(this.employeelist);
        await this.page.fill(this.employeename,"Girish")
        await this.page.fill(this.employeeId,"123445")
        await this.page.click(this.employee_Status)
        await this.page.click(this.include)
        await this.page.fill(this.supervisorname,'Admin');
        await this.page.click(this.job);
        await this.page.click(this.submit);
        await this.page.click(this.search);
    }
    async Main()
    {
        await this.page.fill(this.password1,'admin');
        await this.page.click(this.button1);
    }
   
}
 
module.exports =Orange;



module.exports = Orange;
