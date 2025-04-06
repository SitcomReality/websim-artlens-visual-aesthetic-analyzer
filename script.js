const termInput = document.getElementById('term-input');
const analyzeTextButton = document.getElementById('analyze-text-button');
const imageUploadInput = document.getElementById('image-upload');
const loadingDiv = document.getElementById('loading');
const resultsContainer = document.getElementById('results-container');
const analysisOutput = document.getElementById('analysis-output');
const errorMessageDiv = document.getElementById('error-message');
const imagePreviewContainer = document.getElementById('image-preview-container');
const imagePreview = document.getElementById('image-preview');

let currentAnalysisType = null; // 'text' or 'image'

// --- Helper Functions ---
function showLoading(analysisType) {
    currentAnalysisType = analysisType;
    loadingDiv.classList.remove('hidden');
    resultsContainer.classList.add('hidden');
    errorMessageDiv.classList.add('hidden');
    imagePreviewContainer.classList.add('hidden'); // Hide preview during loading
    analysisOutput.textContent = ''; // Clear previous results
}

function showResults(content) {
    loadingDiv.classList.add('hidden');
    resultsContainer.classList.remove('hidden');
    analysisOutput.textContent = content; // Use textContent to prevent HTML injection
    errorMessageDiv.classList.add('hidden');

    if (currentAnalysisType === 'image' && imagePreview.src && imagePreview.src !== '#') {
         imagePreviewContainer.classList.remove('hidden');
    } else {
         imagePreviewContainer.classList.add('hidden');
    }
}

function showError() {
    loadingDiv.classList.add('hidden');
    resultsContainer.classList.add('hidden');
    errorMessageDiv.classList.remove('hidden');
    imagePreviewContainer.classList.add('hidden');
}

function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// --- AI Analysis Function ---
async function analyzeContent(type, content) {
    showLoading(type);
    try {
        let userMessageContent;
        let systemPrompt = "You are ArtLens, an AI assistant specializing in visual arts, design, and aesthetics. Analyze the provided input (text description or image) and provide a concise, informative summary of associated visual concepts, styles, techniques, and relevant artists or movements. Focus on clarity and accuracy. Avoid overly technical jargon unless essential. Present the information in a structured way, perhaps using bullet points for key concepts.";

        if (type === 'text') {
            userMessageContent = [{ type: "text", text: `Analyze the aesthetic and visual concepts related to: ${content}` }];
        } else if (type === 'image') {
             if (!content) throw new Error("No image data provided.");
             userMessageContent = [
                { type: "text", text: "Analyze the visual style, aesthetic qualities, potential influences, and dominant elements of this image." },
                { type: "image_url", image_url: { url: content } }, // content is the data URL
            ];
        } else {
            throw new Error("Invalid analysis type");
        }


        const completion = await websim.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userMessageContent }
            ],
        });

        showResults(completion.content);

    } catch (error) {
        console.error(`Error during ${type} analysis:`, error);
        showError();
    }
}

// --- Event Listeners ---
analyzeTextButton.addEventListener('click', () => {
    const term = termInput.value.trim();
    if (term) {
        analyzeContent('text', term);
    } else {
        alert("Please enter a term to analyze.");
    }
});

termInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        analyzeTextButton.click();
    }
});


imageUploadInput.addEventListener('change', async (event) => {
    const file = event.target.files[0];
    if (file) {
        try {
            // Display image preview immediately
            const imageDataUrl = await readFileAsDataURL(file);
            imagePreview.src = imageDataUrl;
            imagePreviewContainer.classList.remove('hidden'); // Show preview container

            // Then start analysis
            analyzeContent('image', imageDataUrl);
        } catch (error) {
            console.error('Error reading file:', error);
            showError(); // Show error if reading fails
            imagePreview.src = '#'; // Clear preview on error
            imagePreviewContainer.classList.add('hidden');
        } finally {
             // Reset the file input to allow uploading the same file again
             event.target.value = null;
        }
    }
});
``````index.html
<!DOCTYPE html>
<html>
<head>
  <title>ArtLens: Visual Aesthetic Analyzer</title>
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
</head>
<body>
  <div id="app">
    <h1><i class="fas fa-palette"></i> ArtLens</h1>
    <p>Enter a term or upload an image to explore related visual and aesthetic concepts.</p>

    <div class="input-container">
      <input type="text" id="term-input" placeholder="E.g., 'Bauhaus', 'Impressionism', 'Minimalist Design'">
      <button id="analyze-text-button">Analyze Text</button>
      <label for="image-upload" class="upload-button">
        <i class="fas fa-upload"></i> Upload Image
        <input type="file" id="image-upload" accept="image/*">
      </label>
    </div>

    <div id="loading" class="hidden">
      <div class="spinner"></div>
      <p>Analyzing...</p>
    </div>

    <div id="results-container" class="hidden">
      <h2>Analysis Results:</h2>
      <div id="image-preview-container" class="hidden">
          <h3>Uploaded Image:</h3>
          <img id="image-preview" src="#" alt="Uploaded Image">
      </div>
      <div id="analysis-output"></div>
    </div>

    <div id="error-message" class="hidden">
      <p>Sorry, an error occurred during analysis. Please try again.</p>
    </div>
  </div>

  <script type="importmap">
    {
      "imports": {
        "react": "https://cdn.jsdelivr.net/npm/react@18/umd/react.development.js",
        "react-dom/client": "https://cdn.jsdelivr.net/npm/react-dom@18/umd/react-dom.development.js"
      }
    }
  </script>
  <script type="module" src="script.js"></script>
</body>
</html>

// Ensure websim is available globally or imported correctly if needed
// Assuming websim is globally available as per documentation context

const termInput = document.getElementById('term-input');
const analyzeTextButton = document.getElementById('analyze-text-button');
const imageUploadInput = document.getElementById('image-upload');
const loadingDiv = document.getElementById('loading');
const resultsContainer = document.getElementById('results-container');
const analysisOutput = document.getElementById('analysis-output');
const errorMessageDiv = document.getElementById('error-message');
const imagePreviewContainer = document.getElementById('image-preview-container');
const imagePreview = document.getElementById('image-preview');

let currentAnalysisType = null; // 'text' or 'image'

// --- Helper Functions ---
function showLoading(analysisType) {
    currentAnalysisType = analysisType;
    loadingDiv.classList.remove('hidden');
    resultsContainer.classList.add('hidden');
    errorMessageDiv.classList.add('hidden');
    // Keep image preview visible if it's an image analysis and preview exists
    if (!(analysisType === 'image' && imagePreview.src && imagePreview.src !== '#')) {
        imagePreviewContainer.classList.add('hidden');
    }
    analysisOutput.textContent = ''; // Clear previous results text
}

function showResults(content) {
    loadingDiv.classList.add('hidden');
    resultsContainer.classList.remove('hidden');
    analysisOutput.textContent = content; // Use textContent to prevent HTML injection
    errorMessageDiv.classList.add('hidden');

    // Ensure preview container is visible for image results if preview exists
    if (currentAnalysisType === 'image' && imagePreview.src && imagePreview.src !== '#') {
         imagePreviewContainer.classList.remove('hidden');
    } else {
         imagePreviewContainer.classList.add('hidden'); // Hide if it was text analysis
    }
}

function showError() {
    loadingDiv.classList.add('hidden');
    resultsContainer.classList.add('hidden');
    errorMessageDiv.classList.remove('hidden');
    // Optionally hide the image preview on error too, or leave it?
    // imagePreviewContainer.classList.add('hidden');
}

function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// --- AI Analysis Function ---
async function analyzeContent(type, content) {
    showLoading(type); // Pass type to showLoading
    try {
        let userMessageContent;
        let systemPrompt = "You are ArtLens, an AI assistant specializing in visual arts, design, and aesthetics. Analyze the provided input (text description or image) and provide a concise, informative summary of associated visual concepts, styles, techniques, and relevant artists or movements. Focus on clarity and accuracy. Avoid overly technical jargon unless essential. Present the information in a structured way, perhaps using bullet points for key concepts.";

        if (type === 'text') {
            if (!content || typeof content !== 'string' || content.trim() === '') {
                throw new Error("Invalid text input provided.");
            }
            userMessageContent = [{ type: "text", text: `Analyze the aesthetic and visual concepts related to: ${content}` }];
        } else if (type === 'image') {
             if (!content || typeof content !== 'string' || !content.startsWith('data:image')) {
                 throw new Error("Invalid image data provided.");
             }
             userMessageContent = [
                { type: "text", text: "Analyze the visual style, aesthetic qualities, potential influences, and dominant elements of this image." },
                { type: "image_url", image_url: { url: content } }, // content is the data URL
            ];
        } else {
            throw new Error("Invalid analysis type specified");
        }


        const completion = await websim.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userMessageContent }
            ],
        });

        // Check if content exists in the completion
        if (completion && completion.content) {
            showResults(completion.content);
        } else {
             throw new Error("AI response did not contain content.");
        }

    } catch (error) {
        console.error(`Error during ${type} analysis:`, error);
        showError();
    }
}

// --- Event Listeners ---
analyzeTextButton.addEventListener('click', () => {
    const term = termInput.value.trim();
    if (term) {
        // Clear previous image preview if analyzing text
        imagePreview.src = '#';
        imagePreviewContainer.classList.add('hidden');
        analyzeContent('text', term);
    } else {
        // Use a more user-friendly way than alert
        showError(); // Reuse error display
        errorMessageDiv.querySelector('p').textContent = "Please enter a term to analyze.";
        resultsContainer.classList.add('hidden'); // Ensure results are hidden
        loadingDiv.classList.add('hidden'); // Ensure loading is hidden
    }
});

termInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        analyzeTextButton.click(); // Trigger the button's click handler
    }
});


imageUploadInput.addEventListener('change', async (event) => {
    const file = event.target.files[0];
    if (file) {
        // Clear text input when uploading an image
        termInput.value = '';
        // Clear previous results before showing preview/loading
        resultsContainer.classList.add('hidden');
        errorMessageDiv.classList.add('hidden');
        analysisOutput.textContent = '';

        try {
            // Show preview immediately
            const imageDataUrl = await readFileAsDataURL(file);
            imagePreview.src = imageDataUrl;
            imagePreviewContainer.classList.remove('hidden'); // Show preview container

            // Start analysis AFTER showing preview
            analyzeContent('image', imageDataUrl);
        } catch (error) {
            console.error('Error reading file or initiating analysis:', error);
            showError(); // Show general error message
            imagePreview.src = '#'; // Clear preview on error
            imagePreviewContainer.classList.add('hidden');
        } finally {
             // Reset the file input to allow uploading the same file again if needed
             event.target.value = null;
        }
    }
});

