const { Builder, By, Key } = require('selenium-webdriver');
let driver = new Builder().forBrowser('chrome').build();
async function test() {
    await driver.get('https://www.amazon.com/');
    await driver.manage().window().maximize();

    await driver.findElement(By.xpath("//button[@type='submit']")).click();
    await driver.findElement(By.xpath("//span[@class='nav-line-2 ']")).click();
    await driver.findElement(By.xpath("//input[@id='ap_email_login']")).sendKeys("sheikhrakin.cse@gmail.com");
    await driver.findElement(By.xpath("//input[@class='a-button-input']")).click();
    await driver.findElement(By.xpath("//input[@id='ap_password']")).sendKeys("123456");
    await driver.findElement(By.xpath("//input[@id='signInSubmit']")).click();

    // await driver.findElement(By.xpath("//input[@id='twotabsearchtextbox']")).sendKeys("laptop core i7");
    // await driver.findElement(By.xpath("//input[@id='nav-search-submit-button']")).click();
    await driver.findElement(By.xpath("//input[@id='twotabsearchtextbox']")).sendKeys("laptop core i7" + Key.ENTER);
    await driver.findElement(By.xpath("//div[@data-cy='title-recipe']")).click();
    await driver.sleep(2000);
    //await driver.quit();
}

test();