# frontend

The frontend of [IskPrinter](https://iskprinter.com)

## How to develop locally
1. Run the development script, which will
    * Build the image. This is overkill but results in the correct nginx config. To be refactored later.
    * Run it with the `./dist` directory mounted into the directory served by nginx
    * Initiate webpack continuous compilation
    ```
    npm start
    ```
