# About the Project

## 💡 Inspiration
With the rapid shift to online education and remote hiring, the integrity of assessments became a massive global challenge. Traditional proctoring solutions were either too expensive, required invasive software installations, or compromised student privacy by streaming video to third-party servers. 

We wanted to build a solution that struck the perfect balance: **military-grade exam security** combined with **absolute privacy**. The goal was to create an "AI Proctor" that lives entirely inside the browser, detecting cheating attempts in real-time without a single frame of video ever leaving the user's device. We were inspired to democratize secure testing, making it accessible to anyone with a webcam and a browser.

## 🤖 What it does
**Enhanced Anti-Cheat Platform** is a web-based automated proctoring system that uses advanced computer vision to monitor test-takers. It essentially turns a standard webcam into an intelligent observer.

*   **Multi-Object Detection:** It doesn't just look for faces. It actively scans for prohibited items like **mobile phones, books, laptops, and tablets** in the frame.
*   **Behavioral Analysis:** It tracks head pose and gaze orientation to detect if a user is constantly looking away from the screen or at notes.
*   **Impersonation Defense:** It counts the number of people in the frame to prevent unauthorized helpers or substitution.
*   **Privacy-First Logging:** When a violation is detected (e.g., "Cell Phone Detected"), it logs the specific timestamp and severity level locally, notifying the automated system without exposing the user's raw video feed.

## 🛠️ How we built it
We built the application using a modern, scalable tech stack focused on performance:

*   **Frontend Framework:** We used **Next.js** and **React** for a responsive, fast-loading user interface.
*   **AI & Machine Learning:**
    *   **MediaPipe Face Mesh:** Utilized for high-fidelity face tracking and orientation estimation. It provides 468 3D face landmarks for precise gaze analysis.
    *   **TensorFlow.js & COCO-SSD:** We integrated the COCO-SSD object detection model directly into the browser. This allows the app to recognize 90+ classes of objects (filtered specifically for cheating materials like phones and books).
*   **State Management:** **Redux Toolkit** was used to manage the complex application state, including real-time alerts, detection logs, and user settings.
*   **Styling:** Custom CSS and responsive design principles ensure it works on various screen sizes.
*   **Authentication:** NextAuth.js handles the secure login flow.

## 💻 Built With
Here is the complete list of frameworks, libraries, and tools used to build this project:

*   **Languages**:
    *   TypeScript (Type safety & logic)
    *   JavaScript (ES6+)
    *   HTML5 & CSS3 (Layout & Styling)
    *   Sass (SCSS) (Advanced Styling)

*   **Frameworks & Libraries**:
    *   **[Next.js](https://nextjs.org/)**: The React Framework for the web (Frontend & API Routes)
    *   **[React](https://react.dev/)**: For building the interactive user interface
    *   **[Redux Toolkit](https://redux-toolkit.js.org/)**: For robust global state management
    *   **[NextAuth.js](https://next-auth.js.org/)**: For secure authentication

*   **AI & Machine Learning**:
    *   **[TensorFlow.js](https://www.tensorflow.org/js)**: Machine Learning in the browser
    *   **[MediaPipe Face Mesh](https://google.github.io/mediapipe/solutions/face_mesh.html)**: High-fidelity face tracking
    *   **[COCO-SSD](https://github.com/tensorflow/tfjs-models/tree/master/coco-ssd)**: Object detection model

*   **Tools & Utilities**:
    *   **npm**: Package management
    *   **GitHub**: Version control
    *   **VS Code**: Development environment
    *   **React Webcam**: Camera feed handling
    *   **Axios**: API requests

## 🧩 Challenges we ran into
*   **Performance vs. Accuracy:** Running two heavy AI models (Face Mesh + COCO-SSD) simultaneously in the browser caused significant lag initially. We had to optimize the detection intervals (e.g., running object detection at 2Hz instead of every frame) to maintain a smooth 30FPS UI.
*   **False Positives:** The object detection model would sometimes confuse a hand with a phone or a notebook with a laptop. We implemented a **confidence threshold tuning** mechanism and a "suspicious object" filter to reduce noise.
*   **React Rerenders:** Managing real-time detection streams caused excessive re-renders in React. We solved this by using refs for video handling and optimizing state updates to only trigger when actual violations occurred.
*   **Privacy Constraints:** Ensuring all processing happened on the main thread without blocking the UI while keeping data local was a complex architectural challenge.

## 🏆 Accomplishments that we're proud of
*   **Zero-Server Latency:** Because all AI runs on the client, the alert system is near-instantaneous. There is no round-trip delay to a server.
*   **100% Privacy Compliance:** We successfully built a proctoring tool that is GDPR-friendly by design. No video data storage means no data liability.
*   **Robust Object Detection:** We are particularly proud of the **Mobile Phone and Book detection**, which are features often missing from standard browser-based proctoring tools.
*   **Sleek UI/UX:** We transformed a complex technical tool into a user-friendly dashboard that non-technical administrators can understand at a glance.

## 🧠 What we learned
*   **Edge AI Capabilities:** We learned just how powerful modern browsers have become. Running complex neural networks in JavaScript is viable for production use cases.
*   **User Psychology:** We learned that the *presence* of an active detection system (with bounding boxes shown to the user) is a powerful deterrent in itself, often more effective than the actual penalties.
*   **Optimization Techniques:** We gained deep insights into `requestAnimationFrame`, web workers, and React performance profiling to keep the app buttery smooth under heavy computational load.

## 🚀 What's next for Anti-Cheat
*   **Audio Analysis:** Integrating Web Audio API to detect whispering or speech patterns during exams.
*   **Eye Tracking:** Moving from head orientation to precise pupil tracking for even higher accuracy.
*   **Screen Sharing Analysis:** Adding duplicate screen detection to prevent users from sharing questions with friends.
*   **LMS Integration:** Building plugins for Canvas, Moodle, and Blackboard to make adoption seamless for universities.
*   **Offline Mode:** Optimizing the models further to allow the system to work even with intermittent internet connectivity (PWA support).
