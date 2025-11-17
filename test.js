const { Builder, By, Key } = require('selenium-webdriver');
let driver = new Builder().forBrowser('chrome').build();

async function test() {
    await driver.get('https://demo.evershop.io');
    await driver.manage().window().maximize();

    //signup process
    await driver.findElement(By.xpath("//a[@href='https://demo.evershop.io/account/login']")).click();
    await driver.findElement(By.xpath("//a[text()='Create an account']")).click();
    await driver.findElement(By.xpath("//input[@placeholder='Full Name']")).sendKeys("SK Rakin");
    await driver.findElement(By.xpath("//input[@placeholder='Email']")).sendKeys("sheikhrakin.cse@gmail.com");
    await driver.findElement(By.xpath("//input[@placeholder='Password']")).sendKeys("123456");
    await driver.findElement(By.xpath("//button[@type='submit']")).click();
    await driver.sleep(2000);

    //login process
    await driver.findElement(By.xpath("//a[@href='https://demo.evershop.io/account/login']")).click();
    await driver.findElement(By.xpath("//input[@placeholder='Email']")).sendKeys("sheikhrakin.cse@gmail.com");
    await driver.findElement(By.xpath("//input[@placeholder='Password']")).sendKeys("123456");
    await driver.findElement(By.xpath("//button[@type='submit']")).click();
    await driver.sleep(2000);

    //searching for a product
    await driver.findElement(By.xpath("//a[@class='search-icon']")).click();
    await driver.findElement(By.xpath("//input[@placeholder='Search']")).sendKeys("Nike" + Key.ENTER);
    await driver.findElement(By.xpath("//a[contains(@href,'-151')]")).click();
    await driver.sleep(2000);

    //print Product title
    let text = await driver.findElement(By.xpath("//h1[@class='product-single-name']"));
    let myProduct = await text.getText();
    console.log("Product Name: " + myProduct);

    //print price
    let Price = await driver.findElement(By.xpath("//span[@class='sale-price']"));
    let myProductP = await Price.getText();
    console.log("Product price : " + myProductP);

    //add to cart 
    await driver.findElement(By.xpath("//a[text()='L']")).click();
    await driver.sleep(2000);
    await driver.findElement(By.xpath("//a[text()='White']")).click();
    await driver.findElement(By.xpath("//input[@placeholder='Qty']")).sendKeys(Key.BACK_SPACE + "2");
    await driver.sleep(2000);
    await driver.findElement(By.xpath("//button[@class='button primary outline']")).click();
    await driver.sleep(2000);

    //view cart & checkout
    await driver.findElement(By.xpath("//a[@class='add-cart-popup-button']")).click();
    await driver.sleep(2000);
    await driver.findElement(By.xpath("(//button[@class='flex justify-center items-center'])[4]")).click();
    await driver.findElement(By.xpath("//a[@class='button primary']")).click();
    await driver.sleep(2000);

    //shipping address & payment
    await driver.findElement(By.xpath("//input[@placeholder='Full name']")).sendKeys("SK Rakin");
    await driver.findElement(By.xpath("//input[@placeholder='Telephone']")).sendKeys("01758532883");
    await driver.findElement(By.xpath("//input[@placeholder='Address']")).sendKeys("Texas, USA");
    await driver.findElement(By.xpath("//input[@placeholder='City']")).sendKeys("Texas");

    await driver.findElement(By.xpath("//select[@placeholder='Country']")).click();
    await driver.findElement(By.xpath("//option[@value='US']")).click();
    await driver.findElement(By.xpath("//select[@placeholder='Province']")).click();
    await driver.findElement(By.xpath("//option[@value='US-TX']")).click();
    await driver.findElement(By.xpath("//input[@placeholder='Postcode']")).sendKeys("9280");
    await driver.sleep(2000);
    await driver.findElement(By.xpath("(//span[@class='radio-unchecked'])[2]")).click();
    await driver.findElement(By.xpath("//span[text()='Continue to payment']")).click();
    await driver.sleep(2000);
    await driver.findElement(By.xpath("(//div[@class='flex justify-start items-center gap-4'])[1]//a")).click();
    await driver.sleep(2000);
    await driver.findElement(By.xpath("(//button[@class='button primary'])[2]")).click();
    await driver.sleep(5000);

    await driver.quit();
}

test();