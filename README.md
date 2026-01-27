# Certta SDK Integration: Face Liveness & Face Authenticator

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Authentication](#authentication)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)

## Overview

This repository provides an example of integrating **Certta's** proprietary SDK for **Face Liveness Detection** and **Face Authentication** into a JavaScript application. It serves as a reference for developers looking to implement biometric verification functionalities using the advanced technologies offered by Certta.

## Features

- **Face Liveness Detection**: Verifies that a real person is present in front of the camera, preventing spoofing attacks with photos or videos.
- **Face Authentication**: Compares the captured face against a registered identity for user verification.

## Prerequisites

Before getting started, ensure you have the following:

- **Mobile Key**: Access credentials (`client-id` and `client-secret`) obtained from the [Trust Platform](https://trust.caf.io) under **Settings** → **API configurations (Mobile Keys tab)**.
- **Person ID**: A unique identifier for the user being verified (required for face authentication).
- **Local Web Server**: To run and test the application. You can use a tool like `serve` to create a local server.

## Authentication

The SDK requires a **Mobile Token** (Session Token) for initialization. This token is obtained by generating a JWT signed with your `client-secret` and exchanging it via the `/session-tokens` endpoint.

For the complete authentication flow and security best practices, see the [SDK Authentication documentation](https://docs.caf.io/caf-sdk/authentication).

## Installation

1. **Clone the Repository**

   ```bash
   git clone https://github.com/combateafraude/certta-web-liveness-hub-demo.git
   cd certta-web-liveness-hub-demo
   ```

2. **Open the Project** in your preferred IDE.

3. **Run the project on a local web server**

   A local web server is necessary to run an ES module HTML file. For example, using the `serve` package:

   ```bash
   npx serve demo
   ```

   Or using Python:

   ```bash
   cd demo && python3 -m http.server 8080
   ```

## Configuration

1. **Add SDK Credentials**

   In the `demo/js/main.js` file, locate the configuration section:

   ```javascript
   const AUTHENTICATION_TOKEN = "your-authentication-token-here";

   const SDK_INIT_PARAMS = {
     personId: "user-person-id-here",
     config: {
       htmlContainerId: "your-container-id",
       performFaceAuthentication: false,
     },
     customization: {
       startButton: {
         label: "Start Face Scan",
         backgroundColor: "#154EF7",
         color: "#ffffff",
       },
     },
   };
   ```

   - Replace `"your-authentication-token-here"` with your **Authentication Token** (JWT signed with your `client-secret`). See the [SDK Authentication documentation](https://docs.caf.io/caf-sdk/authentication) for details.
   - Replace `"user-person-id-here"` with the unique identifier for the user being verified.
   - Set `performFaceAuthentication` to `true` if you want to enable face authentication against a registered identity.

   > ⚠️ **Important**: This demo includes a simplified token exchange for demonstration purposes. In production, always generate tokens server-side. See [Authentication Best Practices](https://docs.caf.io/caf-sdk/authentication#best-practices-for-token-based-authentication).

2. **SDK Customization**

   You can customize the SDK appearance by modifying the `customization` object. Available options include:

   - `startButton.label`: Text displayed on the start button.
   - `startButton.backgroundColor`: Background color of the start button.
   - `startButton.color`: Text color of the start button.

## Usage

1. **Run the Application**

   Start your local web server and open the demo in your browser.

2. **Initialize the SDK**

   Click the **"Initialize SDK"** button to load and initialize the SDK.

3. **Run Liveness Detection**

   Click the **"Run"** button to start the face liveness detection process. Allow camera access when prompted.

4. **View Results**

   The application will display status messages and log the liveness detection results to the browser console.

5. **Dispose the SDK**

   Click the **"Dispose SDK"** button to clean up SDK resources when finished.

## Project Structure

```
certta-web-liveness-hub-demo/
├── demo/
│   ├── index.html          # User interface layout
│   └── js/
│       ├── main.js         # Main file managing SDK integration
│       ├── ui.js           # UI helper functions
│       └── utils.js        # Utility functions (JWT decode, script loading)
└── README.md
```

- **index.html**: User interface layout that displays the SDK container and control buttons.
- **main.js**: Main file managing the integration of the SDK, including initialization, execution, and error handling.
- **ui.js**: Helper functions for managing UI state and status messages.
- **utils.js**: Utility functions for JWT decoding, dynamic script loading, and exchanging Authentication JWT for Session Token.

## Error Handling

The demo includes comprehensive error handling for common SDK errors:

| Error Type | Description |
|------------|-------------|
| `CafSdkInitError` | SDK initialization failed |
| `CafSdkSessionError` | Session token is invalid or expired |
| `CafCameraPermissionDeniedError` | User denied camera access |
| `CafCameraUnsupportedError` | Camera is not supported on this device |
| `CafFaceLivenessError` | Liveness detection failed |
| `CafFaceAuthenticationError` | Face authentication failed |

---

_This project is a reference integration of Certta's proprietary SDK for Face Liveness Detection. All rights to the SDK belong to Certta._