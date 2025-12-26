import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const askProductQuestion = async (product: Product, question: string): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview';
    
    const context = `
      Product Name: ${product.name}
      Price: $${product.price}
      Category: ${product.category}
      Description: ${product.description}
      Features: ${product.features.join(', ')}
      Rating: ${product.rating} stars
    `;

    const prompt = `
      You are a helpful, enthusiastic, and concise AI shopping assistant for a store called "GeminiShop".
      
      Here is the product information:
      ${context}

      User Question: "${question}"

      Answer the user's question based on the product information provided. 
      If the answer isn't explicitly in the details, make a reasonable inference based on the product type or politely say you don't know but offer a related selling point.
      Keep the answer short (under 50 words) and conversational. Use emojis sparingly.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "I'm having trouble connecting to the brain right now. Please try again later!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I couldn't fetch an answer at this moment.";
  }
};
