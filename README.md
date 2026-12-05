FoodTracker

FoodTracker is a web-based application designed to help users analyze the nutritional value of their meals. By simply uploading a photo of a dish or drink, the application uses an AI vision model to estimate key nutritional metrics, providing a quick and convenient way to track dietary intake.

Features

The core functionality of the application revolves around an image analysis feature. Users can upload a photo of their food via a file input. The application converts the image into a base64 string and sends it, along with a specifically crafted prompt, to an AI vision model. The model is instructed to return only a JSON object containing the estimated nutritional values, including calories, fat, carbohydrates, sugar, protein, and fiber.

The application features a clean and interactive user interface that displays the uploaded image alongside the analyzed nutritional data. A status indicator informs the user about the current state of the analysis, from the initial processing phase to completion or error handling.

The frontend logic is built using vanilla JavaScript and HTML. The visual styling was implemented using an imported CSS framework/stylesheet rather than being written from scratch. A significant architectural decision was to route the API requests through a serverless function hosted on Vercel. This approach ensures that sensitive API keys are not exposed in the client-side code, maintaining the security and integrity of the application.

Technical Challenges and Solutions

A major technical challenge was the integration of the API endpoint hosted on Vercel. Ensuring that the frontend correctly communicated with the serverless function, properly formatted the request payload for the AI vision model, and correctly parsed the JSON response required a deep understanding of asynchronous JavaScript and API architecture.

Another critical aspect of the project was security. Since the application relies on a paid API, protecting the API key was paramount. The decision to use a Vercel serverless function as a proxy between the frontend and the AI service was a direct response to this challenge, ensuring that the key remains securely stored on the server side and is never exposed to the user's browser.

Development Notes and Credits

This project was initially developed by following a YouTube tutorial, which provided a foundational understanding of how to structure the application and handle user input. While the core JavaScript logic was adapted from this tutorial, the implementation of the API integration and the secure routing of requests through Vercel were completed independently.

The CSS styling was imported and not written by the project author. AI tools were utilized as a learning companion and debugging partner throughout the development process. The AI provided assistance in debugging complex asynchronous errors and offered guidance on cybersecurity best practices, specifically regarding the secure handling and storage of API keys in a serverless environment.

The overall design of the application logic, the integration of the external API, and the secure architecture were executed by the project author. This project demonstrates a practical understanding of API security, serverless architecture, and the ability to learn and adapt new technologies from various sources.
