
import { GoogleGenAI } from "@google/genai";

// Helper function to convert a File object to a base64 string for the API
async function fileToGenerativePart(file: File) {
  const base64EncodedDataPromise = new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        // The result is a data URL like "data:audio/mpeg;base64,..."
        // We only need the part after the comma.
        resolve(reader.result.split(',')[1]);
      } else {
        reject(new Error("Failed to read file as data URL."));
      }
    };
    reader.onerror = (error) => {
        reject(error);
    };
    reader.readAsDataURL(file);
  });
  
  const data = await base64EncodedDataPromise;
  
  return {
    inlineData: {
      data,
      mimeType: file.type,
    },
  };
}

export const transcribeAudio = async (audioFile: File): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("The API_KEY environment variable is not set. Please configure it to use the application.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const audioPart = await fileToGenerativePart(audioFile);

    const prompt = `請將這個音檔轉成繁體中文逐字稿。
請辨識出不同的講者，並為每一段加上講者標籤（例如：講者1、講者2）。
請為每一段加上精確的時間戳記，格式為 [HH:MM:SS]。
請確保輸出格式清晰、準確。

範例格式：
[00:00:05] 講者1：你好嗎？
[00:00:08] 講者2：我很好，謝謝。`;

    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ parts: [audioPart, {text: prompt}] }],
    });

    const transcript = response.text;
    if (!transcript) {
        throw new Error("Failed to generate transcript. The API returned an empty response.");
    }

    return transcript.trim();

  } catch (error) {
    console.error("Error calling the Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Transcription failed due to an API error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the transcription service.");
  }
};
