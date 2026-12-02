import User from "../models/auth.model.js";
import Contact from "../models/contact.model.js";

const getAdminAnalytics = async (req, res) => {
    try {
        const totalusers = await User.countDocuments();
        const totalMessages = await Contact.countDocuments();
        const totalAdmin = await User.countDocuments({ role: "admin" });

        res.status(200).json({
            message: "Showing Analytics",
            data: {
                totalusers,
                totalMessages,
                totalAdmin
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }
};

export { getAdminAnalytics };