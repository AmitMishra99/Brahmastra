import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { getModel } from "../config/llmModels.js";
import fs from "fs";

export const imageRagAgent = async (state) => {
  try {
    const llm = getModel("imageRag");
    const imageBuffer = fs.readFile(state.file.path);
    const base64Img = imageBuffer.toString("base64");

    const messages = [
      new SystemMessage(
        `You are Brahmastra image analyzer Agent.  
       Rules:  
       - Analyze only the uploaded image. 
       - Answer the user's question accurately. 
       - If text exists in the image, extract it. 
       - If charts or tables exist, explain them. 
       - If something is unclear, say so. 
       - Use Markdown when helpful. 
       - Do not hallucinate.`,
      ),
      new HumanMessage({
        content: [
          {
            type: "text",
            text: state.prompt || "anaylze the image",
          },
          {
            type: "image_url",
            image_url: {
              url: {
                url: `data:${state.file.mimetype};base64,${base64Img}`,
              },
            },
          },
        ],
      }),
    ];

    const response = await llm.invoke(messages);
    return {
      ...state,
      aiResponse: response.content,
    };
  } catch (error) {
    console.log("ImageRag Agent Error:", err);

    return {
      ...state,
      aiResponse: "Failed to analyze ImageRagAgent.",
    };
  } finally {
    fs.unlink(state.file.path);
  }
};
