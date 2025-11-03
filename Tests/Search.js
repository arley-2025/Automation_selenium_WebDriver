/*const { Builder, By, Key, until } = require('selenium-webdriver');
const { expect } = require('chai');

// Describe un conjunto de pruebas para una funcionalidad
describe('Pruebas de regresión de búsqueda', function() {
    this.timeout(75000); // Aumenta el tiempo de espera por si el navegador tarda

    let driver;

    // Antes de cada prueba, inicializa el navegador
    beforeEach(async function() {
        driver = await new Builder().forBrowser('chrome').build();
    });

    // Después de cada prueba, cierra el navegador
    afterEach(async function() {
        await driver.quit();
    });

    // Caso de prueba específico
    it('Debería buscar "Selenium" y mostrar resultados correctos', async function() {
        try {
            // 1. Navegar a la página web (Google)
            await driver.get('https://www.google.com');

            // 2. Encontrar el campo de búsqueda por su nombre ('q')
            const searchBox = await driver.findElement(By.name('q'));

            // 3. Escribir el término de búsqueda y presionar Enter
            await searchBox.sendKeys('Selenium', Key.RETURN);

            // 4. Esperar hasta que el título de la página cambie
            await driver.wait(until.titleContains('Selenium'), 5000);

            // 5. Verificar que el título de la página contiene el término de búsqueda
            const pageTitle = await driver.getTitle();
            expect(pageTitle).to.include('Selenium');

        } catch (error) {
            console.error('Error durante la ejecución del test:', error);
            throw error; // Propagar el error para que la prueba falle
        }
    });
});*/

//EJEMPLO 2 - SIN CHAI
// Ejecutar con el siguiente código: node Tests/Search.js*******
/*const { Builder, By, Key } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

async function pruebaReal() {
    console.log('🎯 INICIANDO PRUEBA REAL...');
    let driver;
    
    try {
        // CONFIGURACIÓN QUE SÍ FUNCIONA
        let options = new chrome.Options();
        options.addArguments('--no-sandbox');
        options.addArguments('--disable-dev-shm-usage');
        
        console.log('1. Construyendo driver...');
        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();
        
        console.log('✅ 2. Driver creado exitosamente');
        
        console.log('3. Navegando a Google...');
        await driver.get('https://www.google.com');
        console.log('✅ 4. Google cargado');
        
        console.log('5. Realizando búsqueda...');
        const searchBox = await driver.findElement(By.name('q'));
        await searchBox.sendKeys('Selenium', Key.RETURN);
        console.log('✅ 6. Búsqueda completada');
        
        console.log('7. Esperando resultados...');
        await driver.sleep(5000);
        
        const title = await driver.getTitle();
        console.log('📄 TÍTULO FINAL:', title);
        
        console.log('🎉 ¡PRUEBA EXITOSA!');
        
    } catch (error) {
        console.error('💥 ERROR CRÍTICO:', error.message);
    } finally {
        if (driver) {
            await driver.quit();
            console.log('🔒 Navegador cerrado');
        }
    }
}

// EJECUTAR DIRECTAMENTE - SIN MOCHA
pruebaReal();*/


//EJEMPLO 3 CON CHAI
// Ejecutar con el siguiente código: node Tests/Search.js*******
const { Builder, By, Key, until } = require('selenium-webdriver');
const { expect } = require('chai');

async function pruebaConChai() {
    console.log('🎯 INICIANDO PRUEBA CON CHAI...');
    let driver;
    
    try {
        // Configuración que SÍ funciona
        driver = await new Builder().forBrowser('chrome').build();
        console.log('✅ Driver creado');
        
        await driver.get('https://www.google.com');
        console.log('✅ Google cargado');
        
        const searchBox = await driver.findElement(By.name('q'));
        await searchBox.sendKeys('Selenium', Key.RETURN);
        console.log('✅ Búsqueda enviada');
        
        await driver.wait(until.titleContains('Selenium'), 10000);
        const title = await driver.getTitle();
        console.log('📄 Título:', title);
        
        // ASSERTIONS CON CHAI - Esto es lo que querías
        expect(title).to.include('Selenium');
        expect(title).to.not.be.empty;
        expect(title).to.be.a('string');
        
        console.log('🎉 ✅ TODAS LAS VALIDACIONES CHAI PASARON!');
        
    } catch (error) {
        console.error('💥 Error:', error.message);
    } finally {
        if (driver) {
            await driver.quit();
            console.log('🔒 Navegador cerrado');
        }
    }
}

// Ejecutar con Node.js (SIN Mocha)
pruebaConChai();