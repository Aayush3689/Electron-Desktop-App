const {app, BrowserWindow} = require('electron');
const path = require('path');
const {format} = require('url');

let win;

// function to create a new window
function createWindow(){
    win = new BrowserWindow();

    win.loadURL(format({
        pathname: path.join(__dirname, 'index.html'),
        protocol: 'file',
        slashes: true
    }))

    win.on('closed', () => {
        win = null;
    })
}

// call the createWindow function after the initialisation of the app
app.on('ready', createWindow);

app.on('window-all-closed', () => {
    if(process.platform  !== 'darwin'){
        app.quit()
    }
})
