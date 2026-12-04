import Thumbnail from "../models/Thumbnail";


export const generateThumbnail = async (req, res) =>{
    try {
        const {userId} = req.session;
        const {
            title, prompt: user_prompt, style, aspect_ratio, color_scheme, text_overlay
        } = req.body;

        const thumbnail = await Thumbnail.create({
            userId,
            title,
            prompt_used: user_prompt,
            user_prompt,
            style,
            aspect_ratio,
            color_scheme,
            text_overlay,
            isGenerating: true
        })
    } catch (error) {
         
    }
}