const { GoogleGenAI } =require("@google/genai");

let callai=async (query)=>{
    try {
        const ai = new GoogleGenAI({apiKey:process.env.GEMINIAPIKEY});
        const interaction = await ai.interactions.create({
          model: "gemini-3.5-flash-lite",
          input:query,
        });
    
        return interaction.output_text   
    } catch (error) {
       console.log(error.message) 
    }
}
module.exports=callai