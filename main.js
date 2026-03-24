const { app, BrowserWindow } = require('electron')

function createWindow(){
    const win = new BrowserWindow({
        width: 800,
        height: 600,
    })

    setTimeout(() => {
        win.loadURL('http://localhost:4200/')
    }, 5000);
}

app.whenReady().then(createWindow)