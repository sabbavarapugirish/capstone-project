import { test, expect} from '@playwright/test';
 
const var1 = require('../pages/Orange');
 
test("Login", async({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    const a1=new var1(page);
    await a1.Login();
}); 
test("Admin", async ({ page }) => {
    const a1=new var1(page);
    await a1.username.valueOf("Admin");
    await a1.password.valueOf("admin123");
    await a1.button.search();
    
  });
  test("Admin wrong username", async ({ page }) => {
    const a2=new var1(page);
    await a2.username.valueOf("abcd");
    await a2.password.valueOf("admin123");
    await a2.button.search();
    
  });
  test("Admin wrong password", async ({ page }) => {
    const a21=new var1(page);
    await a21.username.valueOf("Admin");
    await a21.password.valueOf("amin123");
    await a21.button.search();
    
  });
  test("Linkedin", async ({ page }) => {
    const a3=new var1(page);
    await a3.linkedin.search(); 
  });
  test("facebook", async ({ page }) => {
    const a4=new var1(page);
    await a4.facebook.search(); 
  });
  test("twitter", async ({ page }) => {
    const a5=new var1(page);
    await a5.twitter.search(); 
  });
  test("forget", async ({ page }) => {
    const a6=new var1(page);
    await a6.forget.search(); 
  });
  test("Adminpage", async ({ page }) => {
    const a7=new var1(page);
    await a7.admin.search(); 
  });
  test("PIM", async ({ page }) => {
    const a8=new var1(page);
    await a8.PIM.search(); 
  });
  test("Leave", async ({ page }) => {
    const a9=new var1(page);
    await a9.Leave.search(); 
  });
  test("Time", async ({ page }) => {
    const a10=new var1(page);
    await a10.Time.search(); 
  });
  test("Recruitment", async ({ page }) => {
    const a11=new var1(page);
    await a11.Recruitment.search(); 
  });
  test("Info", async ({ page }) => {
    const a12=new var1(page);
    await a12.Info.search(); 
  });
  test("Performance", async ({ page }) => {
    const a13=new var1(page);
    await a13.Performance.search(); 
  });
  test("Dashboard", async ({ page }) => {
    const a14=new var1(page);
    await a14.Dashboard.search(); 
  });
  test("Directory", async ({ page }) => {
    const a15=new var1(page);
    await a15.Directory.search(); 
  });
  test("Maintance", async ({ page }) => {
    const a16=new var1(page);
    await a16.Maintance.search(); 
  });
  test("claim", async ({ page }) => {
    const a17=new var1(page);
    await a17.claim.search(); 
  });
  test("Buzz", async ({ page }) => {
    const a18=new var1(page);
    await a18.Buzz.search(); 
  });
  test("upgrade", async ({ page }) => {
    const a19=new var1(page);
    await a19.upgrade.search(); 
  });
  test("Logo", async ({ page }) => {
    const a20=new var1(page);
    await a20.Logo.search(); 
  });
  test("search", async ({ page }) => {
    const a22=new var1(page);
    await a22.search.search(); 
  });
  test("about", async ({ page }) => {
    const a22=new var1(page);
    await a22.about.search(); 
  });
  test("support", async ({ page }) => {
    const a23=new var1(page);
    await a23.support.search(); 
  });
  test("change", async ({ page }) => {
    const a24=new var1(page);
    await a24.change.search(); 
  });
  test("logout", async ({ page }) => {
    const a25=new var1(page);
    await a25.logout.search(); 
  });
  test("solutions", async ({ page }) => {
    const a26=new var1(page);
    await a26.solutions.search(); 
  });
  test("HRM", async ({ page }) => {
    const a27=new var1(page);
    await a27.HRM.search(); 
  });
  test("resources", async ({ page }) => {
    const a28=new var1(page);
    await a28.resources.search(); 
  });
  test("company", async ({ page }) => {
    const a29=new var1(page);
    await a29.company.search(); 
  });
  test("pricing", async ({ page }) => {
    const a29=new var1(page);
    await a29.pricing.search(); 
  });
test("Maintenance1", async({page}) => {
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/maintenance/purgeEmployee");
  const hi=new var1(page);
  await hi.Main();
});
// test.only("purge", async({page}) => {
//   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/maintenance/purgeEmployee");
//   const h1=new var1(page);
//   await h1.purge();
// });
test("Book", async ({ page }) => {
  const a31=new var1(page);
  await a31.book.search(); 
});
test("fullname", async ({ page }) => {
  const a32=new var1(page);
  await a32.fullname.search(); 
});
test("phonenumber", async ({ page }) => {
  const a33=new var1(page);
  await a33.phonenumber.search(); 
});
test("email", async ({ page }) => {
  const a34=new var1(page);
  await a34.email.search(); 
});
test("submit", async ({ page }) => {
  const a35=new var1(page);
  await a35.submit.search(); 
});
test("country", async ({ page }) => {
  const a35=new var1(page);
  await a35.country.search(); 
});
test("youtube", async ({ page }) => {
  const a35=new var1(page);
  await a35.youtube.search(); 
});
test("help", async ({ page }) => {
  const a35=new var1(page);
  await a35.help.search(); 
});
test("footer", async ({ page }) => {
  const a35=new var1(page);
  await a35.footer.search(); 
});
test("sendmail", async ({ page }) => {
  const a35=new var1(page);
  await a35.sendmail.search(); 
});
test("reset", async ({ page }) => {
  const a35=new var1(page);
  await a35.reset.search(); 
});
test("checkbox", async ({ page }) => {
  const a35=new var1(page);
  await a35.checkbox.search(); 
});
test("SMTP", async ({ page }) => {
  const a35=new var1(page);
  await a35.SMTP.search(); 
});
test("smptport", async ({ page }) => {
  const a35=new var1(page);
  await a35.smptport.search(); 
});
test("TLS", async ({ page }) => {
  const a35=new var1(page);
  await a35.TLS.search(); 
});
test("Secure_SMTP", async ({ page }) => {
  const a35=new var1(page);
  await a35.Secure_SMTP.search(); 
});

test("Mailsentbox", async ({ page }) => {
  const a35=new var1(page);
  await a35.Mailsentbox.search(); 
});

test("Add", async ({ page }) => {
  const a35=new var1(page);
  await a35.Add.search(); 
});









