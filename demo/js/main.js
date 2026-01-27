import { decodeJwt, loadScript, exchangeForSessionToken } from "./utils.js";
import { initBtn, runBtn, disposeBtn, setStatus, updateButtons } from "./ui.js";

let CafFaceLivenessSdk;

// ============================================================================
// Configuration - Modify these values for your use case
// ============================================================================

const SDK_URL =
  "https://repo.combateafraude.com/javascript/release/caf-face-liveness/0.14.3/caf-face-liveness_0.14.3.umd.js";

// Authentication Token: A JWT signed with your client-secret.
// In production, this should be generated server-side and passed to the frontend.
// See: https://docs.caf.io/caf-sdk/authentication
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

// ============================================================================
// Event Handlers
// ============================================================================

async function handleInit() {
  try {
    setStatus("Exchanging for session token...");
    updateButtons(false, false, false);

    const sessionToken = await exchangeForSessionToken(AUTHENTICATION_TOKEN);

    setStatus("Initializing SDK...");

    await CafFaceLivenessSdk.init(
      sessionToken,
      SDK_INIT_PARAMS.personId,
      SDK_INIT_PARAMS.config,
      SDK_INIT_PARAMS.customization,
    );

    setStatus("SDK initialized successfully!");
    updateButtons(false, true, true);
  } catch (error) {
    setStatus(`Initialization failed: ${error.message}`);
    updateButtons(true, false, false);
    switch (error.name) {
      case "CafSdkInitError":
        console.error("SDK initialization error:", error.message);
        break;
      case "CafSdkSessionError":
        console.error("Session error:", error.message);
        break;
      case "CafUnknownError":
        console.error("Internal error:", error.message);
        break;
      default:
        console.error("Unexpected init error:", error.name, error.message);
    }
  }
}

async function handleRun() {
  try {
    setStatus("Running liveness detection...");
    updateButtons(false, false, false);

    const result = await CafFaceLivenessSdk.run();
    const decodedResult = decodeJwt(result);

    setStatus(`Liveness detection completed. isAlive: ${decodedResult.isAlive}, isMatch: ${decodedResult.isMatch}`);
    updateButtons(false, false, true);

    console.log("Liveness result:", decodedResult);
  } catch (error) {
    setStatus(`Liveness detection failed: ${error.message}`);
    switch (error.name) {
      case "CafCameraPermissionError":
        console.error("General camera permission error:", error.message);
        break;
      case "CafCameraPermissionDeniedError":
        console.error("Camera permission denied error:", error.message);
        break;
      case "CafCameraUnsupportedError":
        console.error("Camera not supported error:", error.message);
        break;
      case "CafSdkRunError":
        console.error("Error during SDK run:", error.message);
        break;
      case "CafSdkCanceledError":
        console.error("SDK cancellation error:", error.message);
        break;
      case "CafFaceLivenessError":
        console.error("Liveness error:", error.message);
        break;
      case "CafFaceAuthenticationError":
        console.error("Face authentication error:", error.message);
        break;
      case "CafUnsupportedError":
        console.error("Unsupported error:", error.message);
        break;
      case "CafDeviceMotionPermissionDeniedError":
        console.error("Device motion permission denied error:", error.message);
        break;
      case "CafUnknownError":
        console.error("Internal error:", error.message);
        break;
      default:
        console.error("Unexpected run error:", error.name, error.message);
    }

    CafFaceLivenessSdk.dispose(); // Dispose SDK on error
    updateButtons(true, false, false);
  }
}

function handleDispose() {
  try {
    CafFaceLivenessSdk.dispose();
    setStatus("SDK disposed successfully");
    updateButtons(true, false, false);
  } catch (error) {
    setStatus(`Dispose failed: ${error.message}`);
    console.error("Dispose error:", error);
  }
}

// ============================================================================
// Start Demo
// ============================================================================

async function startDemo() {
  updateButtons(false, false, false);

  loadScript(SDK_URL)
    .then(() => {
      CafFaceLivenessSdk = window["CafFaceLiveness"];
      setStatus("SDK is loaded and ready to be initialized");
      updateButtons(true, false, false); // Enable init button
    })
    .catch((error) => {
      console.error("Error loading CafFaceLiveness SDK script:", error);
      setStatus(`Error loading SDK: ${error.message}`);
    });

  initBtn.addEventListener("click", handleInit);
  runBtn.addEventListener("click", handleRun);
  disposeBtn.addEventListener("click", handleDispose);
}

startDemo();
