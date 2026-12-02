import User from "../models/auth.model.js";

const getAllUser = async(req, res) => {
    try{
        const user = await User.find()
        res.status(200).json({
            message: "All users loaded",
            data: user
        })

    }catch (error){
        console.log(error);
        res.status(500).json({
            message: "something went wrong",
            error: error.message
        })
        
    }
}

export {getAllUser}